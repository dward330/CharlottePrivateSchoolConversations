// Structured "Academic & Competitive Clubs" layered read.
//
// Powers the expanded state of the Academic & Competitive Clubs card on the
// school detail page (see components/ClubClusters.tsx), replacing the generic
// prose renderer for this one metric. Recreates the "2a — Finalized" design in
// "Academic Clubs Expand Options.dc.html" using the app's own tokens
// (src/index.css) — the same recreate-in-app pattern the Financial Aid deep-dive
// followed.
//
// Every figure is transcribed from that school's OWN research dossier in
// source-material/ (the same text that ships as
// src/content/student-clubs/<school>.json) — nothing is inferred, averaged, or
// carried across schools. The schools' slates genuinely differ (Latin's flagship
// is a top-20 NSDA debate program; Country Day's is Model UN; Cannon's is an
// FLL robotics team; Davidson Day publishes no competitive club result at all),
// so each entry names its own real clusters, flagship,
// and verified events. A school with no entry falls back to the standard prose
// card.

import { localized, overlayIndex } from '../lib/localizeData.ts'

/** Whether a row's headline claim carries a verified external result.
 *  - 'verified' → accent tag (an outcome confirmed by an outside body/event)
 *  - 'reported' → outline tag (existence/participation, results not published)
 *  The exact tag wording is per-row in `evidenceLabel`, since schools cite
 *  their evidence differently ("Verified — event", "Official list", "School
 *  news", "School-reported", "Named only"). */
export type ClubEvidence = 'verified' | 'reported'

/** One cluster row — either a single flagship club or a named group. */
export type ClubRow = {
  /** Display name. Multi-club rows carry a " clubs →" suffix per the design. */
  name: string
  /** One-liner that names the member clubs, so all clubs stay visible collapsed. */
  oneLiner: string
  /** Whether the row gets the accent (verified) or outline (reported) tag. */
  evidence: ClubEvidence
  /** Tag wording, e.g. 'Verified — event', 'Official list', 'School news'. */
  evidenceLabel: string
  /** 1–2 sentence research note revealed when the row is expanded. */
  note: string
  /** Source line shown under the note. */
  source: string
  /** The school pages behind `source`, rendered as links beneath it (plan
   *  pdrevamp). Optional: a row with no page to link keeps its text line only. */
  sourceLinks?: { label: string; url: string }[]
}

export type ClubClusters = {
  /** Bold lead of the verdict line (shown collapsed and expanded). */
  verdict: string
  /** Muted continuation of the verdict line. */
  verdictHint: string
  rows: ClubRow[]
}

