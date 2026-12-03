// Structured "Club Catalog & Overview" interest index.
//
// Powers the expanded state of the Club Catalog & Overview card on the school
// detail page (see components/ClubCatalog.tsx), replacing the generic prose
// renderer for the `catalog` metric on schools that have a structured entry.
// A school with no entry falls back to the standard prose card.
//
// Recreates the "2a — Finalized" design in
// "Club Catalog Expand Options.dc.html" using the app's own tokens
// (src/index.css) — the same recreate-in-app pattern ClubClusters and the
// Financial Aid deep-dive followed. The catalog card differs from the academic
// clubs card: because the club NAMES are the content (a parent scans for their
// kid's interest), the whole roster stays visible and single-select filter chips
// narrow it, rather than deferring names behind per-row disclosure.
//
// Every club, category, count, and division note is transcribed from that
// school's OWN research dossier in source-material/ (the same text that ships as
// src/content/student-clubs/<school>.json) — nothing is inferred, averaged, or
// carried across schools. Categories genuinely differ per school. Where a school
// publishes no full roster (Country Day, Davidson Day), only the clubs actually
// confirmed are listed — no clubs or counts are invented. This app is public
// facing, so research-gap and confidence framing stays in these maintainer
// comments and out of the rendered strings.

import { localized, overlayIndex } from '../lib/localizeData.ts'

/** One club in the filterable roster. */
export type CatalogClub = {
  /** Display name. */
  name: string
  /** Category key — must match one of the school's `categories[].key`. */
  cat: string
  /** One-line purpose, so every club keeps its descriptor when filtered. */
  note: string
}

/** A filter category. The chip label is `${short} · ${count}`. */
export type CatalogCategory = {
  /** Stable key referenced by each club's `cat`. */
  key: string
  /** Short chip label (e.g. 'Service', 'Competitive'). */
  short: string
  /** Full category name shown on each club row (e.g. 'Service'). */
  full: string
}

/** A division that runs differently by design — kept as an honest note row
 *  rather than a fabricated roster. */
export type CatalogDivision = {
  /** Row label, e.g. 'Middle School (6–8)'. */
  label: string
  /** The honest description of how that division runs. */
  text: string
  /** Small outline tag, e.g. 'School-reported', 'Structural', 'Named minimum'. */
  tag: string
}

export type ClubCatalog = {
  /** Bold lead of the header verdict (shown collapsed as the teaser and expanded). */
  verdict: string
  /** Muted continuation of the verdict line. */
  verdictHint: string
  /** Interest categories, in chip order. An implicit "All" chip precedes them. */
  categories: CatalogCategory[]
  /** The full filterable roster. */
  clubs: CatalogClub[]
  /** Division notes rendered below the grid (younger divisions, gaps).
   *  Optional — omit rather than passing [], and the block does not render. */
  divisions?: CatalogDivision[]
  /** Source line shown in the footer SOURCES row. */
  source: string
  /** The school pages behind `source`, rendered as links beneath it (plan
   *  pdrevamp). Optional: a school with no page to link keeps its text line only. */
  sourceLinks?: { label: string; url: string }[]
  /** Optional noun for the counter, default "clubs" (e.g. "confirmed clubs"). */
  countNoun?: string
}

// ── Charlotte Latin ── copy is final: transcribed verbatim from the design's 2a
// section and cross-checked against src/content/student-clubs/charlotte-latin.json
// (25 in-scope Upper School clubs; six interest areas; MS rotating sampler; LS
// enrichment-based). Category counts: svc·7, comp·5, lead·4, spec·4, aff·3, cult·2.
const CHARLOTTE_LATIN: ClubCatalog = {
  verdict:
    '25 Upper School clubs across six interest areas. They are 22 of the 27 on the school’s club list, leaving out its five arts and writing clubs, plus three groups it lists separately. The younger divisions run differently by design.',
  verdictHint: 'Filter by interest; every club keeps its one-line purpose.',
  categories: [
    { key: 'svc', short: 'Service', full: 'Service' },
    { key: 'comp', short: 'Competitive', full: 'Competitive & academic' },
    { key: 'lead', short: 'Leadership', full: 'Leadership & governance' },
    { key: 'spec', short: 'Special interest', full: 'Special interest & publications' },
    { key: 'aff', short: 'Affinity', full: 'Affinity & mentorship' },
    { key: 'cult', short: 'Language', full: 'Culture & language' },
  ],
  clubs: [
    { name: 'CLS Service Council', cat: 'svc', note: 'Umbrella — coordinates weekly service across the Upper School; feeds the 150-hour Service Society' },
    { name: 'Club Sandwich', cat: 'svc', note: 'Sandwiches for people experiencing homelessness; service hours awarded' },
    { name: 'Blessings in a Backpack', cat: 'svc', note: 'Weekly weekend-food packing for students who rely on free school meals' },
    { name: 'Environmental Club', cat: 'svc', note: 'Adopt-a-stream, campus recycling, and the Sierra Student Coalition' },
    { name: 'Paws for the Cause', cat: 'svc', note: 'Blankets and toys for Humane Society shelter animals' },
    { name: 'SADD', cat: 'svc', note: 'Raises awareness of the dangers of impaired driving' },
    { name: 'CLS Math Tutors', cat: 'svc', note: 'Math tutoring partnerships with local schools' },
    { name: 'Forensics Club', cat: 'comp', note: 'Interscholastic debate and public speaking; feeds the flagship Speech & Debate program' },
    { name: 'Model United Nations', cat: 'comp', note: 'Global-issue debate at local and international MUN conferences' },
    { name: 'World Quest', cat: 'comp', note: 'Current-affairs quiz team; competes annually against local high schools' },
    { name: 'Math Club', cat: 'comp', note: 'Builds toward interscholastic competition via the CLS Math Team' },
    { name: 'Junior Classical League', cat: 'comp', note: 'Language, literature, and culture of ancient Greece and Rome' },
    { name: 'Student Council', cat: 'lead', note: 'Elected officers and grade delegates; student concerns and campus events' },
    { name: 'Honor Council Advisory Board', cat: 'lead', note: 'Resource group to the elected Honor Council; cross-division liaison' },
    { name: 'Ambassadors of Admissions', cat: 'lead', note: 'Host prospective students and families at admissions events' },
    { name: 'Spirit Council', cat: 'lead', note: 'Generates enthusiasm and support for all Charlotte Latin teams' },
    { name: 'Book Club', cat: 'spec', note: 'Reading for pleasure with peer discussion of literature' },
    { name: 'Chess Club', cat: 'spec', note: 'Open play and instruction for any student' },
    { name: 'Outdoor Club', cat: 'spec', note: 'Camping and adventure skills: hiking, climbing, rafting' },
    { name: 'Yearbook Club', cat: 'spec', note: 'Photography and reporting for students not enrolled in the yearbook class' },
    { name: 'Mosaic (incl. Q&A and BSA)', cat: 'aff', note: 'Diversity-programming umbrella; houses Q&A and BSA' },
    { name: 'SISTERS', cat: 'aff', note: 'Pairs upperclass women with freshmen to smooth the transition into high school' },
    { name: 'Girl Up', cat: 'aff', note: 'Empowering women at CLS through education, advocacy, and service' },
    { name: 'Spanish Club', cat: 'cult', note: 'Appreciation of Spanish language and culture' },
    { name: 'Table Française', cat: 'cult', note: 'French language and culture in an informal setting' },
  ],
  divisions: [
    {
      label: 'Middle School (6–8)',
      text: 'Rotating sampler: 25+ offerings in 8–10-week cycles — by design, no fixed roster. Named: Cooking, Just Dance, Robotics, StuCo, Sports, Science Olympiad, Speech & Debate',
      tag: 'School-reported',
    },
    {
      label: 'Lower School (TK–5)',
      text: "Enrichment-based (Hawks' Club + Enrichment blocks), not a club roster — structural, not a gap",
      tag: 'Structural',
    },
  ],
  source:
    'charlottelatin.org — Student Life / Clubs · After School · School News · Count: 27 published − 5 arts + 3 service orgs = 25',
}

