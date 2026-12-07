// Charlotte Christian School — The Arts.
//
// Transcribed from source-material/the-arts/charlotte-christian/
// "Charlotte Christian - The Arts - Arts Redesign Deep Research.md", which
// carries a source URL and a VERIFIED / SCHOOL-CLAIM / NOT FOUND marker on
// every fact.
//
// The single most important wording decision in this file: the 2024 Tarzan
// results are FINALISTS, not nominations. The 2024 Blumeys ran two tiers — each
// production names one finalist per performance category, and a top-6 nominee
// cut is announced from that pool. Charlotte Christian took a finalist slot in
// all five acting categories but appears nowhere in the 2024 top-6 nominee
// list. Do not read five finalists as a whole-cast feat or a sweep (plan
// consistency4, CC-T4). The school's own news post records three 2015
// nominations, for Shrek the Musical, so never write "no nomination since 2013". That is why the school's announcement page showed no
// nominations while search snippets surfaced individual students: both readings
// were half-right. The ledger says "finalist" throughout and must never be
// restated as "nominations."
//
// Two other research outcomes shaped this file:
//
//  - The 2013 Oklahoma! result is STRONGER than the baseline claim: not one
//    award but a four-award sweep (Best Musical, Best Ensemble/Chorus, Best
//    Choreography Execution, Best Lighting Execution) from a 17-school field.
//  - The venue is better than the school markets. The general contractor
//    documents a black box theater, a scene shop and dressing rooms that appear
//    nowhere on the school's own pages — which materially softens the "the
//    theatre is really a chapel" concern and underpins the tech electives.
//    Facility photos belong to the architect and contractor rather than the
//    school, so none is republished here.
//
// Claims deliberately ABSENT because they could not be verified: "Excellent and
// Superior festival ratings" (absent from the music page entirely), a running
// AP Music Theory course (it appears only on the 2026-27 US Course Curriculum
// Guide's AP roster, with no course description — see
// source-material/course-offerings/charlotte-christian/; corrected in plan
// artsfacts, 2026-11-10, after the Arts card had said there was none), and any named student or
// year for Scholastic Art & Writing, Festival in the Park, Patriotic Art, or NC
// honors-ensemble placements.

import type { ArtsProgram } from '../artsProgram.ts'

const CC_ARTS = 'https://www.charlottechristian.com/fine-arts'
const CC_MUSIC = 'https://www.charlottechristian.com/fine-arts/music'
const CC_THEATRE = 'https://www.charlottechristian.com/fine-arts/theatre'
const CC_VISUAL = 'https://www.charlottechristian.com/fine-arts/visual-art'
const CC_DIGITAL = 'https://www.charlottechristian.com/fine-arts/digital-arts'
const CC_FOTA = 'https://www.charlottechristian.com/fine-arts/friends-of-the-arts'
const CC_US = 'https://www.charlottechristian.com/academics/upper-school'
const CC_BOX = 'https://www.charlottechristian.com/fine-arts/box-office'
// Read in Chrome 2026-12-06 (curl gets 403): lists a Director of Fine Arts, band,
// orchestra and theatre staff (plan consistency7, CC-W1).
const CC_DIRECTORY = 'https://www.charlottechristian.com/about/employee-directory'
const CC_GUIDE =
  'https://resources.finalsite.net/images/v1769627723/charlotte/charlotte/charlotte/charlotte/charlotte/charlotte/zfkrvos5nbatuumajvz4/2026-27USCourseCurriculumGuidedocx.pdf'