// ── Providence Day ── the design's own "2a" reference. Sixteen clubs on the
// official list plus LEGO League from the Upper School IDEAS page (plan pdrevamp,
// 2026-12-03) = seventeen. Originally: sixteen clubs on the
// official Upper School list, in five clusters; DECA is the co-flagship (advanced
// state → national ICDC 2026). Verbatim from the 2a section, cross-checked
// against src/content/student-clubs/providence-day.json.
const PROVIDENCE_DAY: ClubClusters = {
  verdict: 'Seventeen clubs compete, in five clusters; DECA is the co-flagship.',
  verdictHint: 'Open any row for the full research note and its source.',
  rows: [
    {
      name: 'DECA',
      oneLiner: "Advanced from the state conference to the national ICDC in '26",
      evidence: 'verified',
      evidenceLabel: 'Verified — event',
      note: 'The competitive co-flagship: DECA advanced from the state career development conference to the national ICDC in 2026. Individual placements are not public.',
      source: "Upper School Club List '25–26; school news",
      sourceLinks: [
        { label: 'providenceday.org — DECA at the state competition, 2026', url: 'https://www.providenceday.org/pd-communications/news-media/post/~board/news-media/post/providence-day-deca-club-shines-at-state-competition-and-heads-to-nationals' },
        { label: 'providenceday.org — Upper School IDEAS (club list)', url: 'https://www.providenceday.org/the-pd-difference/innovation-technology/upper-school-ideas' },
      ],
    },
    {
      name: 'Civic clubs →',
      oneLiner: 'Speech & Debate, Mock Trial, Model U.N., World Quest, Quiz Bowl',
      evidence: 'reported',
      evidenceLabel: 'Official list',
      note: "Five civic and rhetoric programs confirmed on the official Upper School list. Event placements are largely not public — existence, not results, is what's confirmed.",
      source: "Upper School Club List '25–26",
    },
    {
      name: 'STEM clubs →',
      oneLiner: 'Science Olympiad, Robotics, TSA, Drone Club, Build Your Own Boat, LEGO League',
      evidence: 'reported',
      evidenceLabel: 'Official list',
      note: 'Six STEM programs including the Technology Student Association, a LEGO League team and a build-your-own-boat team. The school says the boat team won the overall title at the Whitewater Center’s Build Your Own Boat Festival two years running (the page gives no years). Other competition results are not published.',
      source: "Upper School Club List '25–26 · Upper School IDEAS page (Dec 2026)",
      sourceLinks: [
        { label: 'providenceday.org — Upper School IDEAS (club list)', url: 'https://www.providenceday.org/the-pd-difference/innovation-technology/upper-school-ideas' },
      ],
    },
    {
      name: 'Business & econ clubs →',
      oneLiner: 'FBLA, Euro Challenge, PD Economics Challenge — plus DECA',
      evidence: 'reported',
      evidenceLabel: 'Official list',
      note: 'A standout strand for a school this size — four business and economics competition chapters on the official list.',
      source: "Upper School Club List '25–26",
      sourceLinks: [
        { label: 'providenceday.org — Upper School IDEAS (DECA)', url: 'https://www.providenceday.org/the-pd-difference/innovation-technology/upper-school-ideas' },
      ],
    },
    {
      name: 'Health & esports clubs →',
      oneLiner: 'HOSA and a competitive E-Sports Club',
      evidence: 'reported',
      evidenceLabel: 'Official list',
      note: 'HOSA (health occupations) and a competitive esports program round out the slate.',
      source: "Upper School Club List '25–26",
      sourceLinks: [
        { label: 'providenceday.org — HOSA medical panel, 2023', url: 'https://www.providenceday.org/pd-communications/news-media/post/~board/news-media/post/pds-hosa-club-holds-inaugural-medical-panel-for-aspiring-healthcare-professionals' },
        { label: 'providenceday.org — Upper School IDEAS (Esports)', url: 'https://www.providenceday.org/the-pd-difference/innovation-technology/upper-school-ideas' },
      ],
    },
  ],
}

// ── Charlotte Latin ── the flagship is Speech & Debate by a wide margin (NSDA
// top-20 Schools of Excellence, charter + 200 Club). This is the same slate the
// design's 1a/1b/1c explorations were drawn from. From
// src/content/student-clubs/charlotte-latin.json.
const CHARLOTTE_LATIN: ClubClusters = {
  verdict: 'Six programs compete; Speech & Debate is national-tier.',
  verdictHint: 'Open any row for the full research note and its source.',
  rows: [
    {
      name: 'Speech & Debate',
      oneLiner: "Top-20 NSDA program nationally; 5th in Public Forum at the 2025 Nationals",
      evidence: 'verified',
      evidenceLabel: 'Verified — NSDA',
      note: 'A true national-level program, with outside evidence: the NSDA Debate Schools of Excellence Award (top 20 nationally), charter status, and 2025 membership in the 200 Club. Director Bilal Butt holds a second NSDA Diamond. Recent Nationals results: a 5th-place pair (Public Forum) · a 25th-place pair · a 33rd-place finish (World Schools) · an Academic All-American.',
      source: 'charlottelatin.org — News & Speech and Debate; NSDA',
    },
    {
      name: 'Science Olympiad',
      oneLiner: "Div B (MS) + Div C (US); reached the NC state tournament in '26",
      evidence: 'verified',
      evidenceLabel: 'Verified entry',
      note: "Appearing in the '26 NC State Tournament field confirms the Div C team advanced past regionals. The public result table doesn't list a confirmed finishing rank, so no placement is claimed.",
      source: "NC Science Olympiad; Duosmium '26 NC State (Div. C)",
    },
    {
      name: 'Model UN',
      oneLiner: 'Local + international conferences, incl. NAIMUN at Georgetown',
      evidence: 'reported',
      evidenceLabel: 'School-reported',
      note: 'Delegate-award counts aren’t published consistently from year to year. So this row describes the program as a whole and gives no medal count. The school notes international travel for both Model UN and Debate.',
      source: 'charlottelatin.org — Clubs; Upper School Profile',
    },
    {
      name: 'World Quest',
      oneLiner: 'Current-affairs quiz competition vs local high schools, annually',
      evidence: 'reported',
      evidenceLabel: 'School-reported',
      note: 'An academic-quiz-style competition on current affairs, geography, and history — distinct from Model UN.',
      source: 'charlottelatin.org — Clubs',
    },
    {
      name: 'Math Team',
      oneLiner: 'CLS Math Team competes interscholastically; standings unpublished',
      evidence: 'reported',
      evidenceLabel: 'School-reported',
      note: 'The Math Club feeds the CLS Math Team; the separate CLS Math Tutors club extends math into service via tutoring partnerships with local schools. Competition results aren’t published in detail.',
      source: 'charlottelatin.org — Clubs',
    },
    {
      name: 'Individual STEM',
      oneLiner: "A junior placed at the NC State Science & Engineering Fair, spring '26",
      evidence: 'reported',
      evidenceLabel: 'School news',
      note: 'Individual science-fair and research competition recurs in the school’s news beyond team clubs.',
      source: "charlottelatin.org — School News, April '26",
    },
  ],
}