// ── Providence Day ── recategorized from src/content/student-clubs/providence-day.json
// (official Upper School Club List '25–26). 77 in-scope US clubs across six of the
// school's OWN category groupings; only 5 arts clubs excluded. Per-club focus is
// the dossier's generic descriptor derived from each club's name (the school does
// not publish per-club descriptions). Plus two clubs the live Upper School IDEAS
// page names that the list does not (LEGO League, Females in Finance; read
// 2026-12-03, user decision): 79 in scope. Counts: interest·40, comp·17, aff·9,
// rec·6, gov·4, media·3.
const PROVIDENCE_DAY: ClubCatalog = {
  verdict:
    '79 Upper School clubs in scope, the deepest slate in the set; the younger divisions run differently.',
  verdictHint: '77 come from the official 25–26 list and two from the Upper School IDEAS page. Filter by interest; only 5 arts clubs are excluded for a clean count.',
  categories: [
    { key: 'interest', short: 'Activity & interest', full: 'Activity & interest' },
    { key: 'comp', short: 'Competitive', full: 'Team-oriented / competitive' },
    { key: 'aff', short: 'Affinity', full: 'Affinity / alliance' },
    { key: 'rec', short: 'Recreational sport', full: 'Recreational sport & outdoor' },
    { key: 'gov', short: 'Governance', full: 'Application / election-based' },
    { key: 'media', short: 'Publications', full: 'Publications / media' },
  ],
  clubs: [
    // Activity & interest (41 rows: 40 interest + FBLA, which is competitive)
    { name: 'AI / Machine Learning Club', cat: 'interest', note: 'Artificial intelligence and machine-learning exploration' },
    { name: 'Aviation Club', cat: 'interest', note: 'Aviation and flight' },
    { name: 'Book Club', cat: 'interest', note: 'Shared reading and discussion' },
    { name: 'Charger Guides', cat: 'interest', note: 'Student ambassador / guide group' },
    { name: 'Chess Club', cat: 'interest', note: 'Casual and competitive chess' },
    { name: 'Chinese Club', cat: 'interest', note: 'Chinese language and culture' },
    { name: 'Coding Club (Swift)', cat: 'interest', note: 'Programming, focused on Swift' },
    { name: 'Comfort Club', cat: 'interest', note: 'Comfort, wellbeing, and peer support' },
    { name: 'Computer Science Honors Society', cat: 'interest', note: 'Recognition society for computer science' },
    { name: 'Criminal Justice Club', cat: 'interest', note: 'Criminal-justice topics and discussion' },
    { name: 'Cubing Club', cat: 'interest', note: 'Speedcubing (Rubik’s-style puzzles)' },
    { name: 'Dungeons & Dragons Club', cat: 'interest', note: 'Tabletop role-playing games' },
    { name: 'Fishing Club', cat: 'interest', note: 'Recreational fishing' },
    { name: 'French Language Club', cat: 'interest', note: 'French language and culture' },
    { name: 'Future Business Leaders of America', cat: 'comp', note: 'Business-skills organization (FBLA)' },
    { name: 'German Language Club', cat: 'interest', note: 'German language and culture' },
    { name: 'Greek Society', cat: 'interest', note: 'Ancient and modern Greek culture' },
    { name: 'International Food Club', cat: 'interest', note: 'Global cuisines and food culture' },
    { name: 'Investment Management Society', cat: 'interest', note: 'Investing and portfolio concepts' },
    { name: 'Italian Culture Club', cat: 'interest', note: 'Italian language and culture' },
    { name: 'Latin Club', cat: 'interest', note: 'Latin language and Roman culture' },
    { name: 'Lower School Buddies', cat: 'interest', note: 'Mentoring younger Lower School students' },
    { name: 'Magic, the Gathering Club', cat: 'interest', note: 'The Magic: The Gathering card game' },
    { name: 'Math Club', cat: 'interest', note: 'Mathematics enrichment and problem-solving' },
    { name: 'Meditation Club', cat: 'interest', note: 'Mindfulness and meditation practice' },
    { name: 'Meet and Eat Club', cat: 'interest', note: 'Social gatherings centered on food' },
    { name: 'Microfinance Club', cat: 'interest', note: 'Microfinance and small-scale lending concepts' },
    { name: 'Motorsport Club', cat: 'interest', note: 'Motorsport and automotive interest' },
    { name: 'Network of Complimentary Schools', cat: 'interest', note: 'Inter-school academic program / exchange' },
    { name: 'Outdoors Club', cat: 'interest', note: 'Outdoor activities and the outdoors' },
    { name: 'Poker Theory Club', cat: 'interest', note: 'Game theory and strategy via poker' },
    { name: 'Random Acts of Kindness', cat: 'interest', note: 'Small acts of kindness across campus' },
    { name: 'Retro Games Club', cat: 'interest', note: 'Classic and retro video games' },
    { name: 'Soccer & Service Club (Footy & Facts)', cat: 'interest', note: 'Service paired with soccer interest' },
    { name: 'Science Club', cat: 'interest', note: 'General science exploration' },
    { name: 'SPAM', cat: 'interest', note: 'Purpose not specified on the School’s list' },
    { name: 'Spanish Language Club', cat: 'interest', note: 'Spanish language and culture' },
    { name: 'Students for Students', cat: 'interest', note: 'Peer support and student advocacy' },
    { name: 'Wing Haven', cat: 'interest', note: 'Environmental / garden-stewardship service' },
    { name: 'Women in STEM', cat: 'interest', note: 'Supporting women in science and engineering' },
    // Named on the Upper School IDEAS page (advisor: the IDEAS finance teacher), Dec 2026
    { name: 'Females in Finance', cat: 'interest', note: 'Finance club for girls, advised by the IDEAS finance teacher' },
    // Team-oriented / competitive (16 rows, + FBLA above = 17)
    { name: 'Build Your Own Boat', cat: 'comp', note: 'Design-and-build engineering challenge' },
    { name: 'DECA', cat: 'comp', note: 'Marketing, finance, and entrepreneurship competition' },
    { name: 'Drone Club', cat: 'comp', note: 'Drones and unmanned-flight projects' },
    { name: 'E-Sports Club', cat: 'comp', note: 'Competitive video-gaming' },
    { name: 'Euro Challenge Club', cat: 'comp', note: 'European-economics competition' },
    { name: 'HOSA', cat: 'comp', note: 'Health Occupations Students of America' },
    { name: 'Mock Trial', cat: 'comp', note: 'Simulated courtroom trial competition' },
    { name: 'Model UN', cat: 'comp', note: 'Model United Nations diplomacy and debate' },
    { name: 'PD Economics Challenge', cat: 'comp', note: 'Economics knowledge competition' },
    { name: 'Quiz Bowl', cat: 'comp', note: 'Buzzer-based academic quiz competition' },
    { name: 'Science Olympiad', cat: 'comp', note: 'Team STEM events competition' },
    { name: 'World Quest', cat: 'comp', note: 'Current-affairs and geography competition' },
    { name: 'Robotics Team', cat: 'comp', note: 'Competitive robotics design and build' },
    { name: 'Speech & Debate', cat: 'comp', note: 'Interscholastic speech and debate' },
    { name: 'Technology Student Association (TSA)', cat: 'comp', note: 'Technology and engineering competition' },
    // Named on the Upper School IDEAS page, Dec 2026
    { name: 'LEGO League', cat: 'comp', note: 'Robotics-league team run through IDEAS' },
    // Affinity / alliance (9)
    { name: 'AMEMSA Affinity Club', cat: 'aff', note: 'Arab, Middle Eastern, Muslim & South Asian community' },
    { name: 'AAPI Affinity Club', cat: 'aff', note: 'Asian American and Pacific Islander community' },
    { name: 'Black Student Union (BSU)', cat: 'aff', note: 'Black student community and culture' },
    { name: 'Diabuddies', cat: 'aff', note: 'Support for students affected by diabetes' },
    { name: 'Fellowship of Christian Athletes (FCA)', cat: 'aff', note: 'Faith-based fellowship community' },
    { name: 'Gender & Sexuality Alliance (GSA)', cat: 'aff', note: 'LGBTQ+ students and allies' },
    { name: 'Hispanic / Latinx Affinity Club', cat: 'aff', note: 'Hispanic and Latinx community and culture' },
    { name: 'Jewish Culture Club (JCC)', cat: 'aff', note: 'Jewish culture and community' },
    { name: 'SAGE', cat: 'aff', note: 'Students Advocating for Gender Equality' },
    // Recreational sport & outdoor (6)
    { name: 'Pickleball Club', cat: 'rec', note: 'Casual pickleball play' },
    { name: 'Ski Club', cat: 'rec', note: 'Skiing outings and interest' },
    { name: 'Ultimate Frisbee Club', cat: 'rec', note: 'Casual ultimate frisbee' },
    { name: 'Mountain Biking Club', cat: 'rec', note: 'Mountain biking outings' },
    { name: 'Lift Club', cat: 'rec', note: 'Weightlifting and strength training' },
    { name: 'Girls in Sports', cat: 'rec', note: 'Supports and encourages girls’ involvement in athletics' },
    // Application / election-based governance (4)
    { name: 'Foundation Board', cat: 'gov', note: 'Student board (application / election-based)' },
    { name: 'Honor Council', cat: 'gov', note: 'Administers the School’s honor system' },
    { name: 'Investment Board', cat: 'gov', note: 'Student investment / finance board' },
    { name: 'National Honor Society', cat: 'gov', note: 'Academic honor society' },
    // Publications / media (3)
    { name: 'Charger Newspaper', cat: 'media', note: 'Student news publication' },
    { name: 'The Science Journal', cat: 'media', note: 'Student STEM journal' },
    { name: 'PDSN (Providence Day Sports Network)', cat: 'media', note: 'Student sports broadcast / media outlet' },
  ],
  divisions: [
    {
      label: 'Middle School',
      text: 'The school counts 25 Middle School clubs and affinity groups in 2026–27. It names Model U.N., Science Olympiad, STEM clubs and Student Council, but posts no full list (arts and Street Soccer out of scope)',
      tag: 'School-reported',
    },
    {
      label: 'Lower School (TK–5)',
      text: 'Four named clubs: Kaleidoscope (grades 3–5), Affinity Groups (grades 3–5), Science Olympiad (grades 4–5) and Battle of the Books (grade 5), plus Extended Day enrichment classes',
      tag: 'School-reported',
    },
  ],
  source:
    "providenceday.org — Upper School Club List '25–26 · 82 organizations − 5 arts = 77 · + 2 from the Upper School IDEAS page (Dec 2026) = 79 in scope (40 interest + 17 competitive + 9 affinity + 6 recreational + 4 election-based + 3 media)",
  // The official club list has no recorded URL (it came in as PDFs), so it stays
  // text; the live pages behind the rest of the card are linked.
  sourceLinks: [
    { label: 'providenceday.org — Upper School IDEAS (LEGO League, Females in Finance)', url: 'https://www.providenceday.org/the-pd-difference/innovation-technology/upper-school-ideas' },
    { label: 'providenceday.org — Lower School (clubs)', url: 'https://www.providenceday.org/academics/lower-school' },
    { label: 'providenceday.org — Middle School (clubs and affinity groups)', url: 'https://www.providenceday.org/academics/middle-school' },
  ],
}