export const charlotteChristian: ArtsProgram = {
  ladder: {
    headline:
      'Four fine-arts branches — Digital Arts, Music, Theatre and Visual Art — with a transcript-level arts credential and honor societies for Music, Theatre and Visual Art.',
    subhead:
      'Roughly 43–44 named courses and ensembles across JK–12, staged in a purpose-built 518-seat Center for Worship and Performing Arts that also holds a black box theater and a scene shop.',
    stats: [
      { value: 'JK–12', label: 'four branches · ~43 named offerings' },
      { value: '2 AP', label: 'Studio Art (2-D & 3-D) · Art History' },
      { value: '518', label: 'seats — plus a black box theater' },
      { value: '3', label: 'arts honor societies — Music, Theatre and Visual Art (none for Digital Arts)' },
    ],
    divisions: [
      {
        name: 'Lower School',
        grades: 'JK–4',
        items: [
          'Visual art begins "at the earliest stages" — creativity, technique and media literacy',
          'Mainstage musicals cast from Grade 4 — elementary students appear on the main stage',
        ],
      },
      {
        name: 'Middle School',
        grades: '5–8',
        items: [
          'Instrumental music starts in Grade 5, split by instrument family: brass, woodwind, high/low strings, plus choral',
          'Grade 6 continues brass, woodwinds, choir and strings',
          'Grade 7 and Grade 8 Concert Band; Grade 7 and Grade 8 Orchestra; Grade 7/8 Advanced Choir',
          'Digital Arts and Theatre electives both open at Grade 6',
          'ACT 2 — the audition-only middle school competition drama team',
          'NCTC Middle School Play Festival competition',
        ],
      },
      {
        name: 'Upper School',
        grades: '9–12',
        items: [
          'Six Honors ensembles (Wind Ensemble, Jazz Band, Choir, Orchestra, Chamber Ensemble and uKnight Worship), plus an open-enrollment Choir',
          'Drawing & Painting beginner → intermediate → honors → AP; Art & Design beginner → AP; AP Art History',
          'Nine Digital Arts electives on professional software',
          'Seven theatre electives across grades 6–12, covering skills such as technical directing and stage management; ACT 1 competition team',
          'Graduate "with distinction" in Fine Arts via the Academic Conservatory Program',
        ],
      },
    ],
    enrichmentTitle: 'The enrichment layer — beyond the classroom',
    enrichment: [
      {
        label: 'The venue, in full',
        text: 'The Center for Worship and Performing Arts opened in Fall 2017 as Phase 1 of the master campus plan. It has two stories, roughly 20,500–20,800 sq ft, and seats 518 per the architect. Beyond the main auditorium, the contractor documents a black box theater, a scene shop for set construction and dressing rooms. None of those three appears on the school’s own pages, so confirm them on a tour. Those spaces are what set the center apart from a chapel that also does plays.',
      },
      {
        label: 'Friends of the Arts',
        text: 'A parent, alumni, faculty and business group with seven giving levels, from $50 to $7,500. It pays for real budget items, not refreshments: mainstage lighting and technical effects · band and orchestra instruments · commissioned compositions · guest artist visits · gallery and performance field trips · arts technology · faculty training. It publishes a monthly newsletter, Opening Knights.',
      },
      {
        label: 'Box office & season',
        text: 'A dedicated Fine Arts Box Office sells tickets online, with PDF delivery and a HomeTown Fan app. The 2026-27 season is themed "Called to Courage!" Its musicals are Matilda Jr. (October 22–24), The Little Mermaid (February 25–27) and Frozen KIDS (April 8–10).',
      },
      {
        label: 'Apple Distinguished School',
        text: 'The school keeps an Apple Distinguished School page, and the entry-level Digital Arts software is all Apple (Pages, Keynote, iMovie, GarageBand). The school does not state a link between the Apple designation and the Digital Arts curriculum; that link is only an inference. The years of the designation are not published.',
      },
    ],
    sources: [
      { label: 'charlottechristian.com — Fine Arts', url: CC_ARTS },
      { label: 'Music', url: CC_MUSIC },
      { label: 'Visual Art', url: CC_VISUAL },
      { label: 'Digital Arts', url: CC_DIGITAL },
      { label: 'Upper School (conservatory, honor societies)', url: CC_US },
      { label: 'Friends of the Arts', url: CC_FOTA },
    ],
  },

  theatre: {
    headline:
      'A four-award Blumey sweep in 2013 including Best Musical — and in 2024, a finalist slot in all five acting categories for Tarzan.',
    subhead:
      'Three mainstage musicals a year, cast from Grade 4 up. Plus four competition circuits: NCTC high school and middle school festivals · the CITA Secondary Theatre Festival · the English Speaking Union Regional Shakespeare Competition.',
    seasonTitle: 'The season rhythm — three mainstage musicals, grades 4–12',
    season: [
      {
        season: '2026-27',
        kind: 'Season: "Called to Courage!"',
        detail:
          'Matilda Jr. (October 22–24) · The Little Mermaid (February 25–27) · Frozen KIDS (April 8–10). The 2025-26 season was "Pure Imagination"; the Blumey lists name Cinderella as that year’s musical.',
      },
      {
        season: 'Recent',
        kind: 'Mainstage musicals',
        detail:
          'Past shows, which the school lists without years: High School Musical, Shrek, Footloose, Beauty and the Beast, Joseph and the Amazing Technicolor Dreamcoat, Into the Woods, Tarzan, Freaky Friday.',
      },
    ],
    whoRunsIt:
      'Two audition-only competition teams do the competitive work: ACT 1 (high school) and ACT 2 (middle school). The tech track has more behind it than the school advertises. First, the seven theatre electives for grades 6–12 cover technical directing and stage management. The venue also has a scene shop and dressing rooms, per the contractor. And students place in technical categories at off-campus competitions: a CITA Technical Theatre Costume Design award, plus the 2013 Blumey win for Best Lighting Execution. A caution on staff: a 2016 news post named Angela Tomaselli (ACT 1) and Conrad Bear (ACT 2) as the team directors, and no newer page says who directs them. No faculty are named on any of the four arts branch pages. The school’s employee directory lists a Director of Fine Arts and two Theatre Teachers, but no technical director.',
    venueNote:
      'Productions are staged in the Center for Worship and Performing Arts, which also hosts weekly chapel and assemblies — a dual-purpose room by design. The black box theater gives the program a second space that does not compete with the chapel calendar.',
    ledgerTitle: 'The awards ledger — Blumeys and CITA',
    ledger: [
      {
        year: '2026',
        show: 'Cinderella (Blumey)',
        result:
          'Five finalists: Best Actor (as Prince Topher) · Best Actress (as Charlotte) · Best Supporting Actor (as Sebastian) · Best Supporting Actress (as Madame) · Best Featured Performer (as Coachman). Madame was also a top-six nominee. Field: 59 schools.',
      },
      {
        year: '2024',
        show: 'Tarzan (Blumey)',
        result:
          'FINALIST — not nominee — in all five performance categories: Best Actor (as Tarzan) · Best Actress (as Jane) · Best Supporting Actor (as Kerchak) · Best Supporting Actress (as Terk) · Best Featured Performer (as Jaquar). The school did not reach the top-6 nominee cut in any category. Field: 50 schools.',
      },
      {
        year: '2023',
        show: 'Into the Woods (Blumey)',
        result:
          'Five finalists: Best Actor (as Baker) · Best Actress (as Witch) · Best Supporting Actor (as Cinderella’s Prince) · Best Supporting Actress (as Little Red Riding Hood) · Best Featured Performer (as Ensemble/Wolf).',
      },
      {
        year: '2016',
        show: 'CITA Secondary Festival',
        result:
          'Six placements: 1st Place Ensemble Theatre · 1st Place Solo Jr High Musical Theatre · 3rd Place in the same category · Honorable Mention Duo · Honorable Mention Contrasting Monologues · Technical Theatre Costume Design.',
        win: true,
      },
      {
        year: '2015',
        show: 'Shrek the Musical (Blumey)',
        result:
          'Three nominations, as reported by the school: Best Actress (as Fiona) · Best Actor (as Shrek) · Best Supporting Actor (as Donkey). Field: 39 schools.',
      },
      {
        year: '2013',
        show: 'Oklahoma! (Blumey)',
        result:
          'A four-award sweep: Wells Fargo Best Musical, Best Ensemble/Chorus, Best Choreography Execution and Best Lighting Execution — the lighting award signaling technical capability, not just strong singing. Field: 17 schools.',
        win: true,
      },
    ],
    honestContext:
      'The 2013 Best Musical win is the program’s top arts achievement, and it is confirmed directly by Blumenthal Arts. The school later reported three nominations, for Shrek the Musical in 2015. Into the Woods had five finalists in 2023. The 2024 Tarzan finalist places sit one tier below nomination, in a field that had grown from 17 schools to 50. In 2026 Cinderella had five finalists, and one was a top-six nominee. The CITA record is the school’s most distinctive credential, because the circuit fits the school’s identity. But it rests on a single published year: 2016. The school describes CITA honors as earned "each year," and that wording has one data point behind it. Separately, no specific NCTC award could be found for any year.',
    sources: [
      { label: 'charlottechristian.com — Theatre', url: CC_THEATRE },
      { label: 'charlottechristian.com — Employee Directory (arts staff titles)', url: CC_DIRECTORY },
      { label: 'Box Office (2026-27 season)', url: CC_BOX },
      {
        label: 'Blumenthal Arts — 2013 Blumey winners',
        url: 'https://www.blumenthalarts.org/news/detail/announcing-2013-blumey-award-winners',
      },
      { label: 'Blumenthal Arts — 2023 nominees & finalists (PDF)', url: 'https://www.blumenthalarts.org/assets/doc/2023-Blumey-Nominees-and-Finalists-dc56d4a6fb.pdf' },
      {
        label: 'Blumenthal Arts — 2024 all nominees & finalists (PDF)',
        url: 'https://www.blumenthalarts.org/assets/doc/2024-Blumey-All-Nominees-and-Finalists-c0f5a7ba22.pdf',
      },
      { label: 'Blumenthal Arts — 2026 nominees & finalists', url: 'https://www.blumenthalarts.org/news/detail/blumenthal-arts-announces-nominees-finalists-for-2026-blumey-awards' },
      { label: 'Blumenthal Arts — 2026 final nominees', url: 'https://www.blumenthalarts.org/news/detail/2026blumeyawardsnominees' },
      {
        label: 'CCS news — 2015 Blumey nominations',
        url: 'https://www.charlottechristian.com/cf_news/view.cfm?newsid=854',
      },
      {
        label: 'CCS news — CITA 2016 results',
        url: 'https://www.charlottechristian.com/cf_news/view.cfm?newsid=1030',
      },
    ],
  },

  music: {
    headline:
      'Instrumental music from Grade 5 by instrument family, climbing to six Honors ensembles — and a Carnegie Hall Honors Performance Series placement.',
    subhead:
      'uKnight Worship makes the faith integration structural rather than decorative: a credit-bearing Upper School worship ensemble.',
    tracks: [
      {
        label: 'Middle School — curricular, by instrument family (grades 5–6)',
        ensembles: [
          'Grade 5 Brass',
          'Grade 5 Woodwind',
          'Grade 5 High/Low Strings',
          'Grade 5 Music (choral)',
          'Grade 6 Brass',
          'Grade 6 Woodwinds',
          'Grade 6 Choir',
          'Grade 6 High/Low Strings',
        ],
      },
      {
        label: 'Middle School — curricular, by grade (7–8)',
        ensembles: [
          'Grade 7 Concert Band',
          'Grade 8 Concert Band',
          'Grade 7/8 Advanced Choir',
          'Grade 7 Orchestra',
          'Grade 8 Orchestra',
        ],
      },
      {
        label: 'Upper School — the six Honors ensembles (9–12)',
        ensembles: [
          'Honors Wind Ensemble',
          'Honors Jazz Band',
          'Honors Choir',
          'Honors Orchestra',
          'Honors Chamber Ensemble',
          'uKnight Worship',
        ],
      },
    ],
    boardNote:
      'No music faculty are named on the music branch page. The school’s employee directory lists a Middle and Upper School Band Director, an Orchestra Director, a Lower School Music Teacher and a Digital Music Teacher. The 2026–27 curriculum guide gives the entry rules. Honors Jazz Band, Honors Choir and uKnight Worship require an audition. Wind Ensemble and Orchestra need "departmental approval/instrument proficiency," and Chamber Ensemble needs departmental approval. A separate Choir, without the Honors label, is open to grades 9–12. Note one real gap: the music pages name no music theory course. AP Music Theory appears only on the Upper School curriculum guide’s AP roster, with no course description, so whether it runs is not published.',
    ladderTitle: 'The honors ladder — how far it goes',
    ladder: [
      {
        label: 'Join an ensemble',
        text: 'placement by grade and instrument family from Grade 5 — every Grade 7 band student is in Grade 7 Concert Band. These are graded classes, not clubs.',
      },
      {
        label: 'Move into the Honors tier',
        text: 'six Upper School ensembles carry an Honors designation, and three of them require an audition. The other three list departmental approval, and two of those also list instrument proficiency.',
      },
      {
        label: 'Get selected beyond campus',
        text: 'students take part in: NCAIS Honor Band and Honor Chorus · state-level honors ensembles · the Winthrop and UNC Charlotte Invitationals · the Carowinds Festival · the Carnegie Hall Honors Performance Series. The Carnegie Hall series is a truly selective national placement, and the standout line on the music page.',
      },
      {
        label: 'Be honored for it',
        text: 'Tri-M Music Honor Society for music. Theatre has the International Thespian Society, and visual art has the National Art Honor Society. That makes three societies, one for each.',
      },
    ],
    ladderNote:
      'No named student or year could be found for any honors-ensemble placement, so no count is given.',
    sources: [
      { label: 'charlottechristian.com — Music', url: CC_MUSIC },
      { label: 'charlottechristian.com — Employee Directory (arts staff titles)', url: CC_DIRECTORY },
      { label: 'Fine Arts', url: CC_ARTS },
      { label: 'Upper School (honor societies)', url: CC_US },
      { label: 'Upper School Curriculum Guide 2026–27 (entry rules, PDF)', url: CC_GUIDE },
    ],
  },

  visual: {
    headline:
      'Two AP ceilings in Visual Art plus a separate nine-elective Digital Arts branch running professional software — Logic Pro X, Ableton, Premiere Pro, Photoshop.',
    subhead:
      'Student work lives year-round in the Huge Gallery’s "Blue Ribbon Collection," curated across all three divisions.',
    mediaTitle: 'Studio media & the digital stack',
    media: [
      { name: '2-D: drawing & painting', detail: 'the deeper ladder — four levels to AP' },
      { name: '3-D: Art & Design', detail: 'beginner straight to AP; clay, plaster, wire, metal, wood and textiles, per the curriculum guide' },
      { name: 'Digital photography', detail: 'a named course; Photoshop and Lightroom' },
      { name: 'Film & video', detail: 'the deepest sub-track — production I/II, history, broadcasting' },
      { name: 'Audio production', detail: 'Logic Pro X and Ableton — industry-standard tools' },
      { name: 'Graphic design & illustration', detail: 'taught as content via Canva and Procreate, not as named courses' },
    ],
    path: [
      { name: 'Drawing & Painting' },
      { name: 'Intermediate' },
      { name: 'Honors' },
      { name: 'AP Studio Art', terminal: true },
    ],
    pathNote:
      'Art & Design runs beginner → AP for the 3-D portfolio, and AP Art History runs parallel. Digital Arts has nine electives but NO AP capstone — a portfolio-bound student has to route through Visual Art',
    exhibits: [
      {
        when: 'Spring',
        name: 'KnightVision Art Show',
        detail: 'the all-school show, spanning both Visual Art and Digital Arts',
      },
      {
        when: 'Year-round',
        name: 'The Huge Gallery',
        detail: 'a named gallery holding the curated "Blue Ribbon Collection" from all three divisions',
      },
      {
        when: 'Regional',
        name: 'Festival in the Park',
        detail: 'plus the Patriotic Art Competition — participation confirmed',
      },
      {
        when: 'National',
        name: 'Scholastic Art & Writing',
        detail: '54 awards over the last five years, per the 2026–27 profile (art and writing together; not broken out)',
      },
    ],
    footnote:
      'No visual art or digital arts faculty are named on either branch page. A dedicated Digital Media Studio is named but not described: no size, equipment or station count. And no separate broadcast studio, green screen or recording booth is documented, despite a Broadcasting course. The school calls the program "award-winning" and confirms it takes part in Scholastic Art & Writing, Festival in the Park and the Patriotic Art Competition. The 2026–27 profile counts 54 Scholastic Art and Writing awards over the last five years. It does not break out visual art or list awards by year. The page speaks in general terms of "a variety of media," and the curriculum guide names them by course. Studio facilities such as a kiln, wheel or darkroom are not published.',
    sources: [
      { label: 'charlottechristian.com — Visual Art', url: CC_VISUAL },
      { label: 'Digital Arts', url: CC_DIGITAL },
      { label: 'Fine Arts', url: CC_ARTS },
      { label: 'Upper School Curriculum Guide 2026–27 (studio media, PDF)', url: CC_GUIDE },
      { label: '2026–27 Upper School Profile (Scholastic awards, PDF)', url: 'https://resources.finalsite.net/images/v1725038322/charlotte/b12msqpqbmeqjqgszan1/2024_USprofile_admiss.pdf' },
    ],
  },

  verdict: {
    headline:
      'A Best Musical Blumey, a purpose-built two-venue arts facility, a transcript-level arts distinction — and arts pages that name none of the faculty.',
    subhead:
      'The faith integration is structural rather than decorative, which is both the program’s distinctive asset and the thing a comparing parent should probe.',
    holdsUp: [
      {
        label: 'A top-prize win, plus recent finalists',
        text: 'the 2013 Oklahoma! Best Musical win came as a four-award sweep including Best Lighting Execution, from a 17-school field. In 2023, Into the Woods had five finalists. In 2024, Tarzan earned finalist slots in all five acting categories, in a field grown to 50. In 2026, Cinderella had five finalists and one top-six nominee.',
      },
      {
        label: 'Two performance spaces and a scene shop',
        text: 'a 518-seat center opened in 2017, plus — per the contractor — a black box theater, a scene shop for set construction and dressing rooms. Better infrastructure than the school itself markets.',
      },
      {
        label: 'A transcript-level arts credential',
        text: 'students can graduate "with distinction" in Fine Arts through the Academic Conservatory Program. Three honor societies back it up: Thespian, National Art, and Tri-M. Few peer schools mark arts achievement on the transcript this way.',
      },
      {
        label: 'Digital Arts is genuinely resourced',
        text: 'nine electives on Logic Pro X, Ableton, Premiere Pro, Photoshop and Lightroom — industry tools rather than classroom apps — in a dedicated Digital Media Studio.',
      },
      {
        label: 'Wide on-ramps and year-round visibility',
        text: 'mainstage musicals cast from Grade 4, instrumental music starts in Grade 5 by instrument family, and the Huge Gallery curates a standing cross-divisional collection.',
      },
      {
        label: 'A funded parent arts organization',
        text: 'Friends of the Arts runs seven giving tiers to $7,500 and funds commissioned compositions, guest artists, instrument inventory and faculty development.',
      },
    ],
    ask: [
      'Who directs theatre and who is your technical director, and how long have they been here? The four arts pages name no faculty. The employee directory lists two Theatre Teachers but no technical director, so ask this first.',
      'Tarzan had five finalists and no top-six nominee in 2024. Cinderella had five finalists and one top-six nominee in 2026. What is the gap you are working on before another win?',
      'Can you show me CITA results for the last three years, by category? The 2016 ledger is strong; nothing after it is public.',
      'Show me the black box and the scene shop. How often is the black box used, and who builds the sets — students or contractors?',
      'The main auditorium is chapel, assembly and theatre. Walk me through a production week: how much stage time does the cast get, and where do they rehearse when chapel owns the room?',
      'Digital Arts has nine electives and professional software but no AP. If my child wants a film or design portfolio, does the path have to route through AP Studio Art in Visual Art?',
      'How many of the 54 Scholastic Art & Writing awards were Gold or Silver Keys in visual art?',
      'Of the 40-plus electives, how many can one Upper School student realistically take across four years alongside AP academics? The figure is a JK–12 count that includes Grade 5 brass and Grade 6 choir.',
      'AP Music Theory is on the curriculum guide’s AP roster, but the guide gives no course description. Does it actually run, and is there any other music theory course?',
    ],
    sources: [
      { label: 'charlottechristian.com — Fine Arts', url: CC_ARTS },
      { label: 'charlottechristian.com — Employee Directory (arts staff titles)', url: CC_DIRECTORY },
      { label: 'Upper School', url: CC_US },
      {
        label: 'Verdict synthesized by the researcher from the sources cited on cards 1a–1d',
      },
    ],
  },
}