// ── Cannon ── flagship is the Brainy Yaks FLL robotics team (top 100 of 32,000+
// at FLL Worlds, back-to-back 2024 & 2025). From
// src/content/student-clubs/cannon.json.
const CANNON: ClubClusters = {
  verdict: 'A robotics-led slate; the Brainy Yaks reached the FLL World top 100.',
  verdictHint: 'Open any row for the full research note and its source.',
  rows: [
    {
      name: 'Brainy Yaks',
      oneLiner: "FLL robotics (grades 6–10); top 100 of 32,000+ at Worlds, '24 & '25",
      evidence: 'verified',
      evidenceLabel: 'Verified — FLL Worlds',
      note: 'Cannon’s standout: a FIRST LEGO League team that won the NC Champions Award and finished top 100 of 32,000+ teams at the FLL World Championship in Houston, in back-to-back years (2024 and 2025). Its coach earned one of only four FLL Coach/Mentor Awards.',
      source: 'cannonschool.org — Brainy Yaks FLL Top 100 (2025); Independent Tribune',
    },
    {
      name: 'Business & academic →',
      oneLiner: 'DECA (’26 CDC finalists), Model UN (Duke DUMUNC awards)',
      evidence: 'verified',
      evidenceLabel: 'Verified — event',
      note: 'DECA students reached finalist standing at the 2026 CDC (entrepreneurship, marketing, personal finance). The Model UN team attended Duke’s DUMUNC among 400+ delegates, earning Outstanding Delegate and Verbal Commendation.',
      source: 'Deans’ Daily Download — Cannon Upper School',
    },
    {
      name: 'Esports',
      oneLiner: 'Cannon School Gaming — dedicated esports lab since 2021',
      evidence: 'reported',
      evidenceLabel: 'School-reported',
      note: 'Cannon School Gaming launched in fall 2020 and runs from a dedicated lab (converted 2021); titles include Fortnite, League of Legends, Rocket League, and Overwatch, alongside a "Business of Esports" course.',
      source: 'cannonschool.org — Esports / Cannon School Gaming',
    },
    {
      name: 'Middle School teams →',
      oneLiner: 'Science Olympiad, Envirothon, Battle of the Books, Model UN',
      evidence: 'reported',
      evidenceLabel: 'School-reported',
      note: 'The Middle School fields several academic-competition teams; a full multi-year results history is not centrally published.',
      source: 'cannonschool.org — Middle School Student Life',
    },
  ],
}