// ── Charlotte Country Day ── the published count is ~45–50 Upper School clubs.
//
// MAINTAINER NOTE (not surfaced in the public app): Country Day publishes that
// count but not a complete enumerated roster — the full list lives in the
// login-gated BucsNet / Veracross portal. Per the persist-fetched-data standard we
// enumerate ONLY the clubs confirmed in public sources; no clubs or counts are
// invented, so the eleven below are a public spine rather than the whole catalog.
// From src/content/student-clubs/charlotte-country-day.json.
const CHARLOTTE_COUNTRY_DAY: ClubCatalog = {
  verdict:
    'About 45–50 Upper School clubs and activities, spanning governance, academics, service, and affinity groups.',
  verdictHint: 'Filter by category to see the clubs in each area.',
  countNoun: 'clubs',
  categories: [
    { key: 'gov', short: 'Governance', full: 'Governance / leadership' },
    { key: 'acad', short: 'Academic', full: 'Academic / competition' },
    { key: 'svc', short: 'Service', full: 'Service' },
    { key: 'aff', short: 'Affinity', full: 'Affinity / special interest' },
  ],
  clubs: [
    { name: 'Model United Nations', cat: 'acad', note: 'Competes across multiple conferences; the flagship competitive program' },
    { name: 'Robotics', cat: 'acad', note: 'Upper School robotics program' },
    { name: 'Honor Council', cat: 'gov', note: 'Core governance body administering the school honor system' },
    { name: 'Student Government', cat: 'gov', note: 'Core student governance and leadership body' },
    { name: 'Big Brothers Big Sisters', cat: 'svc', note: 'Mentorship / service organization named in the School Profile' },
    { name: 'Environmental Council', cat: 'svc', note: 'Special-interest / service group' },
    { name: 'Interfaith Club', cat: 'aff', note: 'Affinity / special-interest group named on the DEIB page' },
    { name: 'Interact Club', cat: 'svc', note: 'Upper School club named on the International Studies page' },
    { name: 'International Studies Board', cat: 'aff', note: 'Upper School club named on the International Studies page' },
    { name: 'World Quest', cat: 'acad', note: 'Upper School club named on the International Studies page' },
    { name: 'Euro Challenge', cat: 'acad', note: 'Upper School club named on the International Studies page' },
  ],
  divisions: [
    {
      label: 'Also on offer',
      text: 'The Upper School page cites "nearly 50 clubs" and the 2025–26 School Profile lists "45 different clubs and activities." The school also runs 9 Upper School affinity groups (DEIB page). It has 5 Upper School honor societies, or 6 with the Middle School’s NJHS.',
      tag: 'School-reported',
    },
  ],
  source:
    'charlottecountryday.org — Upper School · School Profile 2025–26 & 2024–25 · About · DEIB Our Program · International Studies (charlottecountryday.org/cd-education/international-studies)',
}

// ── Cannon ── HONEST-GAP by design, like Country Day, but CONSOLIDATED: this one
// card is Cannon's whole student-clubs view. It merges the named, enumerable
// organizations from four dossiers — Catalog Upper School, Middle School,
// Affinity & Identity Groups, and Service Learning & Community Engagement — so on
// the Cannon page those four render only here (the merge is applied in
// SchoolDetail.tsx, Cannon-only). Only orgs Cannon names DIRECTLY are listed;
// each note carries its grade band. The prose those sections also contain
// (the DBE framework, Lower School structure, service scale/traditions, the
// student-initiated model) is folded into the division notes so nothing is lost.
// Still representative, NOT exhaustive — Cannon publishes no chartered directory,
// so no precise count is asserted. Honor societies and the signature competitive
// programs (robotics deep-dive, DECA/MUN results) keep their own cards.
const CANNON: ClubCatalog = {
  verdict:
    'One consolidated view of every student organization Cannon names directly, across Upper, Middle, and Lower School — the school publishes no chartered directory, so this is representative, not exhaustive.',
  verdictHint: 'Filter the named spine by interest; the full roster shifts year to year and is not fully disclosed.',
  countNoun: 'named orgs',
  categories: [
    { key: 'comp', short: 'Competitive', full: 'Competitive program' },
    { key: 'acad', short: 'Academic teams', full: 'Academic competition team' },
    { key: 'gov', short: 'Governance', full: 'Student leadership' },
    { key: 'svc', short: 'Service', full: 'Service' },
    { key: 'aff', short: 'Affinity', full: 'Affinity / belonging' },
    { key: 'media', short: 'Publications', full: 'Student publication' },
    { key: 'interest', short: 'Interest', full: 'Interest / social' },
  ],
  clubs: [
    // Competitive programs (cross-division / Upper School)
    { name: 'Brainy Yaks Robotics', cat: 'comp', note: 'Flagship FLL robotics team (grades 6–10); FLL World top 100 in ’24 & ’25 (see Signature Competitive Programs)' },
    { name: 'DECA', cat: 'comp', note: 'Upper School business competition team; 2026 CDC finalist standing (see Signature Competitive Programs)' },
    { name: 'Cannon School Gaming (CSG)', cat: 'comp', note: 'Cross-division esports program with a dedicated lab since 2021' },
    // Academic competition teams (Middle School, named by the school)
    { name: 'Model United Nations', cat: 'acad', note: 'Middle & Upper School; MS team named among the academic-competition teams, US team earned awards at Duke’s DUMUNC' },
    { name: 'Science Olympiad', cat: 'acad', note: 'Middle School faculty-facilitated academic-competition team' },
    { name: 'Battle of the Books', cat: 'acad', note: 'Middle School reading-competition team (plus an Elementary Battle of the Books)' },
    { name: 'Envirothon', cat: 'acad', note: 'Middle School environmental academic-competition team' },
    // Student leadership / governance (all three divisions)
    { name: 'Upper School Student Council', cat: 'gov', note: 'Elected Upper School student governance body' },
    { name: 'Middle School Student Council', cat: 'gov', note: 'Grades 5–8, ~4 elected students per grade; plans events and supports student life' },
    { name: 'Lower School Student Council', cat: 'gov', note: 'Elected Lower School leadership; year-long core-values initiatives' },
    { name: 'Honor Council', cat: 'gov', note: 'Student-elected Upper School body, which the school calls “a model of community governance and integrity”' },
    // Service (named clubs / teams)
    { name: 'Habitat Club', cat: 'svc', note: 'Upper School service club; Habitat for Humanity builds incl. Winterm trips' },
    { name: 'Special Olympics Team (MS)', cat: 'svc', note: 'Middle School team coordinating volunteers for the Special Olympics of Cabarrus County' },
    // Affinity
    { name: 'Affinity Groups', cat: 'aff', note: 'Flagship category of Upper School club life under the DBE framework; no named roster published' },
    // Publications
    { name: 'Yearbook (The Flashback)', cat: 'media', note: 'Active Upper School publication with student editors and a dedication ceremony' },
    // Interest
    { name: 'Star Wars Club', cat: 'interest', note: 'Cited as a representative “fun and adventurous” Upper School interest club' },
  ],
  divisions: [
    {
      label: 'Student-initiated model',
      text: 'Cannon frames club life as student-led and faculty-supported, meeting during and after school. Middle School clubs meet at lunch or at a set club time. Students may start new clubs when their interests aren’t represented, so the active roster changes every year.',
      tag: 'School-reported',
    },
    {
      label: 'Lower School (JrK–4)',
      text: 'Instead of a roster of standing interest clubs, this division runs on: elected student leadership · signature traditions · Adaptive Expertise (AE) “passion class” days · after-school enrichment (After School Program + Beyond the Bell). That is a difference in structure, not a gap.',
      tag: 'Structural',
    },
    {
      label: 'Service & belonging',
      text: 'Service runs deep: almost 10,000 Upper School service hours a year (not a graduation requirement), Senior Capstone charity projects, and a House Day of Service. But it runs through frameworks and traditions rather than standing clubs. Affinity work sits under the Diversity, Belongingness & Engagement (DBE) commitment.',
      tag: 'School-reported',
    },
  ],
  source:
    'cannonschool.org — Upper / Middle / Lower School Student Life · Upper School overview (cannonschool.org/academics/upper-school) · Esports · Student Profile · Deans’ Daily Download (named orgs only; no public chartered directory)',
}

