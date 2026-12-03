// Providence Day School — The Arts.
//
// Transcribed from source-material/the-arts/providence-day/
// "Providence Day - The Arts - Arts Redesign Deep Research.md", which carries a
// source URL and a VERIFIED / SCHOOL-CLAIM / NOT FOUND marker on every fact.
//
// Two honesty decisions worth flagging, both driven by that research:
//
//  1. The school's awards page claims "26 BLUMEY Awards." Cross-checked against
//     Blumenthal's own published winner lists, exactly ONE outright win is
//     independently verifiable ([name withheld], Best Supporting Actor, Xanadu, 2022).
//     The rest are nominations and finalist placements. So the ledger below
//     distinguishes wins from finalists row by row, and the honest-context note
//     states the discrepancy rather than repeating "26 awards" unqualified.
//
//  2. NCTC is where this program actually wins — Superior ratings, two regional
//     site wins, Excellence in Directing twice, and state-level design honors
//     for Radium Girls. The design mock underweighted it relative to the
//     Blumeys; the research inverted that, so the card carries both.

import type { ArtsProgram } from '../artsProgram.ts'

const PD_ARTS = 'https://www.providenceday.org/arts'
const PD_US = 'https://www.providenceday.org/arts/upper-school-arts'
const PD_MS = 'https://www.providenceday.org/arts/middle-school-arts'
const PD_LS = 'https://www.providenceday.org/arts/lower-school-arts'
const PD_AWARDS = 'https://www.providenceday.org/performances-and-awards'
// Removed in the school's 2026 site rebuild; the last capture is the citation.
const PD_FOTA =
  'https://web.archive.org/web/20260721163632/https://www.providenceday.org/the-pd-difference/get-involved/friends-of-the-arts'