// ── Charlotte Christian ── a spread across business, debate, diplomacy, classical
// language, robotics, and chess; the one documented result is a Middle School
// Chess Team second place. From src/content/student-clubs/charlotte-christian.json.
const CHARLOTTE_CHRISTIAN: ClubClusters = {
  verdict: 'Clubs span six fields; the Middle School Chess Team placed 2nd.',
  verdictHint: 'Open any row for the full research note and its source.',
  rows: [
    {
      name: 'Chess Team',
      oneLiner: 'Competitive Middle School team — earned 2nd place at a tournament',
      evidence: 'verified',
      evidenceLabel: 'Verified — event',
      note: 'Chess is a Middle School after-school club with a competitive team; school news reported the team earning second place at a tournament ("Making Their Move"). It is the one documented competitive result in this slate.',
      source: 'charlottechristian.com — Middle School; CCS News',
    },
    {
      name: 'US academic clubs →',
      oneLiner: 'DECA, Debate, Model UN, Latin Club',
      evidence: 'reported',
      evidenceLabel: 'Official list',
      note: 'The Upper School lists a business and marketing chapter (DECA), a student-led Debate club, Model UN, and a Latin Club. The Latin Club is tied to the classical world-languages program. Competition records for each club are not published.',
      source: 'charlottechristian.com — Upper School',
    },
    {
      name: 'Robotics →',
      oneLiner: 'VEX teams across Upper, Middle, and Lower School',
      evidence: 'reported',
      evidenceLabel: 'Official list',
      note: 'A VEX VRC Robotics Competition Team for grades 9–12, VEX competition teams in Middle School innovation electives, and a recently-added competitive Lower School robotics team.',
      source: 'charlottechristian.com — Upper & Middle School; parent reviews',
    },
  ],
}

// ── Charlotte Country Day ── flagship is Model UN, the best-documented competitive
// program (repeat conference awards). From
// src/content/student-clubs/charlotte-country-day.json.
const CHARLOTTE_COUNTRY_DAY: ClubClusters = {
  verdict: 'Model UN and World Quest lead, with repeat awards and wins.',
  verdictHint: 'Open any row for the full research note and its source.',
  rows: [
    {
      name: 'Model UN',
      oneLiner: 'Delegations of 10–20 to UNC (MUNCH) and Virginia (VAMUN), 2024–26',
      evidence: 'verified',
      evidenceLabel: 'Verified — event',
      note: 'Country Day’s best-documented competitive program. At MUNCH (March 2025), seventeen students competed and six earned awards, including four Outstanding Delegate honors. A Virginia conference brought a Best Delegate award. Both Middle and Upper School delegations are active.',
      source: 'charlottecountryday.org — school news (MUNCH 2025 and 2026, VAMUN 2025)',
    },
    {
      name: 'Robotics',
      oneLiner: 'Confirmed by name through student profiles; no results published',
      evidence: 'reported',
      evidenceLabel: 'Named only',
      note: 'Robotics is confirmed by name via student profiles in the news archive, but no public competition results (FIRST, VEX, or similar) surfaced for the Upper School program.',
      source: 'charlottecountryday.org — school news (scholarship nominee profiles)',
    },
    {
      name: 'World Quest',
      oneLiner: 'First place at Academic WorldQuest “nearly every year,” the school says',
      evidence: 'reported',
      evidenceLabel: 'School-reported',
      note: 'The school’s International Studies page says students “finish in first place at the Academic WorldQuest competition nearly every year.” It also counts 23 wins across Academic WorldQuest, Euro Challenge and Model UN conferences combined. It does not list the years.',
      source: 'charlottecountryday.org/cd-education/international-studies — International Studies',
    },
    {
      name: 'Euro Challenge',
      oneLiner: 'An Upper School team, counted in the school’s 23 combined wins',
      evidence: 'reported',
      evidenceLabel: 'School-reported',
      note: 'The school lists Euro Challenge among its Upper School international programs. Its count of 23 wins combines Euro Challenge, Academic WorldQuest and Model UN conferences. It does not say how many came from Euro Challenge.',
      source: 'charlottecountryday.org/cd-education/international-studies — International Studies',
    },
  ],
}