// ── Charlotte Christian ── the fullest enumerated roster of the honest-gap set:
// 38 named organizations across JK–12, assembled from several school pages (no
// single directory). The filterable grid holds the 23 Upper School orgs by the
// school's own four categories (14 clubs, 5 honor societies, 3 leadership/media,
// 1 global-awareness); Middle & Lower School are named minimums in the division
// notes because those offerings rotate / are schedule-embedded. Arts honor
// societies stay in scope per the series rule; esports is in scope. From
// src/content/student-clubs/charlotte-christian.json ("Clubs and Activities
// Landscape").
const CHARLOTTE_CHRISTIAN: ClubCatalog = {
  verdict:
    '23 named Upper School organizations across four categories, part of 38 across JK–12; the younger divisions rotate, so their counts are named minimums.',
  verdictHint: 'Filter the Upper School roster by category; there is no single published directory.',
  countNoun: 'US orgs',
  categories: [
    { key: 'club', short: 'Student clubs', full: 'Student club' },
    { key: 'honor', short: 'Honor societies', full: 'Honor society' },
    { key: 'lead', short: 'Leadership & media', full: 'Leadership / media' },
    { key: 'global', short: 'Global awareness', full: 'Global awareness' },
  ],
  clubs: [
    // Upper School student clubs (14)
    { name: 'Athletes in Action', cat: 'club', note: 'Upper School student club' },
    { name: 'Best Buddies', cat: 'club', note: 'Friendship and inclusion for people with intellectual and developmental disabilities' },
    { name: 'Debate', cat: 'club', note: 'Student-led debate club' },
    { name: 'DECA', cat: 'club', note: 'Business, marketing, and entrepreneurship competition chapter' },
    { name: 'Environmental', cat: 'club', note: 'Environmental awareness and stewardship' },
    { name: "Girl's Leadership", cat: 'club', note: 'Leadership development for young women' },
    { name: 'Healthy Lifestyle', cat: 'club', note: 'Wellness and healthy-living club' },
    { name: 'Letters of Light', cat: 'club', note: 'Encouragement / letter-writing service club' },
    { name: 'Movie', cat: 'club', note: 'Film-appreciation interest club' },
    { name: 'Spikeball', cat: 'club', note: 'Recreational Spikeball club' },
    { name: 'Ultimate Frisbee', cat: 'club', note: 'Recreational ultimate frisbee club' },
    { name: 'Latin', cat: 'club', note: 'Latin language and classical culture' },
    { name: 'Model UN', cat: 'club', note: 'Model United Nations diplomacy and debate' },
    { name: 'Esports', cat: 'club', note: 'Competitive video-gaming (also a Middle School after-school club)' },
    // Honor societies (5)
    { name: 'National Honor Society', cat: 'honor', note: 'Academic honor society' },
    { name: 'Spanish National Honor Society', cat: 'honor', note: 'Spanish-language honor society' },
    { name: 'Tri-M Music Honor Society', cat: 'honor', note: 'Music honor society' },
    { name: 'National Art Honor Society', cat: 'honor', note: 'Visual-arts honor society (retained per the series rule)' },
    { name: 'International Thespian Society', cat: 'honor', note: 'Theater honor society (retained per the series rule)' },
    // Leadership / media (3)
    { name: 'Prefect Leadership System', cat: 'lead', note: 'Nine student leadership roles across the Upper School' },
    { name: 'Knights Knews', cat: 'lead', note: 'Student broadcast / news media program' },
    { name: 'VEX Robotics Competition Team', cat: 'lead', note: 'Competitive VEX robotics team (grades 9–12)' },
    // Global awareness (1)
    { name: 'Global Knights Club', cat: 'global', note: 'Global-awareness student club (also a Middle School student group)' },
  ],
  divisions: [
    {
      label: 'Middle School (5–8)',
      text: 'Named minimum: Mountain Biking, Wrestling, Chess (incl. a competitive Chess Team), Baseball, Cheer and Esports, plus a Global Knights student group — some offerings are schedule-embedded and not posted publicly, so this is a floor, not a total.',
      tag: 'Named minimum',
    },
    {
      label: 'Lower School (JK–4)',
      text: 'Named minimum: eight rotating after-school enrichment clubs. Art · Coding · Flag Football · Lacrosse · Running · Soccer · STEM · a Robotics Team (representative). Enrichment rotates weekly, and the school says its public list is partial.',
      tag: 'Named minimum',
    },
    {
      label: 'Count & scope',
      text: '38 named organizations counted here, JK–12 (23 Upper + 7 Middle + 8 Lower). There is no single published directory. Left out as non-clubs: the “kingdom” system, Reading Knights, Knights Serve, and parent and community groups (PTF, boosters, etc.). Knights Nations Club, named in an undated school article, is not on the Upper School clubs list and is not counted. Could not confirm: a Middle School student council or an NJHS chapter.',
      tag: 'School-reported',
    },
  ],
  source:
    'charlottechristian.com — Upper School · Middle School · Extended Day & After School Clubs · Diversity & Belonging · CCS News (roster assembled from several pages; no single directory)',
}

// ── Davidson Day ── the thinnest slate. Davidson Day publishes no club roster,
// and none of the nine club names that came from PrivateSchoolReview appears on
// davidsonday.org, so they were removed (user, 2026-11-10: school sources only for every club list; plan plainclubs). What the school's own pages name
// are student councils and an honor society: the Student and Upper School
// Belonging Councils (Belonging page), the Upper School Community Engagement
// Council (Community & Culture page) and the National Honor Society (College
// Counseling page). Student life also runs through programs and traditions,
// carried in the division note.
// ── Covenant Day ── the school publishes no club directory of its own. Every
// entry below is named on covenantday.org (user, 2026-11-10: school sources only for every club list; plan plainclubs): the High School page (Mock
// Trial, Student Council, Covenant Crazies), the Service page (Beta Club, the
// ContainIt team), the Music page (Tri-M, High School A Cappella), the Theater
// page (Thespian Society), the Visual Arts page (National Art Honor Society) and
// school news (National Honor Society). The third-party-only entries (Robotics,
// Sustainability Engineering, Latin/JCL, French, Book Club, Spanish Honor
// Society, MS Board Game Club) were removed.
const COVENANT_DAY: ClubCatalog = {
  verdict:
    'A documented floor of Upper School clubs and honor societies — the school publishes no directory, so this is what its own pages confirm.',
  verdictHint: 'Filter by category to see the clubs in each area.',
  countNoun: 'documented orgs',
  categories: [
    { key: 'acad', short: 'Academic', full: 'Academic / competition' },
    { key: 'honor', short: 'Honor', full: 'Honor societies' },
    { key: 'svc', short: 'Service', full: 'Service' },
    { key: 'arts', short: 'Arts', full: 'Arts / music club' },
    { key: 'spirit', short: 'Spirit', full: 'Spirit / leadership' },
  ],
  clubs: [
    { name: 'Mock Trial', cat: 'acad', note: 'Flagship — 2025 state runner-up courtroom artist' },
    { name: 'National Honor Society', cat: 'honor', note: 'Juniors and seniors, chosen for scholarship, leadership, service and character' },
    { name: 'Beta Club', cat: 'honor', note: 'Members start projects that get the whole high school giving back' },
    { name: 'National Art Honor Society', cat: 'honor', note: 'Visual-arts honor society' },
    { name: 'International Thespian Society', cat: 'honor', note: 'Theatre honor society' },
    { name: 'Tri-M Music Honor Society', cat: 'honor', note: 'Music honor society' },
    { name: 'ContainIt team', cat: 'svc', note: 'High school students turn used shipping containers into housing for teens on the Pine Ridge Reservation' },
    { name: 'High School A Cappella', cat: 'arts', note: 'A co-curricular singing group' },
    { name: 'Covenant Crazies', cat: 'spirit', note: 'The student spirit section' },
    { name: 'Student Council', cat: 'spirit', note: 'Student leadership' },
  ],
  divisions: [
    {
      label: 'Middle & Lower School',
      text: 'The Middle School Outreach Committee · Doulos Day, a middle school service day held twice a year · Goodness Gorillas, the 4th-grade service program at nearly twenty sites · the CDS Children’s Choir (grades 3–5 on the music page, grades 4–5 on the Lower School page).',
      tag: 'Documented',
    },
    {
      label: 'Not counted here',
      text: 'The school’s curricular ensembles (Symphonic Band, High School Choir, and the High School and Middle School Worship Bands) are not counted as clubs.',
      tag: 'Filtered out',
    },
  ],
  source:
    'covenantday.org — High School · Service · Music · Theater · Visual Arts · News · ncmocktrial.org',
}

const DAVIDSON_DAY: ClubCatalog = {
  verdict:
    'A short list of student councils and an honor society, alongside student life run through programs and traditions. The school publishes no club roster.',
  verdictHint: 'Filter by category; each group is named on davidsonday.org.',
  countNoun: 'school-named groups',
  categories: [
    { key: 'lead', short: 'Leadership', full: 'Student leadership' },
    { key: 'svc', short: 'Service', full: 'Service' },
    { key: 'honor', short: 'Honor', full: 'Honor society' },
  ],
  clubs: [
    { name: 'Student Belonging Council', cat: 'lead', note: 'Developed by students; started hosting monthly belonging forums in 2020' },
    { name: 'Upper School Belonging Council', cat: 'lead', note: 'Upper School student leaders with a faculty sponsor' },
    { name: 'Upper School Community Engagement Council', cat: 'svc', note: 'The school says it “demonstrates a deep commitment to service and leadership”' },
    { name: 'National Honor Society', cat: 'honor', note: '28 members in the Class of 2025' },
  ],
  divisions: [
    {
      label: 'Beyond the club roster',
      text: 'School-run structures alongside these groups: AFAR archaeology field research · the Patriot Week service framework and Middle School Service Days · traditions like the House System and Patriot Pals.',
      tag: 'School-reported',
    },
  ],
  source:
    'davidsonday.org — Belonging · Community & Culture · College Counseling · Upper and Middle School',
}