export const providenceDay: ArtsProgram = {
  ladder: {
    headline:
      'One continuous arts course of study from TK to grade 12, ending in three AP arts disciplines.',
    subhead:
      'Six named disciplines school-wide — band, chorus, orchestra, theatre, production and design, and visual arts — anchored by the McMahon Fine Arts Center and a parent Friends of the Arts group.',
    stats: [
      { value: 'TK–12', label: 'continuous arts program' },
      { value: '3 AP', label: 'AP Art and Design · AP Art History · AP Music Theory' },
      { value: '6', label: 'ensembles: 3 curricular + 3 auditioned' },
      { value: '37k sq ft', label: 'McMahon complex · 500-seat theater' },
    ],
    divisions: [
      {
        name: 'Lower School',
        grades: 'TK–5',
        items: [
          'Active-listening music curriculum — singing, moving, playing; classical, popular and global repertoire',
          'Sequential music reading; percussion work; 4th graders learn the recorder',
          'Separate Lower School Music, Theatre and Visual Arts strands',
          'Arts field trips on a rotating basis — a musical, a symphony concert or a ballet',
          'A Lower School musical each year (2026-27: "Jungle Book", Oct 2–3, 2026)',
        ],
      },
      {
        name: 'Middle School',
        grades: '6–8',
        items: [
          'Band · chorus · orchestra · theatre · technical theatre — tech starts this early',
          'A Middle School musical (2026-27: "Footloose: Youth Edition", Feb 5–6, 2027)',
          'Ensembles perform on and off campus at local and state competitions',
          'Visual arts built to feed progressively into the Upper School studio',
          'First honors doors open — NCAIS honors ensembles are optional from MS',
        ],
      },
      {
        name: 'Upper School',
        grades: '9–12',
        items: [
          'Full ensemble slate plus a wide range of theater and technical theater classes',
          'AP Art and Design · AP Art History · AP Music Theory',
          'Studio work spans darkroom film photography and unconventional materials',
          'National Art Honor Society and Tri-M Music Honor Society chapters',
        ],
      },
    ],
    enrichmentTitle: 'The enrichment layer — beyond the classroom',
    enrichment: [
      {
        label: 'Spotlight on the Arts',
        text: 'A monthly showcase during Upper School lunch (1:30–2 p.m.) in the McMahon Fine Arts Foyer. It gives students low-pressure stage time every month. Past editions ranged from Jazz Ensemble and A Cappella sets to demos the audience could join, such as stick-and-ink drawing and printing on fabric.',
      },
      {
        label: 'Visiting artists',
        text: 'Master classes and visiting artists add to class work in both Middle and Upper School. The school claims over 40 masterclass opportunities in the performing arts (school-reported, no time window given).',
      },
      {
        // VERIFY (dev note, 2026-12-03): the Friends of the Arts page was removed in
        // the school's 2026 site rebuild with no replacement; cited from its Jul 2026
        // Wayback capture.
        label: 'Friends of the Arts',
        text: 'The Parents’ Association volunteer group that supports both departments. It provides: ushers · a theatre behind-the-scenes crew running concessions and tickets · production photography and T-shirts · the crew that hangs student and faculty artwork across campus. It is open to parents, faculty, alumni and grandparents, with no membership fee.',
      },
      {
        label: 'Professional affiliations',
        text: 'NAfME and NCMEA (music education), ACDA (choral), and the NC Theatre Conference (theatre) — the bodies whose honors circuits the pipeline in card 1c actually feeds.',
      },
    ],
    sources: [
      { label: 'providenceday.org — Arts overview', url: PD_ARTS },
      { label: 'Lower School Arts', url: PD_LS },
      { label: 'Middle School Arts', url: PD_MS },
      { label: 'Upper School Arts', url: PD_US },
      { label: 'Friends of the Arts (Wayback, Jul 2026 — page removed in the 2026 rebuild)', url: PD_FOTA },
    ],
  },

  theatre: {
    headline:
      'A play and a musical every year in a 500-seat home theatre — with one verified Blumey win and a genuinely strong NCTC one-act record.',
    subhead:
      'The Blumeys are Blumenthal Performing Arts’ regional high-school musical-theater awards, judged at home-venue performances; 59 schools submitted in 2026. NCTC is the NC Theatre Conference one-act festival circuit.',
    seasonTitle: 'The season rhythm — every year, on the McMahon stage',
    season: [
      {
        season: 'Fall',
        kind: 'Play / One-Act',
        detail:
          '2026-27: The Women of Lockerbie, the fall one-act (Oct 23–25, 2026). Last season the fall show doubled as the NCTC one-act entry. Recent: The Crucible (2025), Psycho Beach Party (2024), Radium Girls (2023).',
      },
      {
        season: 'Spring',
        kind: 'Musical',
        detail:
          // VERIFY (dev note, 2026-12-03): the Upper School Arts page prints the title
          // "Mama Mia" and an audition window of "November 30 - November 2, 2026" (a
          // typo); the card uses the show's real title and does not copy the window.
          '2026-27: Mamma Mia! (Apr 15–17, 2027), auditions the prior fall. Recent: Sweet Charity (2026), Peter Pan (2025), Freaky Friday (2024), Once Upon a Mattress (2023), Xanadu (2022).',
      },
    ],
    whoRunsIt:
      'Brooke Fulton directs Upper School theatre, with a dedicated technical director, Jordan Ellis. With a technical director on staff, stagecraft, set building and production tech form a real second track for students who want the theater without the spotlight. Technical theatre is offered from Middle School onward. The awards page gives "Set Builds" its own media section alongside "Productions." Sierra Key directs Middle School theatre.',
    venueNote:
      'All performances are free and staged in the McMahon Fine Arts Center theatre. The 2026–27 Course of Study lists Technical Theatre and Theatrical Production and Design in the Upper School, and Middle School Stagecraft.',
    ledgerTitle: 'The Blumey ledger — a decade of external judging',
    ledger: [
      {
        year: '2026',
        show: 'Sweet Charity',
        result:
          'No wins. Five finalist placements: Best Actress · Best Actor · Best Supporting Actress · Best Supporting Actor · Best Featured Performer. Two top-six nominations: Best Supporting Actress and Best Student Set Designer.',
      },
      {
        year: '2025',
        show: 'Peter Pan',
        result:
          'No wins. Five finalist placements: Best Actor · Best Actress (as Peter Pan) · Best Supporting Actor (as John) · Best Supporting Actress · Best Featured Performer. The production had no placement in the six production-level categories (awards for the show as a whole).',
      },
      {
        year: '2024',
        show: 'Freaky Friday',
        result:
          'Six placements per the school, incl. Best Student Set Designer — not cross-checked against a Blumenthal list; win status not found.',
      },
      {
        year: '2023',
        show: 'Once Upon a Mattress',
        result:
          'Six placements per the school (Best Actor, Actress, Supporting ×2, Featured Performer, Student Set Designer) — win status not found.',
      },
      {
        year: '2022',
        show: 'Xanadu',
        result:
          'Best Supporting Actor — a student playing Danny, independently confirmed. The production was also nominated for Best Overall Direction and Best Musical (Tier 2). Both went to other schools: Tier-2 Best Musical to Central Academy, and Direction to Charlotte Country Day.',
        win: true,
      },
      {
        year: '2021',
        show: 'Title not published',
        result:
          'Best Actress finalist — the school lists the finalist but not the show.',
      },
      {
        year: '2018',
        show: 'Pippin',
        result:
          'Five nominations — Best Choreography Execution, Best Ensemble/Chorus, Best Supporting Actress; two performers both invited to audition for the top six in the lead categories.',
      },
      {
        year: '2017',
        show: 'Side Show',
        result:
          'Five-plus placements incl. Best Overall Direction, Best Set Construction, Best Ensemble/Chorus; a top-six Best Actor finalist. Director: Caroline Bower.',
      },
      {
        year: '2016',
        show: 'Anything Goes',
        result:
          'The largest haul on the ledger — eight placements including a Best Musical nod, plus Set Construction, Choreography, Ensemble/Chorus and Overall Direction.',
      },
      {
        year: '2015',
        show: 'Into the Woods',
        result:
          'Five placements — set construction, costume creation, choreography, Best Supporting Actress, plus a top-20 acting finalist.',
      },
    ],
    honestContext:
      'The school’s awards page claims "26 BLUMEY Awards," but that figure counts nominations and finalist placements together with wins. Cross-checked against Blumenthal’s published winner lists, exactly one outright win is verifiable: Best Supporting Actor, 2022. PD competes consistently, but it is not a Blumey powerhouse. In 2025 and 2026 it placed five finalists each year, won none, and appeared in no production-level category. Northwest School of the Arts took three wins in 2026 alone. PD’s best years were 2016–2022. Where the program does win is NCTC: Superior ratings in 2014, 2019 and 2022 · Overall Regional Site Winner (Adjudicators’ Choice) for The Yellow Boat · Regional Site Winner (Audience Choice) for Radium Girls, which advanced to the State Festival and took state-level Lighting and Set Design honors · Excellence in Directing in both 2023 and 2024.',
    sources: [
      { label: 'providenceday.org — Past Performances & Awards', url: PD_AWARDS },
      { label: 'Upper School Arts', url: PD_US },
      { label: 'Blumenthal Arts — 2026 nominees & finalists', url: 'https://www.blumenthalarts.org/news/detail/blumenthal-arts-announces-nominees-finalists-for-2026-blumey-awards' },
      { label: 'Blumenthal Arts — 2026 final nominees', url: 'https://www.blumenthalarts.org/news/detail/2026blumeyawardsnominees' },
      {
        label: 'Blumenthal Arts — 2026 Blumey winners',
        url: 'https://www.blumenthalarts.org/news/detail/blumenthal-arts-announces-2026-blumey-award-winners',
      },
      {
        label: 'Blumenthal Arts — 2025 all nominees & finalists (PDF)',
        url: 'https://www.blumenthalarts.org/assets/doc/2025-Blumey-All-Nominees-and-Finalists-9b848e893a.pdf',
      },
      {
        label: 'Charlotte Post — 2022 Blumey winners',
        url: 'https://www.thecharlottepost.com/news/2022/06/01/arts-and-entertainment/regional-high-school-musicals-take-bow-at-the-ninth-annual-blumey-awards/',
      },
    ],
  },

  music: {
    headline:
      'Three curricular ensembles plus auditioned groups, feeding an honors circuit that sits on the published arts calendar as recurring fixtures.',
    subhead:
      'The hardest recent result: five students selected for the 2026 ACDA Southern Region Honor Choir, chosen from over 1,500 applicants across 11 southeastern states.',
    tracks: [
      {
        label: 'Curricular — join by enrolling',
        ensembles: ['Band', 'Orchestra', 'Chorus'],
      },
      {
        label: 'Auditioned — earn a seat',
        // Jazz Ensemble is auditioned: the 2026–27 US Course of Study lists it
        // with "Prerequisite: Audition is required" (plan consistency3, PD-S1).
        ensembles: ['Jazz Ensemble', 'A Cappella', 'The ChargHers'],
      },
      {
        label: 'Classroom — theory track',
        ensembles: ['AP Music Theory'],
      },
    ],
    boardNote:
      'Chaired by Michael Hough (Performing Arts chair, Director of Bands), with Adrian Gordon (orchestras), Stephanie Smeltzer (choirs), Lesli Clowes (assistant band) and Kyra Totillo (assistant orchestra). Lower School music is taught by Arienne Hood and Ron Pringle. Institutional member of NAfME, NCMEA and ACDA.',
    ladderTitle: 'The honors ladder — how far it goes',
    ladder: [
      {
        label: 'Join an ensemble',
        text: 'concert cycles each semester — choral, orchestra, band/jazz, plus 5th-grade and Middle School cycles and community dates such as the Jazz Ensemble at the Founders Dinner.',
      },
      {
        label: 'Audition up',
        text: 'Jazz Ensemble requires an audition. A Cappella and the ChargHers hold their own auditions (ChargHers auditions are a discrete calendar fixture). Ensembles perform at adjudicated festivals — the school reports 50+ superior ratings, cumulative and undated.',
      },
      {
        label: 'Get selected beyond campus',
        text: 'the circuit sits on the calendar as fixed dates: HS Honors Chorus auditions · NCAIS Honors Band at UNC Charlotte · NCAIS Honors Chorus at Gardner-Webb · NC-ASTA All-State Orchestra Clinic · Mars Hill Choral Clinic · NC Honors Chorus Weekend · All-District Band auditions. Verified result: five students made the 2026 ACDA Southern Region Honor Choir, prepared by Stephanie Smeltzer. One of them was in her first year in chorus.',
      },
      {
        label: 'Be honored for it',
        text: 'Tri-M Music Honor Society chapter, with an annual induction ceremony in the McMahon Theatre. A National Art Honor Society chapter covers the visual side.',
      },
    ],
    ladderNote:
      'The school’s "over 100 students selected for honors ensembles" and "50+ superior ratings" figures carry no time window and are almost certainly cumulative over many years — do not read either as annual. Per-year audition and selection counts are not published.',
    sources: [
      { label: 'providenceday.org — Upper School Arts', url: PD_US },
      { label: 'Middle School Arts', url: PD_MS },
      { label: 'Arts overview (honors counts)', url: PD_ARTS },
      {
        label: 'PD news — five students earn ACDA Southern Region Honor Choir spots',
        url: 'https://www.providenceday.org/pd-communications/news-media/post/~board/news-media/post/providence-day-students-earn-spot-in-one-of-choral-musics-most-prestigious-honors',
      },
    ],
  },

  visual: {
    headline:
      'A working film darkroom alongside digital and unconventional-materials studio work, building to AP Art and Design and AP Art History.',
    subhead:
      'The department calls itself process-oriented, challenging students to be "original, resourceful, and innovative."',
    mediaTitle: 'Studio media',
    media: [
      { name: 'Drawing & painting', detail: 'traditional studio foundation' },
      { name: 'Film photography', detail: 'developed and printed in a working wet darkroom' },
      { name: 'Sculpture', detail: 'corroborated by a Scholastic Gold Key in sculpture' },
      { name: 'Unconventional materials', detail: 'experimental studio work' },
      { name: 'Print & textile', detail: 'stick-and-ink drawing, printing on fabric' },
      { name: 'Ceramics', detail: 'taught within 3D Design; no kiln is mentioned' },
    ],
    path: [
      { name: 'MS foundations' },
      { name: 'US studio courses' },
      { name: 'AP Art and Design', terminal: true },
    ],
    pathNote:
      'AP Art History runs parallel, no portfolio required. The 2026–27 Course of Study sets the path: Foundations of Art and Design, then two of Drawing, Painting, Photography, 3D Design or Digital Media, then AP Art and Design',
    exhibits: [
      {
        when: 'Monthly',
        name: 'Spotlight demos',
        detail: 'participatory technique demos in the McMahon foyer, not passive hangs',
      },
      {
        when: 'Spring',
        name: 'Best-of-Year exhibit',
        // VERIFY (dev note, 2026-12-03): the rebuilt Upper School Arts page now says
        // "Coming Soon" for this show; "month-long run" is from the old page.
        detail: 'the department’s flagship annual show, a month-long run',
      },
      {
        when: 'Spring',
        name: 'Student / Faculty exhibit',
        detail: 'students hang beside their teachers',
      },
      {
        when: 'Rotating',
        name: 'Campus displays',
        detail: 'the redefined McMahon foyer plus displays hung across campus',
      },
    ],
    footnote:
      'Lindsay Woog chairs the department. Upper School faculty include Felipe Maldonado, Herman Nicholson and Sydney Sheaffer. Charly Gray and Sierra Key teach in Middle School, and Gabe Devereux in Lower School. Outside recognition is thinner here than in theatre or music, and leans toward writing. In the 2025 Scholastic Art & Writing Awards (Mid-Carolina region), the school took two art Gold Keys out of roughly fifteen awards overall: one for sculpture and one for photography. The Gold Key art pieces were exhibited at the Mint Museum Uptown. No national-level Scholastic medals were found. A separately named AP Art Show was not found; the Best-of-Year exhibit appears to be the capstone (the top show of the year).',
    sources: [
      { label: 'providenceday.org — Upper School Arts', url: PD_US },
      { label: 'Middle School Arts', url: PD_MS },
      {
        label: 'PD news — 2025 Scholastic Awards',
        url: 'https://www.providenceday.org/pd-communications/news-media/post/~board/news-media/post/artists-and-writers-shine-in-2025-scholastic-awards',
      },
    ],
  },

  verdict: {
    headline:
      'A genuinely competitive arts program beside the academics: AP depth in all three disciplines, a strong NCTC record, and a calendared honors pipeline.',
    subhead:
      'The open questions are about a kiln for ceramics and about converting Blumey finalists into wins — exactly what a campus visit answers.',
    holdsUp: [
      {
        label: 'Three AP arts courses',
        text: 'AP Art and Design, AP Art History and AP Music Theory — unusual breadth for one school, and a real asset for a college-bound arts student.',
      },
      {
        label: 'The NCTC record is strong and recent',
        text: 'between 2019 and 2024: Superior ratings · an Overall Regional Site Winner (Adjudicators’ Choice) · a Regional Audience Choice win · Excellence in Directing twice · a State Festival run with Radium Girls that took state-level Lighting and Set Design honors.',
      },
      {
        label: 'The honors pipeline is infrastructure, not aspiration',
        text: 'NCAIS Honors Band and Chorus, NC-ASTA All-State, Mars Hill, All-District and a Tri-M induction all sit as fixed dates on the published calendar. Results back up the pipeline: five students made the 2026 ACDA Southern Region Honor Choir, from a 1,500-applicant field.',
      },
      {
        label: 'Design and tech are first-class',
        text: 'technical theatre starts in Middle School, and "Set Builds" gets its own showcase section. Students win named NCTC awards in lighting, set design, stage management and carpentry. One student earned Blumey Best Student Set Designer placements in both 2024 and 2026.',
      },
      {
        label: 'A working wet darkroom',
        text: 'increasingly rare at the K–12 level, and corroborated by a student Scholastic Gold Key in photography.',
      },
    ],
    ask: [
      '3D Design includes ceramics — is there a kiln on campus for that work?',
      'Of the "26 Blumey Awards" on your awards page, how many were outright wins versus nominations or finalist placements?',
      'In 2025 and 2026 you had five Blumey finalists each year and no wins, and no production-level nominations. What is the plan to convert — do you staff a choreographer and a pit orchestra for the spring musical?',
      'How many students made honors ensembles last year, out of how many who auditioned? The "100+ musicians" and "50+ superior ratings" figures carry no time window.',
      'Can a student do a sport and the spring musical? The fall one-act, NCTC festivals, December auditions and April performances make for a dense calendar at a strong athletics school.',
      'Can a student who does not make ChargHers stay in the non-auditioned Chorus for all four years?',
      'Who directs the spring musical now? Caroline Bower led the 2015–2017 run of Blumey placements and is no longer on the roster.',
    ],
    sources: [
      { label: 'providenceday.org — Arts pages', url: PD_ARTS },
      { label: 'Past Performances & Awards', url: PD_AWARDS },
      {
        label: 'Verdict synthesized by the researcher from the sources cited on cards 1a–1d',
      },
    ],
  },
}