// ── Davidson Day ── a small school with no published competitive club result.
// The Middle School Battle of the Books row was removed (user, 2026-11-10: school sources only for every club list; plan plainclubs): its regional
// first place appears on no Davidson Day page. What remains is the school's
// honor society and diploma programs, each named on davidsonday.org.
const DAVIDSON_DAY: ClubClusters = {
  verdict: 'No competitive club result is published; the school’s academic distinctions are its honor society and diploma programs.',
  verdictHint: 'Open any row for the full research note and its source.',
  rows: [
    {
      name: 'Honors & distinctions →',
      oneLiner: 'National Honor Society (28 in ’25), Global Studies Diploma, Acclaim Scholars',
      evidence: 'reported',
      evidenceLabel: 'School-reported',
      note: 'Davidson Day has a confirmed National Honor Society chapter (28 members, Class of 2025). It also has a Global Studies Diploma that recognizes research and international study, and the Acclaim Scholars merit program. Chapter details are not published.',
      source: 'davidsonday.org — College Counseling; Diploma Distinctions; Tuition & Affordability',
    },
    {
      name: 'Research showcase',
      oneLiner: 'Davidson Day Scholars Research Conference (Upper School capstones)',
      evidence: 'reported',
      evidenceLabel: 'School-reported',
      note: 'The venue where Global Studies Diploma seniors present capstone research; some students also present at a collegiate archaeology conference.',
      source: 'davidsonday.org — Diploma Distinctions; school blog (AFAR conference presentations)',
    },
  ],
}

// ── Covenant Day ── the flagship is Mock Trial, whose courtroom artist won a
// regional and finished 2025 state runner-up — the program's best-documented
// statewide result. The school publishes no club directory, so the slate is a
// documented floor. The two third-party-roster rows (STEM clubs, language
// clubs) were removed (user, 2026-11-10: school sources only for every club list; plan plainclubs). From src/content/student-clubs/covenant-day.json.
const COVENANT_DAY: ClubClusters = {
  verdict: 'A documented floor of a slate; Mock Trial carries the statewide result.',
  verdictHint: 'Open any row for the full research note and its source.',
  rows: [
    {
      name: 'Mock Trial',
      oneLiner: 'Courtroom artist: regional champion, 2025 NC state runner-up',
      evidence: 'verified',
      evidenceLabel: 'Verified — NC Mock Trial',
      note: 'The school’s flagship competitive club, named on its own high-school page. NC Mock Trial Program records show a "Covenant Day School Blue" team. The suffix implies more than one team. A courtroom artist on that team won the courtroom-artist regional in Hickory and finished as 2025 State Champion Courtroom Artist runner-up.',
      source: 'ncmocktrial.org — regional & state courtroom-artist results',
    },
    {
      name: 'Academic signatures',
      oneLiner: 'Senior Capstone Project, McKnight Oratory',
      evidence: 'reported',
      evidenceLabel: 'School-reported',
      note: 'The required Senior Capstone Project and the McKnight Oratory speaking event are the school’s named academic signatures. Both are milestones in the school program rather than clubs. This row lists them because they are where academic competition happens at this school.',
      source: 'covenantday.org — High School academics; Student Life',
    },
  ],
}

// ── Carmel Christian ── the thinnest competitive footprint in the set, and
// honestly so: a deep pass through the Family Handbook, the live site nav, and
// the aggregators confirmed NO standing Upper School academic-competition clubs
// — no robotics/FIRST, debate, Model UN, mock trial, quiz bowl, DECA/FBLA, or
// chess-as-club (chess exists only as an Extended-Day enrichment class; the
// Geography/Spelling bees are school-run gr 1–8 events, not HS clubs). Because
// clubs are student-initiated by application, there is no standing competitive
// slate to name. What genuinely lives in this area is academic recognition —
// the honor societies — so the two rows below are real (not fabricated
// competition clubs), and the verdict states the absence plainly. From
// source-material/student-clubs/carmel-christian/.
const CARMEL_CHRISTIAN: ClubClusters = {
  verdict: 'No standing academic-competition clubs; academic distinction runs through honor societies.',
  verdictHint: 'Open any row for the full research note and its source.',
  rows: [
    {
      name: 'Honor societies →',
      oneLiner: 'National Honor Society, National Beta Club, Spanish Honor Society (+ NJHS in the MS)',
      evidence: 'reported',
      evidenceLabel: 'Handbook',
      note: 'Academic recognition rather than competition. The High School runs the National Honor Society, which takes an application and a 3.85 weighted GPA (3.75 unweighted from the Class of 2024). It also runs the National Beta Club (grades 10–12; GPA 3.50 with service hours) and a Spanish Honor Society. The Middle School has the National Junior Honor Society for 8th grade. These are the school’s academic distinctions in this area.',
      source: 'carmelchristian.org — Family Handbook (2021–22 ed.)',
    },
    {
      name: 'Student-initiated clubs',
      oneLiner: 'No standing robotics, debate, Model UN, mock trial, quiz bowl, or DECA club',
      evidence: 'reported',
      evidenceLabel: 'Confirmed absent',
      note: 'The handbook and the live site confirmed that none of the usual academic-competition clubs runs as a standing Upper School organization. Clubs are started by students through an application. So any such club would depend on students applying to start it in a given year. Chess appears only as an Extended-Day enrichment class.',
      source: 'carmelchristian.org — Family Handbook (2021–22 ed.) and live site',
    },
  ],
}