// ── Carmel Christian ── the thinnest, and honestly so: clubs are
// student-initiated by application (Family Handbook p.74 — "Executing the
// application process does not guarantee the recognition of your club"), so
// there is no large standing roster. Only the five confirmed standing Upper
// School organizations plus the two Middle School ones are named; nothing is
// invented to fill space. Honor societies, student government, and the one
// service/discipleship org (The Timothy Project) are the whole named spine.
// Spiritual-life programs (Ignite Praise Band, the retreats and prayer
// traditions) sit in a division note because they are chapel/tradition rather
// than clubs. From source-material/student-clubs/carmel-christian/. Handbook is
// the 2021-22 edition (newest published) — structural facts are current but
// date-sensitive; the current-year roster is not published.
const CARMEL_CHRISTIAN: ClubCatalog = {
  verdict:
    'Clubs are student-initiated by application, so the standing roster is small — five named Upper School organizations, mostly honor societies, student government, and one service org.',
  verdictHint: 'There is no published club directory; this is what the handbook and school pages confirm.',
  countNoun: 'named orgs',
  categories: [
    { key: 'honor', short: 'Honor societies', full: 'Honor society' },
    { key: 'gov', short: 'Student government', full: 'Student government' },
    { key: 'svc', short: 'Service', full: 'Service / discipleship' },
  ],
  clubs: [
    { name: 'National Honor Society', cat: 'honor', note: 'High School; application-based (weighted GPA 3.85 → 3.75 unweighted from the Class of 2024), October inductions' },
    { name: 'National Beta Club', cat: 'honor', note: 'High School (grades 10–12); GPA 3.50 with 10 service hours per semester and 2 service projects a year; fall inductions' },
    { name: 'Spanish Honor Society', cat: 'honor', note: 'High School — the "CCS Chapter of SHS"; last confirmed in the 2021–22 graduation-cords table' },
    { name: 'Student Council', cat: 'gov', note: 'High School; four officers elected each spring and two representatives per grade in the fall' },
    { name: 'The Timothy Project', cat: 'svc', note: 'High School service / discipleship org — students mentor Extended-Day children; application, teacher rec, September interview, October training, one hour weekly' },
  ],
  divisions: [
    {
      label: 'Student-initiated model',
      text: 'Carmel frames clubs as student-led. A student who wants to create a club asks the High School or Middle School office for a form and applies. The administration reviews the request and may accept or deny it. That process explains the small standing roster: the active list depends on who applies each year, and it is not published.',
      tag: 'School-reported',
    },
    {
      label: 'Middle School (6–8)',
      text: 'Two named organizations. The Student Government Association has a President, VP and Secretary plus two representatives per grade, nine students in all. The SGA runs a Charlotte Rescue Mission project, a banquet and Spirit Week. For 8th grade, there is the National Junior Honor Society (GPA 3.8+, October inductions).',
      tag: 'School-reported',
    },
    {
      label: 'Spiritual life & traditions',
      text: 'Chapel and tradition rather than clubs. The Ignite Praise Band leads Thursday chapel worship. The school year runs on these traditions: the Windy Gap retreat · See You at the Pole (led by the MS SGA and HS Student Council) · Spirit Week / Homecoming · J-Term in the 2021–22 handbook (a graduation-requirement week that can include mission trips; the 2026–27 requirements name a Mission Trip and Impact Week) · international missions trips.',
      tag: 'School-reported',
    },
  ],
  source:
    'carmelchristian.org — Family Handbook (2021–22 ed., pp. 74–75) · The Timothy Project page (no single published club directory)',
}

// Hickory Grove Christian — the school's own site has no clubs or activities
// page. Every group below is named on hgchristian.org (user, 2026-11-10: school sources only for every club list; plan plainclubs): the Performing
// Arts page (International Thespian Society, Chapel Band, Praise Team), the High
// School and Middle School pages (discipleship groups, Grove Groups), the Arts
// page (the Exodus yearbook and a weekly student broadcast). The International
// Culture Club was left out: its only mention now survives in an archived copy of a
// retired alumni page, not on the live site.
// The 27-organization PrivateSchoolReview roster was removed.
const HICKORY_GROVE_CHRISTIAN: ClubCatalog = {
  verdict:
    'Six student groups named on the school’s own pages — the school publishes no clubs page or full list.',
  verdictHint: 'Filter by category; each group is named on hgchristian.org.',
  countNoun: 'school-named groups',
  categories: [
    { key: 'faith', short: 'Faith & service', full: 'Service / discipleship' },
    { key: 'arts', short: 'Worship & arts', full: 'Arts / music club' },
    { key: 'media', short: 'Media', full: 'Publications & media' },
    { key: 'honor', short: 'Honor society', full: 'Honor society' },
  ],
  clubs: [
    { name: 'Discipleship groups', cat: 'faith', note: 'High School — groups that serve together on campus, such as making encouragement cards for elementary students' },
    { name: 'Grove Groups', cat: 'faith', note: 'Middle School — monthly grade-level gatherings that break into small discipleship groups' },
    { name: 'Chapel Band', cat: 'arts', note: 'High School — students audition, rehearse and help the worship pastors lead student-led chapel' },
    { name: 'Praise Team', cat: 'arts', note: 'Grades 7–8 — for students who want to use their musical gifts to lead others in worship' },
    { name: 'Exodus yearbook and school broadcast', cat: 'media', note: 'Produced by students: the annual yearbook and a weekly broadcast' },
    { name: 'International Thespian Society', cat: 'honor', note: 'High School — eligible theatre students can be inducted' },
  ],
  divisions: [
    {
      label: 'No published club list',
      text: 'The school’s site has no clubs or activities page. Its High School page sets aside “time during the school day for student clubs to meet,” but no list of those clubs is published.',
      tag: 'Not published',
    },
    {
      label: 'Missions & service',
      text: 'Seniors serve together each year on a mission trip to the Dominican Republic, while the rest of the high school serves locally during Mission Week. Spanish Immersion students interpret each week at the Hickory Grove Baptist Church food pantry.',
      tag: 'School-reported',
    },
  ],
  source:
    'hgchristian.org — Performing Arts · High School · Middle School · Arts · Missions & Service',
}

// ── Gaston Day ── SCHOOL-NAMED ONLY (user ruling, 2026-11-10: the Gaston club
// list comes only from the school's own website or documents). The school
// publishes no full clubs page: its Upper School page names three clubs by way
// of example and says students may start one with a faculty sponsor, and its
// Academic Profiles (2025-26, 2023-24) name VEX Robotics, Blutopia,
// Yearbook, Sunship Earth and NHS. iGEM was dropped 2026-11-22: no proof it is
// still active (user ruling, plan consistency4). The 20 entries reconstructed from
// PrivateSchoolReview and Niche, and iGEM's wiki-only detail, were removed in
// plan thespianname.
const GASTON_DAY: ClubCatalog = {
  verdict:
    'Nine organizations the school names itself. The standout: a VEX Robotics club that reached TSA Nationals in its first year.',
  verdictHint:
    'The school publishes no full clubs list. Its Upper School page names three clubs and the Student Government, and says students can start a new one with a faculty sponsor. Its Academic Profile names the rest.',
  countNoun: 'named orgs',
  categories: [
    { key: 'stem', short: 'STEM & competitive', full: 'STEM / competitive' },
    { key: 'pub', short: 'Publications', full: 'Publications & media' },
    { key: 'lead', short: 'Leadership & service', full: 'Leadership / service' },
    { key: 'cult', short: 'Language & culture', full: 'Culture & language' },
    { key: 'honor', short: 'Honor societies', full: 'Honor society' },
  ],
  clubs: [
    { name: 'VEX Robotics', cat: 'stem', note: 'Qualified for TSA VEX Nationals in 2023, its first year competing; previously 4th at state in FIRST Robotics' },
    { name: '3-D Printing Club', cat: 'stem', note: 'Named on the school’s Upper School page' },
    { name: 'Blutopia', cat: 'pub', note: 'Upper School literary and arts magazine — numerous Scholastic Art & Writing Awards and repeated NCSMA Literary Magazine Contest recognition' },
    { name: 'Yearbook', cat: 'pub', note: 'Runs as an Upper School course for credit' },
    { name: 'Upper School Student Government', cat: 'lead', note: 'Students discuss student issues and recommend changes on campus' },
    { name: 'Peer Mentoring', cat: 'lead', note: 'Sunship Earth — juniors and seniors mentor a fourth grader across the school year' },
    { name: 'Green Team', cat: 'lead', note: 'Named on the school’s Upper School page — environmental group' },
    { name: 'International Council', cat: 'cult', note: 'Named on the school’s Upper School page' },
    { name: 'National Honor Society', cat: 'honor', note: 'Members carry a 40-hour annual service requirement against the school-wide 25' },
  ],
  divisions: [
    {
      label: 'School-named only',
      text: 'Gaston Day publishes no full clubs or activities list. Every organization above is named on the school’s own pages or Academic Profile. Students can start a new club by finding a faculty sponsor, so the real list is likely longer.',
      tag: 'School-reported',
    },
    {
      label: 'The standout',
      text: 'VEX Robotics is the distinctive entry. It is in the 2025–26 profile, and it qualified for TSA VEX Nationals in 2023, the club’s first year.',
      tag: 'School-reported',
    },
    {
      label: 'Middle School (5–8)',
      text: 'Middle School students take required LEAD sessions alongside chorus, band, art or drama. The Spartan Strong Volunteer Service Award recognizes 50+ hours of service a year.',
      tag: 'Structural',
    },
  ],
  source:
    'gastonday.org — Upper School (3-D Printing Club, Green Team, International Council, Student Government) · Academic Profile 2025-2026 and 2023-2024 (VEX Robotics, Blutopia, Yearbook, Sunship Earth, NHS) · Middle School (LEAD, Spartan Strong)',
}

// ── Charlotte Catholic ── 76 clubs across the school's own six categories,
// parsed from the RAW HTML of the clubs directory rather than a summary: a
// page-summarizer pass over the same page returned 106, an overcount from
// renumbering within categories. The raw parse yields 78 title blocks, two of
// which ('Links & Resources', 'Stay Connected') are sidebar furniture. Category
// counts: edu·16, svc·23, comm·9, cult·4, sport·15, gen·9.
// The school profile's "over 50 club opportunities" is a round prose figure;
// the directory is the countable source. CCHS is 9–12, so there are no younger
// divisions to note — the division rows below record the publications gap and
// the service requirement instead.
const CHARLOTTE_CATHOLIC: ClubCatalog = {
  verdict:
    '76 clubs across six categories, nearly every one publishing a staff advisor, a meeting room and a written purpose.',
  verdictHint:
    'Service is the largest block at 23 clubs — unsurprising at a school where 70 service hours are required to graduate.',
  categories: [
    { key: 'edu', short: 'Education', full: 'Education' },
    { key: 'svc', short: 'Service', full: 'Service' },
    { key: 'comm', short: 'Community', full: 'Community' },
    { key: 'cult', short: 'Culture', full: 'Culture' },
    { key: 'sport', short: 'Sports', full: 'Sports' },
    { key: 'gen', short: 'General interest', full: 'General interest' },
  ],
  clubs: [
    { name: 'Alopecia Club', cat: 'edu', note: 'Supports students affected by alopecia and raises awareness across the school — advisor Mrs. Best' },
    { name: 'Apologetics Club', cat: 'edu', note: 'Push the difficult topics of Catholicism into light as to give the students at CCHS more insight into what the Catholic faith teaches — advisor Mr. Sifuentes, 304' },
    { name: 'Beacon of Truth', cat: 'edu', note: 'Educate the Beacon’s members with information pertaining to current events and the changing climate in the west through the lens of our Catholic faith — advisor Mr. Kennelly, 309' },
    { name: 'Finance Club', cat: 'edu', note: 'Learn more about personal finance, the stock market, and financial careers — advisor Mrs. Moricone, 212' },
    { name: 'Food and Friends', cat: 'edu', note: 'Food-allergy awareness, with service including food drives — advisor Ms. Davaz, 205' },
    { name: 'Global Citizens Club', cat: 'edu', note: 'Meet to discuss global events and raise awareness by supporting organizations with fundraising and service grounded in faith and charity — advisor Ms. Cabana, 512' },
    { name: 'Good Reads Club', cat: 'edu', note: 'Fosters a love of reading; runs a yearly children’s book drive — advisor Ms. Davaz, 205' },
    { name: 'Medical Pathways Club', cat: 'edu', note: 'This club is for students who have an interested in in pursuing careers in healthcare and the medical sciences — advisor Mrs. Cusack, 310' },
    { name: 'Music Production Club', cat: 'edu', note: 'Gives students hands-on experience with the full creative process of making music — advisor Mr. Queen, FAC Practice Rooms' },
    { name: 'Outdoors Club', cat: 'edu', note: 'Educate students about wilderness safety and to get more students outdoors — advisor Mr. Kennelly, 309' },
    { name: 'Robotics Club', cat: 'edu', note: 'Promote STEAM in charlotte Catholic and allow members to get hands on experience in one of the most important fields of engineering for the future — advisor Mr. Tucker, 517' },
    { name: 'Speech and Debate', cat: 'edu', note: 'The Speech and Debate team helps people to improve speaking and debating skills by competing at tournaments and creating a great community — advisor Mrs. Jennifer Taylor, CCHS Media Center' },
    { name: 'Think Pink Club', cat: 'edu', note: 'Spread awareness about breast cancer with the organization Go Jen Go — advisor Mrs. Nobary, College Room' },
    { name: 'Voices for All Club', cat: 'edu', note: 'The mission of our club is to promote awareness and understanding of sign language — advisor Mrs. Bick, 318' },
    { name: 'Voices for Life', cat: 'edu', note: 'The Voices for Life exists to educate students on beginning and end of life issues and to advocate for the voiceless through prayer, service… — advisor Mr. Quintero, 202' },
    { name: 'Young Authors Club', cat: 'edu', note: 'Works to improve creative writing skills, share writing projects, and cultivate a love of creating writing — advisor Mr. Gbenyon, 307' },
    { name: 'American Heart Club', cat: 'svc', note: 'Seeks to spread heart health awareness and to do service with heart health groups especially those who serve the underprivileged and minorities — advisor Mr. Kuhn, 219' },
    { name: 'Beds for Kids Club', cat: 'svc', note: 'Listed in the school’s clubs directory — advisor Mrs. Montague, 310' },
    { name: 'Best Buddies', cat: 'svc', note: 'Is dedicated to establishing a global volunteer movement that creates opportunities for 1:1 friendships — advisor Ms. Reynolds, 229' },
    { name: 'Caritas Club', cat: 'svc', note: 'Our club\'s very name is the Latin word for "love for all" or charity, the Christian love for humankind, so we embrace occasion to be the hands and… — advisor Dr. Leahy, 219' },
    { name: 'Change Lives Together Club', cat: 'svc', note: 'The purpose of CLT Foundation is to enrich and change the lives of special needs kids as well as kids with life altering medical circumstances. Advisor: Mrs. Taylor, Dance Room.' },
    { name: 'Clash Club', cat: 'svc', note: 'Bring together students who share an interest in a popular video game — advisor Ms. El Fahsi, 208' },
    { name: 'Create 4 Kids', cat: 'svc', note: 'This club meets once per month, in room 300, typically after school — advisor Mr. Goodier, 300' },
    { name: 'Environmental Club', cat: 'svc', note: 'Establish a physical connection of stewardship for God’s creation with service projects that improve our treatment of ecosystems and resources — advisor Mrs. Albertson, 325' },
    { name: 'Every Step Counts Club', cat: 'svc', note: 'Focuses on fun volunteer work centered around helping people with mobility issues — advisor Mr. Georges, 316' },
    { name: 'Golden Hearts Club', cat: 'svc', note: 'Bring joy to under privileged senior citizens — advisor Mrs. Cusack and Ms. DalCerro, 217' },
    { name: 'Habitat for Humanity', cat: 'svc', note: 'Focuses on service opportunities revolving around the construction of houses as well as volunteer work within various restore departments around… — advisor Mr. Smith' },
    { name: 'Happy Holiday Club', cat: 'svc', note: 'Help underprivileged people during the holidays — advisor Dr. Sigwald, 225' },
    { name: 'Helping Moms in Need', cat: 'svc', note: 'The Helping with Mom\'s in Needs Club is a club that partners with the Walking With Mom\'s in Need organization at St — advisor Mrs. Crainer, 319' },
    { name: 'Letters to Little Buddies', cat: 'svc', note: 'Advisor: Mrs. Finnegan, 223. Each member of the Letters to Little Buddies Club will have a pen pal from a MACS elementary school and write letters to them and do different…' },
    { name: 'Live Like Bryant', cat: 'svc', note: 'Is to raise money for the LLB foundation and help underprivileged children — advisor Mr. Chuttey, Library' },
    { name: 'Mel\'s Diner', cat: 'svc', note: "The Mel’s Diner Club will work to provide food for people in need such as the homeless in our community and refugees one Saturday per month. Advisor: Mrs. Kosanovich, St. Matthew's Parish Center." },
    { name: 'Muffin Ministry', cat: 'svc', note: 'Muffin Ministry is a club where students can bake muffins to be delivered to ministries serving the homeless at St — advisor Ms. El Fahsi, 208' },
    { name: 'Passion for Fashion', cat: 'svc', note: 'Collect gently used clothes to sell second hand and donate the proceeds to women’s charities — advisor Mrs. Simpson, 514' },
    { name: 'Pawsitive Impact Society', cat: 'svc', note: 'The purpose of Pawsitive Impact Society is to help support the humane society of Charlotte by making toys, donating food, and volunteering at the… — advisor Mrs. Bick, 318' },
    { name: 'Red Cross', cat: 'svc', note: 'Show knowledge and life-saving skills to prepare yourself for certain life changing situations — advisor Mrs. Tripp, 324' },
    { name: 'Ronald McDonald House Charities Club', cat: 'svc', note: 'The Ronald McDonald House Charities of Greater Charlotte Club will do bake sale fundraisers and supply drives to donate to the charity, and visit… — advisor Mrs. Burnham, 206' },
    { name: 'Wayfinders Ambassadors Club', cat: 'svc', note: 'Provide service opportunities to students and help unserved scholars at Wayfinders — advisor Mrs. Adamian, 521' },
    { name: 'U.S. Service Academy Club', cat: 'svc', note: 'Listed in the school’s clubs directory — advisor Mr. Needham' },
    { name: 'Campus Ministry Club', cat: 'comm', note: 'Listed below the club directory — advisor Mr. Quintero, Campus Ministry Offices' },
    { name: 'Catholic Beautification Club', cat: 'comm', note: 'The Charlotte Catholic Beautification Club will work to improve student life and honor God by beautifying the campus through service projects and… — advisor Mrs. Carano, Cafeteria' },
    { name: 'Legacy Club', cat: 'comm', note: 'Bring together students whose parent(s) are graduates of CCHS to foster community and strengthen the alumni connection — advisor Mrs. Clementi and Mr. Morgan, 218' },
    { name: 'Mental Health Club', cat: 'comm', note: 'Bring awareness to mental health issues in our school community and helping others in need — advisor Mrs. Clementi, Counseling' },
    { name: 'Morgan\'s Message Club', cat: 'comm', note: 'The purpose of Morgan’s Message is to normalize conversations about the mental and physical challenges that are prevalent in the student-athlete… — advisor Mr. Christmas, Gym' },
    { name: 'Photography Club', cat: 'comm', note: 'Creates an opportunity for students to build a community of interest through exploring the world of photography — advisor Mr. Johnson, 623' },
    { name: 'Rosary Club', cat: 'comm', note: 'Foster a deeper understanding and appreciation of the peaceful grace provided through the prayer of the Holy Rosary — advisor Mrs. Friedman, 303' },
    { name: 'Smiley Note Club', cat: 'comm', note: 'Wishes to make students in the CCHS community feel welcomed and cared for by writing kind words on sticky notes - or smiley notes - that will be… — advisor Mrs. Madden, 532' },
    { name: 'St. Augustine Club', cat: 'comm', note: 'The St. Augustine Club inspires students to deepen their relationship with Christ through prayer and service, encouraging teens to seek truth, purpose, and a living… — advisor Mr. Kennelly, 309' },
    { name: 'Achievers Club', cat: 'cult', note: 'Create an intentional space for sharing among Black students and other students at Charlotte Catholic — advisor Dr. Sigwald, 225' },
    { name: 'Asian American Pacific Islander Club', cat: 'cult', note: 'Is a club that allows students who are interested in or share an Asian-American Pacific Islander ethnic background and the Catholic faith — advisor Mr. Pham, Library' },
    { name: 'German Club', cat: 'cult', note: 'Works to promote the German language and culture through educational meetings, events, and service projects — advisor Mrs. Schmid-Rankin, 527' },
    { name: 'Spanish Club', cat: 'cult', note: 'The mission of the Spanish Club is to further educate our students by sharing experiences of Spanish-speaking communities by bringing in Spanish… — advisor Ms. Palomino, 204' },
    { name: 'Climbing Club', cat: 'sport', note: 'In the Climbing Club we will meet monthly or bi-monthly to climb at one of the three Inner Peaks locations in Charlotte — advisor Mr. Kalbaugh, 211' },
    // The directory heading misspells this 'Atheletes'; its own purpose text and the
    // national organization spell it 'Athletes' (plan plainclubs, 2026-11-10).
    { name: 'Fellowship of Christian Athletes', cat: 'sport', note: 'Advisor: Mr. Christmas, AD Office. The purpose of the Fellowship of Christian Athletes is to help athletes to know and grow in Christ and lead others to do the same through…' },
    { name: 'Figure Skating Club', cat: 'sport', note: 'Connect students who share a passion for figure skating and to help those interested learn how to skate — advisor Ms. El Fahsi, 208' },
    { name: 'Girls\' Rugby Team', cat: 'sport', note: 'Listed in the school’s clubs directory — advisor Mr. Zenmke, Carolina Sports Complex' },
    { name: 'Golf Club', cat: 'sport', note: 'Is a group of service-oriented students who strive to have a positive impact on the community while enjoying the game of golf — advisor Mr. Panther, 214' },
    { name: 'Lacrosse Club', cat: 'sport', note: "The Lacrosse Club's purpose is to get people together to learn about and play lacrosse in a fun and relaxed setting while also making new friends. Advisor: Mr. Kalbaugh, Davie Park." },
    { name: 'Men\'s Rugby Club', cat: 'sport', note: 'Represent CCHS and our catholic faith against other rugby teams while displaying virtue, loyalty and bringing honor to Charlotte Catholic — advisor Mr. Kuhn, 219' },
    { name: 'Pickleball Club', cat: 'sport', note: 'Allow students to participate in a very fun sport and make lasting connections with other students — advisor Mrs. Best, Campus Ministry' },
    { name: 'Ping Pong Club', cat: 'sport', note: 'The Ping Pong Club’s goal is to establish a community of new or existing ping pong players — advisor Mr. Needham, Commons' },
    { name: 'Running for a Reason', cat: 'sport', note: 'Help raise awareness for different charities in charlotte by attending 5ks that are supporting them — advisor Mr. Georges, 316' },
    { name: 'Sailing Club', cat: 'sport', note: 'Have fun sailing with friends and learn how to sail — advisor Mrs. Tripp, 324' },
    { name: 'Skateboarding Club', cat: 'sport', note: 'Make Friends through skating and promote skating in the community by cleaning skate parks — advisor Mr. Whitsell, Renaissance Skate Park' },
    { name: 'Soccer Souls', cat: 'sport', note: 'The mission of Soccer Souls is to spread the joy of soccer to others who either don’t know the game or don’t have the resources to play. Advisor: Mrs. Yarussi, 311.' },
    { name: 'Sports Medicine', cat: 'sport', note: 'Works to provide the best healthcare for athletes at CCHS while also educating students in methods of sports medicine and athletic care — advisor Mr. Wisocki, Training Room' },
    { name: 'Wakeboard Club', cat: 'sport', note: 'Offers students an opportunity to experience the sport of wakeboarding — advisor Mr. Hage, South Town Waterpark' },
    { name: 'Art Club', cat: 'gen', note: 'Work to build a community with a shared common love for art and learn and improve drawing, painting, and 3D art skills — advisor Mrs. Parks, 621' },
    { name: 'Card Game Club', cat: 'gen', note: 'Is centered around playing various card games — advisor Mr. Sifuentes, 304' },
    { name: 'Caring Cards Club', cat: 'gen', note: 'Our mission is to make sure others feel supported and cared for while undergoing hard times — advisor Mr. Galarde, 534' },
    { name: 'Flour Power', cat: 'gen', note: 'Hosts bake sales throughout the year to raise money for charity and hosts baking events to donate baked goods — advisor Ms. Cabanna, 512' },
    { name: 'Model United Nations', cat: 'gen', note: 'Listed in the school’s clubs directory — advisor Ms. Waldron' },
    { name: 'Music Appreciation Club', cat: 'gen', note: 'Provides a space for students to explore and discuss influential albums from across genres and eras — advisor Mr. Queen, Math Workroom' },
    { name: 'Play it Forward', cat: 'gen', note: 'A club that meets once a month to collaborate on board and strategy games — advisor Mr. Dorsett, 306' },
    { name: 'Pokemon Club', cat: 'gen', note: 'Allows students to come together in a fun, accepting environment to enjoy Pokemon and make friends — advisor Mr. Tucker, 517' },
    { name: 'Sew Fun', cat: 'gen', note: 'Sew fun is a club that teaches people how to sew and use a sewing machine — advisor Ms. Mirizio, 620' },
  ],
  divisions: [
    {
      label: 'Publications',
      text: 'The school newspaper, literary magazine, yearbook and a student podcast all exist. But they run as English courses, Journalism (234) and Yearbook (235), rather than as clubs. That is why none appears in this roster.',
      tag: 'Structural',
    },
    {
      label: 'Service (grades 9–12)',
      text: '70 approved service hours over four years are required to graduate — 10 in 9th grade and 20 in each of 10th–12th. At least 5 of each year’s hours are parish service. Hours are due by March 1 (April 1 in the 2026–27 handbook).',
      tag: 'Graduation requirement',
    },
    {
      label: 'Membership size',
      text: 'The directory publishes advisors and rooms but no membership numbers, application process or meeting schedule, so how large or selective any given club is cannot be judged from it.',
      tag: 'Not published',
    },
  ],
  source:
    'charlottecatholic.org — Clubs directory (Campus Ministry), parsed from raw HTML; School Profile 2025-2026 (PDF); New Family Resources; 2026-27 Student Handbook (PDF)',
}