// Hickory Grove Christian — NO ENTRY. Both former rows (five honor societies,
// and HOSA / Public Speaking / Apologetics / Venture) rested on the
// PrivateSchoolReview roster, and the school's own pages name no academic or
// competitive club, so the card is omitted rather than shipped empty (user, 2026-11-10: school sources only for every club list; plan plainclubs).

// ── Gaston Day ── school-named only (user ruling, 2026-11-10). The flagship
// result is in the school's own Academic Profile: a TSA VEX Nationals
// qualification in the club's first year (2025-26). The third-party "competition
// clubs" row was removed in plan thespianname, and the iGEM row in plan
// consistency4 (no proof the team is still active).
const GASTON_DAY: ClubClusters = {
  verdict: 'The top result the school names is a first-year VEX Nationals qualification.',
  verdictHint: 'Open any row for the full research note and its source.',
  rows: [
    {
      name: 'VEX Robotics',
      oneLiner: 'Qualified for TSA VEX Nationals in 2023 — its first year of competing',
      evidence: 'verified',
      evidenceLabel: 'Verified — event',
      note: 'Alongside the robotics club, Robotics (H) and Engineering (H) run as Upper School courses. A renovated makerspace supports them, with 3-D printers, laser cutters and CNC machines. On the club itself, the school\'s own profile states it plainly: "After years of operating a joint-school robotics team competing in FIRST Robotics where they placed 4th in state level competition, Gaston Day launched its own VEX Robotics Club and qualified for Technology Student Association VEX Nationals in 2023, the first year of joining the competition."',
      source: 'gastonday.org — Academic Profile 2025-2026 (Signature Learning Experiences)',
    },
    {
      name: 'Publications →',
      oneLiner: 'Blutopia, Yearbook',
      evidence: 'verified',
      evidenceLabel: 'Verified — award',
      note: 'Blutopia is the one publication with a documented award record. The magazine is entirely student-developed, created and published. Blutopia has taken numerous Scholastic Art and Writing Awards. It is also consistently recognized in the North Carolina Scholastic Media Association\'s Literary Magazine Contest. The school does not publish award counts or years, so the word "numerous" comes from the school itself.',
      source: 'gastonday.org — Academic Profile 2025-2026 (Signature Learning Experiences)',
    },
    {
      name: 'Honor society →',
      oneLiner: 'National Honor Society',
      evidence: 'reported',
      evidenceLabel: 'Named only',
      note: 'The school names one honor society. NHS members carry a 40-hour annual service requirement against the school-wide 25 — the one induction-adjacent figure the school publishes. No GPA thresholds, chapter name or member count is published, and the profile does not mention the National Merit program at all.',
      source: 'gastonday.org — Academic Profile 2025-2026',
    },
  ],
}