// ── Trinity Episcopal ── the single-source roster, and the sharpest example of
// it in this file. THERE IS NO /clubs PAGE — it provably does not exist. The
// 2026-27 School Profile PDF carries the entire club list, as a run of names
// with NO descriptions of any kind. Since the fall-2026 redesign (recheck
// 2026-11-14) the four student identity groups and Invisible Differences are
// named nowhere else on the site, and nor are Odyssey of the Mind, Radagast
// Rabies, Creative Writing as a club, Climate Justice, Monday Math Mania or
// Girls on the Run & Let Me Run. Honor Council, Koinonia Representatives and
// Spirituality and Chapel Music are corroborated on live pages; Chess Club is
// corroborated in a DIFFERENT character than 'club' (a paid TED enrichment)
// and its row says so.
//
// ⚠️ COUNT CORRECTION. The research file's prose heading says "14 named clubs",
// but its own verbatim quote from the profile lists **15** — and its
// corroboration table beneath that heading has 15 rows. The quote and the table
// agree with each other; the heading is a transcription slip. Counted here from
// the quote, which is the primary evidence: 15 profile entries.
//
// So every `note` below is drawn from a DIFFERENT page than the roster — the
// K-8 Advantage page, the Honor Code page, the Middle School page, Chapel, TED —
// or, for those with no corroboration, says plainly that the profile names the
// club and nothing else is published. No note is invented from a club's name, which
// is what the Providence Day entry does with its generic descriptors; here the
// absence is the finding.
//
// Two clubs are added to the profile's 15 from the Middle School page: Mock
// Trial and Speech & Debate, which the live site presents as a 7th–8th elective
// with its own coach, and which the profile does not list as clubs.
// So 17 rows from two sources.
//
// Three roster conflicts are carried rather than resolved silently:
//  · Chess Club is corroborated ONLY as a paid TED after-school enrichment
//    ("for an additional fee"), not as a student club.
//  · "Girls on the Run & Let Me Run" is one profile entry naming two programs.
//    Since the fall-2026 redesign neither is named outside the profile; TED's
//    "boys and girls run clubs" may or may not be the same programs.
//  · Invisible Differences is listed among student clubs by the profile. The
//    old affinity-groups page called it a PARENT group, but that page is gone
//    (redesign, fall 2026), so the row now says only what the profile says.
//
// ⚠️ LIVE SITE ONLY (user, 2026-11-14, plan trinitysite). The Mock Trial state
// titles, the affinity purpose statements, the Koinonia structure and the
// 2025-26 profile comparison came out with the pages that published them. See
// the header of clubsPrograms/trinity-episcopal.ts.
//
// ⚠️ NO STUDENT NAMES anywhere — Trinity is K–8 (user rule, 2026-09-16).
// ⚠️ NJHS and Student Council are absent by research, not omission: zero hits
// sitewide and in both profile PDFs. Do not add either from a search result.
// ⚠️ NO PUBLICATIONS ROW. The student newspaper and literary magazine are
// confirmed absent; the yearbook exists but is run by the Parents' Association,
// so it is not a student club — and nothing here says the school has no yearbook.
const TRINITY_EPISCOPAL: ClubCatalog = {
  verdict:
    '17 clubs across both divisions.',
  verdictHint: 'Filter by interest.',
  categories: [
    { key: 'aff', short: 'Affinity', full: 'Affinity & identity' },
    { key: 'comp', short: 'Competitive', full: 'Competitive & academic' },
    { key: 'lead', short: 'Leadership', full: 'Leadership & governance' },
    { key: 'spirit', short: 'Spiritual life', full: 'Spiritual life' },
    { key: 'act', short: 'Active', full: 'Active & outdoors' },
    { key: 'spec', short: 'Special interest', full: 'Special interest' },
  ],
  clubs: [
    {
      name: 'Young Children of Color',
      cat: 'aff',
      note: 'Lower School — named in the 2026-27 School Profile. The school describes its affinity groups as "inclusive spaces for students and adults that are built around shared identities and experiences"',
    },
    {
      name: 'Young People of Color',
      cat: 'aff',
      note: 'Middle School — named in the 2026-27 School Profile; no description is published',
    },
    {
      name: 'Young People for Social Justice Group',
      cat: 'aff',
      note: 'Middle School — named in the 2026-27 School Profile; no description is published',
    },
    {
      name: 'Gender Sexuality Alliance Group',
      cat: 'aff',
      note: 'Middle School — named in the 2026-27 School Profile; no description is published',
    },
    {
      name: 'Invisible Differences',
      cat: 'aff',
      note: 'Listed among Middle School clubs and groups in the 2026-27 School Profile and nowhere else on the site; no description is published',
    },
    {
      name: 'Mock Trial',
      cat: 'comp',
      note: 'Middle School — one of the 7th–8th grade electives, listed as "Mock Trial and Speech & Debate", running on alternating days all year. Coached by Jennifer Bader, the school’s Mock Trial and Speech and Debate Coach',
    },
    {
      name: 'Speech & Debate',
      cat: 'comp',
      note: 'A 7th-grade course that meets every other day for one trimester, and part of the 7th–8th Mock Trial and Speech & Debate elective. Also coached by Jennifer Bader',
    },
    {
      name: 'Odyssey of the Mind',
      cat: 'comp',
      note: 'Named in the 2026-27 School Profile and nowhere else on the site; no description, advisor or competition result is published',
    },
    {
      name: 'Monday Math Mania',
      cat: 'comp',
      note: 'Named in the 2026-27 School Profile and nowhere else on the site; no description is published',
    },
    {
      name: 'Creative Writing',
      cat: 'comp',
      note: 'Named in the 2026-27 School Profile as a Middle School club; the phrase appears elsewhere on the site only as a teacher’s conference topic, never as a club',
    },
    {
      name: 'Honor Council',
      cat: 'lead',
      note: 'Middle School — "Each fall, Middle School students elect their peers to serve on the Honor Council," which holds classmates to the Middle School Pledge. The Honor Code was written by Middle School students and adopted in 2003',
    },
    {
      name: 'Koinonia Representatives',
      cat: 'lead',
      note: 'Middle School — representatives of the Koinonia advisory groups. At commencement, 8th-grade Koinonia leaders present the graduating class’s banner, which hangs from the Gym rafters',
    },
    {
      name: 'Climate Justice',
      cat: 'lead',
      note: 'Named in the 2026-27 School Profile and nowhere else on the site; no description, advisor or activity is published',
    },
    {
      name: 'Spirituality and Chapel Music',
      cat: 'spirit',
      note: 'In February 2026 the school announced "the creation of a Chapel Music Affinity Group in Middle School." Matt Moorman is Middle School Chaplain and Music Chaplain. Around it: biweekly Lower School chapels, a weekly Middle School chapel on Wednesdays, and a K–8 chapel every Friday in the Gym',
    },
    {
      name: 'Girls on the Run & Let Me Run',
      cat: 'act',
      note: 'Lower School — named as one entry, "Girls on the Run & Let Me Run", in the 2026-27 School Profile. Trinity Extended Day also offers "boys and girls run clubs" among its paid seasonal enrichments',
    },
    {
      name: 'Chess Club',
      cat: 'spec',
      note: 'Listed as a Lower School club in the School Profile. On the site it appears as a paid Trinity Extended Day enrichment: "seasonal enrichments are offered for an additional fee. These include chess club, boys and girls run clubs, music lessons, and much more."',
    },
    {
      name: 'Radagast Rabies',
      cat: 'spec',
      note: 'Named in the 2026-27 School Profile and nowhere else on the site; no description of any kind is published, and the name gives no clue to its purpose',
    },
  ],
  // No `divisions` (user, 2026-09-16). The four notes here — no clubs page, the
  // advisory structures, absent publications, unpublished membership criteria —
  // were research apparatus about the SOURCES rather than facts about the clubs,
  // and they read as a wall of caveats under a roster that speaks for itself.
  // All four remain in source-material/student-clubs/trinity-episcopal/.
  source:
    'tescharlotte.org — 2026-27 School Profile (PDF), the sole roster · The K-8 Advantage · The Honor Code · Middle School page (Electives) · Chapel · Trinity Extended Day · news, State of the School (Feb 11 2026) and Class of 2026 Commencement (Jun 1 2026)',
  countNoun: 'clubs',
}