// ── Charlotte Catholic ── the competitive slate is genuinely thin in public
// relative to the school's size: 76 clubs, but almost none publish results. The
// strongest documented competitive outcome anywhere in the research is the
// Blumey Awards theatre record (fifteen finalist places, 2024-26), which belongs to The
// Arts rather than here. Speech & Debate has a real competitive history but the
// only coverage found is from 2017 — nine years old — so it is recorded as
// reported rather than verified, with the staleness stated in the note.
const CHARLOTTE_CATHOLIC: ClubClusters = {
  verdict:
    'Ten honor societies and a competitive slate that mostly does not publish results.',
  verdictHint: 'Open any row for the full research note and its source.',
  rows: [
    {
      name: 'Speech and Debate',
      oneLiner: 'The one club with a documented competitive record — but it is from 2017',
      evidence: 'reported',
      evidenceLabel: 'School news — stale',
      note: 'Diocesan coverage records a North Carolina state runner-up finish and a Program Oral Interpretation state champion. That coverage is from 2017, so no current standing can be claimed. The 2026–27 directory lists Mrs. Montague as advisor, in Room 308.',
      source: 'catholicnewsherald.com (2017); clubs directory',
    },
    {
      name: 'Honor societies →',
      oneLiner:
        'NHS, Mu Alpha Theta, Science NHS, Rho Kappa, International Thespian, National Art, plus Spanish, French, German and Latin',
      evidence: 'reported',
      evidenceLabel: 'Official list',
      note: 'Ten societies named on the school profile. Published GPA criteria exist for five: NHS 3.9, Mu Alpha Theta 4.5 in mathematics, Science NHS 4.25 science with 4.0 overall, Rho Kappa 3.75, and International Thespian 3.0 plus 60 points. The four world-language societies and the National Art Honor Society publish no threshold, and none publishes a membership count.',
      source: 'School Profile 2025-2026 (PDF)',
    },
    {
      name: 'STEM clubs →',
      oneLiner: 'Robotics, Health Occupations Students of America, Science Interest, Finance',
      evidence: 'reported',
      evidenceLabel: 'Named only',
      note: 'Robotics exists to "promote STEAM in Charlotte Catholic and allow members to get hands-on experience" under Mr. Tucker in Room 512. But no competition circuit, team number or result is published for it. Health Occupations Students of America and the Science Interest Club are new to the 2026–27 directory and publish no description yet. Finance is a career-exploration club, not a competitive team.',
      source: 'Clubs directory',
    },
    {
      name: 'Civic and academic clubs →',
      oneLiner: 'Model United Nations, Beacon of Truth, Apologetics, Young Authors, Good Reads',
      evidence: 'reported',
      evidenceLabel: 'Named only',
      note: 'Model UN is the only entry that competes in the usual way, and CCHS publishes no conference attendance or awards for it. The rest are discussion and faith-formation clubs. Several are explicitly framed through a Catholic lens, which is what sets this school\u2019s academic clubs apart.',
      source: 'Clubs directory',
    },
    // New to the 2026–27 directory (plan consistency7, CCHS-W1).
    {
      name: 'Mock Trial and Moot Court',
      oneLiner: 'New to the 2026–27 directory, both under Mr. DePalma',
      evidence: 'reported',
      evidenceLabel: 'Named only',
      note: 'Both are listed in the Education category of the 2026–27 clubs directory, with Mr. DePalma as advisor in Room 513. Neither entry publishes a description yet, and CCHS publishes no competition circuit or result for either.',
      source: 'Clubs directory (2026–27)',
    },
    {
      name: 'The publications gap',
      oneLiner: 'Newspaper, literary magazine, yearbook and podcast run as courses, not clubs',
      evidence: 'reported',
      evidenceLabel: 'Structural',
      note: 'Journalism (234) students produce and publish the school newspaper online. They also develop the school\u2019s literary magazine, and they can choose to produce a podcast. Yearbook (235) produces the yearbook. Both are year-long English electives requiring a B average and a teacher recommendation. So this work is scheduled as a class, not as an after-school activity, and appears in no club roster.',
      source: 'Curriculum Guide 2026-2027 (PDF)',
    },
  ],
}