// ── Charlotte Prep ── publishes NO clubs list ("room enough for everyone … in
// the club", with no club named). This roster is built from the clubs that
// appear in its own news stories and reports, each with its latest evidence in
// source-material/student-clubs/charlotte-prep/. Band and Chorus are taken in
// the school day, so they are on the Arts cards rather than here.
const CHARLOTTE_PREP: ClubCatalog = {
  verdict: 'Seven Middle School clubs and activities on the school’s own record.',
  verdictHint: 'No clubs list is published — each one here appears in the school’s news.',
  countNoun: 'clubs on record',
  categories: [
    { key: 'lead', short: 'Leadership', full: 'Leadership' },
    { key: 'comp', short: 'Competitive', full: 'Competitive & academic' },
    { key: 'arts', short: 'Arts', full: 'Arts & production' },
    { key: 'culture', short: 'Community', full: 'Culture & community' },
    { key: 'spec', short: 'Special interest', full: 'Special interest' },
  ],
  clubs: [
    {
      name: 'Student Council',
      cat: 'lead',
      note: 'Grades 5–8, with an 8th-grade president; led the 2024–25 Middle School assemblies and the Hurricane Helene relief drive',
    },
    {
      name: 'Student Ambassadors',
      cat: 'lead',
      note: 'Middle School students who lead guest tours, most recently at the 2nd-grade Black History Lunch & Learn in February 2026',
    },
    {
      name: 'Model UN',
      cat: 'comp',
      note: 'A club since 2020; CHARMUN member school since 2023, with delegate awards in 2023 and 2024',
    },
    {
      name: 'Set Design Club',
      cat: 'arts',
      note: 'Middle School; built props and costumes for the November 2025 one-act, Alice',
    },
    {
      name: 'Stage Crew',
      cat: 'arts',
      note: 'Runs the spring stage show alongside the set design club — named for Willy Wonka Jr. in 2024',
    },
    {
      name: 'MOSAIC MS Diversity Club',
      cat: 'culture',
      note: 'The Middle School diversity club; ten members attended the ACT Middle School Diversity Conference in both 2023–24 and 2024–25',
    },
    {
      name: 'Dungeons & Dragons Club',
      cat: 'spec',
      note: 'Founded by a student in the Class of 2023; last mentioned in January 2024',
    },
  ],
  divisions: [
    {
      label: 'Joy Term (K–8)',
      text: 'Each January since 2025, "over 20 mini-courses" — from Juggling and Prep Poetry Jam to Show Choir and Surviving the Zombie Apocalypse — with each student taking 3 to 4.',
      tag: 'School-reported',
    },
    {
      label: 'After School Studios',
      text: 'Fee-based studios each fall and spring, such as STEM, Hindi, chorus, ukulele, printmaking and theatre — covered in the After School section.',
      tag: 'Structural',
    },
  ],
  source:
    'charlotteprep.org — news stories 2023–2026 (Student Council, Model UN, Alice, Willy Wonka Jr., Joy Term), the Prep Fund report and the Strategic Plan 2022–2027',
}

const CATALOG: Record<string, ClubCatalog> = {
  'charlotte-catholic': CHARLOTTE_CATHOLIC,
  'charlotte-latin': CHARLOTTE_LATIN,
  'providence-day': PROVIDENCE_DAY,
  'charlotte-country-day': CHARLOTTE_COUNTRY_DAY,
  cannon: CANNON,
  'charlotte-christian': CHARLOTTE_CHRISTIAN,
  'covenant-day': COVENANT_DAY,
  'davidson-day': DAVIDSON_DAY,
  'carmel-christian': CARMEL_CHRISTIAN,
  'hickory-grove-christian': HICKORY_GROVE_CHRISTIAN,
  'gaston-day': GASTON_DAY,
  'trinity-episcopal': TRINITY_EPISCOPAL,
  'charlotte-prep': CHARLOTTE_PREP,
}

/**
 * The interest-index catalog for a school, or undefined to fall back to prose.
 *
 * This layer's prose is extracted under the `catalog.` prefix of the
 * student-clubs overlay — the same file `loadClubsOverlay()` fetches — because
 * it renders as one of that topic's five cards. With no overlay for `lang` the
 * English object is returned by reference (see src/lib/localizeData.ts).
 */
export function clubCatalog(schoolSlug: string, lang = 'en'): ClubCatalog | undefined {
  const en = CATALOG[schoolSlug]
  if (!en || lang === 'en') return en
  // Keys are `<school>:catalog.<field>`, so resolve the entry nested under its
  // prefix and unwrap — that makes walk() build exactly those paths.
  const idx = overlayIndex('student-clubs', lang)
  if (!idx) return en
  return localized({ catalog: en }, idx, schoolSlug).catalog
}