// ── Trinity Episcopal ── the only K–8 school in this set. Its Mock Trial
// (2023–2025) and Speech & Debate state titles were published only in blog
// posts the fall-2026 redesign did not migrate, so per the user's live-site-only
// decision (2026-11-14, plan trinitysite) they are off this card; the Wayback
// copies are in source-material/. What the live site states is that both are
// taught as Middle School classes with a named coach. The unverifiable
// profile-only clubs sit in their own 'reported' row.
//
// ⚠️ NO STUDENT NAMES. K–8 minors, per the project rule (user, 2026-09-16). The
// school's own posts name individual competitors; the coach is named here and
// the students are counted, not named.
//
// ⚠️ NJHS and Student Council are ABSENT ON PURPOSE — zero hits sitewide and in
// both profile PDFs, despite a web search returning confident prose about both.
// See the header of clubsPrograms/trinity-episcopal.ts. Do not add them.
const TRINITY_EPISCOPAL: ClubClusters = {
  verdict: 'Mock Trial and Speech & Debate are taught as Middle School classes with their own coach, and students elect an Honor Council each fall.',
  verdictHint: 'Open any row for the full research note and its source.',
  rows: [
    {
      name: 'Mock Trial',
      oneLiner: 'A 7th–8th grade elective with its own coach',
      evidence: 'reported',
      evidenceLabel: 'School-published',
      note: 'Mock Trial is part of the Middle School schedule. 7th and 8th graders can choose "Mock Trial and Speech & Debate" as an elective. It runs "on alternating days for the entire academic year." Jennifer Bader is the Public Speaking Teacher and the Mock Trial and Speech and Debate Coach. No current competition result is published.',
      source: 'tescharlotte.org — Middle School page (Middle School Electives); staff directory',
    },
    {
      name: 'Speech & Debate',
      oneLiner: 'A 7th-grade trimester course, and part of the 7th–8th elective',
      evidence: 'reported',
      evidenceLabel: 'School-published',
      note: 'The 7th-grade course teaches "effective communication, critical thinking, and persuasive argumentation," and it "meets every other day for one trimester." Students can continue in the Mock Trial and Speech & Debate elective in 7th and 8th grade. Jennifer Bader coaches both.',
      source: 'tescharlotte.org — Middle School page (7th Grade Speech and Debate; Middle School Electives); 2026-27 School Profile (PDF)',
    },
    {
      name: 'Honor Council',
      oneLiner: 'Elected by Middle School students each fall; Honor Code written by students, adopted 2003',
      evidence: 'reported',
      evidenceLabel: 'School-published',
      note: '"Each fall, Middle School students elect their peers to serve on the Honor Council." It holds classmates "to the expectations set out in the Middle School Pledge." The Honor Code was written by a group of Middle School students and adopted in 2003. The Honor Council is the school’s only confirmed honor or leadership body. There is no National Junior Honor Society and no Student Council anywhere on the site or in the School Profile, despite third-party pages claiming both.',
      source: 'tescharlotte.org — The Honor Code (about-us/the-honor-code)',
    },
    {
      name: 'Profile-listed academic clubs →',
      oneLiner: 'Odyssey of the Mind, Creative Writing, Climate Justice, Monday Math Mania, Radagast Rabies',
      evidence: 'reported',
      evidenceLabel: 'Single-source',
      // Zero-hit search framing removed 2026-09-16 (apparatus); the substantive
      // points — no competitive claim, and the two dropped clubs — remain.
      note: 'Odyssey of the Mind is a national creative problem-solving competition at other schools. But no Trinity participation or result is published, so this row claims no competitive result.',
      source: 'tescharlotte.org — 2026-27 School Profile (PDF)',
    },
  ],
}

// Charlotte Prep has NO entry here, deliberately (user, 2026-10-19): its
// science-fair and Model UN record already fills the Competitions & Student
// Leadership card, so an Academic & Competitive Clubs card repeated it. Its
// research file is named so it folds into the Club Catalog instead.

const CLUSTERS: Record<string, ClubClusters> = {
  'providence-day': PROVIDENCE_DAY,
  'charlotte-latin': CHARLOTTE_LATIN,
  cannon: CANNON,
  'charlotte-christian': CHARLOTTE_CHRISTIAN,
  'charlotte-catholic': CHARLOTTE_CATHOLIC,
  'charlotte-country-day': CHARLOTTE_COUNTRY_DAY,
  'covenant-day': COVENANT_DAY,
  'davidson-day': DAVIDSON_DAY,
  'carmel-christian': CARMEL_CHRISTIAN,
  'gaston-day': GASTON_DAY,
  'trinity-episcopal': TRINITY_EPISCOPAL,
}

/**
 * The layered club read for a school, or undefined to fall back to prose.
 *
 * This layer's prose is extracted under the `clusters.` prefix of the
 * student-clubs overlay — the same file `loadClubsOverlay()` fetches — because
 * it renders as one of that topic's five cards. With no overlay for `lang` the
 * English object is returned by reference (see src/lib/localizeData.ts).
 */
export function clubClusters(schoolSlug: string, lang = 'en'): ClubClusters | undefined {
  const en = CLUSTERS[schoolSlug]
  if (!en || lang === 'en') return en
  // Keys are `<school>:clusters.<field>`, so resolve the entry nested under its
  // prefix and unwrap — that makes walk() build exactly those paths.
  const idx = overlayIndex('student-clubs', lang)
  if (!idx) return en
  return localized({ clusters: en }, idx, schoolSlug).clusters
}
