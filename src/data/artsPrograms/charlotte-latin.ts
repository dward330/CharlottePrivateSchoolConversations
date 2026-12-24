// Charlotte Latin School — The Arts.
//
// Transcribed from source-material/the-arts/charlotte-latin/
// "Charlotte Latin - The Arts - Arts Redesign Deep Research.md", which carries a
// source URL and a VERIFIED / SCHOOL-CLAIM / NOT FOUND marker on every fact.
//
// Three findings shaped this file:
//
//  1. Latin DOES have Blumey history, contrary to the working assumption — it
//     competed in the inaugural 2012 year and took TWO wins in 2022 (Best
//     Actress and Best Featured Performer, both for Bright Star). But the
//     trajectory is front-loaded: a craft-category nomination in 2025 and zero
//     nominations for Cabaret in 2026. The ledger shows all four years,
//     including the shutout — cherry-picking 2022 would overstate the program.
//
//  2. There is NO AP Studio Art, no AP 2-D/3-D Art & Design, and no AP Art
//     History. AP Music Theory is the only arts AP. Since the course-offerings
//     page does surface AP where it exists, this is a real structural gap, not a
//     publishing omission — so the visual course path tops out at Art Studio IV
//     and the verdict names the gap outright.
//
//  3. The music honors trail is thin: exactly one named All-State student. No
//     auditioned sub-ensembles are published at all — no jazz, no a cappella,
//     no chamber or tiered band. The ensemble board and honors ladder say so
//     rather than implying depth the research could not find.

import type { ArtsProgram } from '../artsProgram.ts'

const CL_ARTS = 'https://www.charlottelatin.org/the-arts'
const CL_PERF = 'https://www.charlottelatin.org/the-arts/performing'
const CL_VISUAL = 'https://www.charlottelatin.org/the-arts/visual'
const CL_CAL = 'https://www.charlottelatin.org/the-arts/arts-calendar'
const CL_COURSES =
  'https://www.charlottelatin.org/academics/upper-school/course-offerings'
const CL_LAA = 'https://www.charlottelatin.org/latinartsassociation'
const CL_ARTSWALK = 'https://www.charlottelatin.org/the-arts/artswalk'

export const charlotteLatin: ArtsProgram = {
  ladder: {
    headline:
      'A TK–12 arts program built for breadth over selection. Band, orchestra and choir are each open to grades 5–12 with no auditioned tier, and the school says its stage is open to everyone.',
    subhead:
      'The school says over 80% of students participate. Anchored by the Horne Performing Arts Center, six visual art studios, a Student Art Gallery and the permanent Arts Walk collection.',
    stats: [
      { value: 'TK–12', label: '1,500+ students · 80%+ participate' },
      { value: '1 AP', label: 'Music Theory — the only arts AP' },
      { value: '6', label: 'visual art studios' },
      { value: '5', label: 'productions across three divisions, 2026-27' },
    ],
    divisions: [
      {
        name: 'Lower School',
        grades: 'TK–5',
        items: [
          'Hands-on music classes (Experiential music) — rhythm, melody, genre through singing, dancing and playing',
          'Young actors develop through imaginative storytelling',
          'Visual art begins in transitional kindergarten',
          'Grandparents’ Day is the signature Lower School performance tradition',
          'Band and stringed instruments introduced in Grade 5 as a bridge upward (Grade 5 joins the Grades 5–12 ensembles)',
          'Grades 4–5 present an age-appropriate musical each year (2026-27: "Madagascar Kids")',
        ],
      },
      {
        name: 'Middle School',
        grades: '6–8',
        items: [
          'Band, orchestra, choir and theater are the foundation, with ensemble and solo performance',
          // Backstage (LAT-V5, re-read 2026-11-23): https://www.charlottelatin.org/the-arts/performing
          // lists "Backstage (Grades 6-12)" beside "Theater (Grades 7-12)", but
          // https://www.charlottelatin.org/academics/middle-school lists no backstage class in any
          // grade (Grade 6: Art, Band, Concert Choir, Engineering, Strings). Not called a course
          // until the school says what it is; the Verdict asks.
          'The arts page lists Backstage for Grades 6–12, a year before Theater (7–12). The Middle School course list names no backstage class.',
          'Visual arts electives by choice',
          'Grade 8 visual art is SELF-DESIGNED: students set their own course and may sculpt, paint, draw, design or photograph any subject in any genre',
        ],
      },
      {
        name: 'Upper School',
        grades: '9–12',
        items: [
          'Art Studio I–IV plus Photography; Band, Concert Choir, Orchestra',
          'Music Theory I → AP Music Theory — the only arts AP path',
          'Acting, Film Acting, Stagecraft I–II, Advanced Design',
          'Seniors may take on a capstone film project',
          'Typical load is five academics plus one enrichment class — the structural reason participation runs high',
        ],
      },
    ],
    enrichmentTitle: 'The enrichment layer — beyond the classroom',
    enrichment: [
      {
        label: 'Latin Arts Association',
        text: 'A parent AND faculty group with five standing committees: Friends of Creative Writing, Music, Speech & Debate, Theater, and Visual Arts. Latin counts creative writing and speech & debate as part of "the arts." Volunteer jobs are concrete: ushering, ticketing, backstage and costume work, debate judging, and helping with The Blue Review. The LAA also organizes fall play and musical auditions.',
      },
      {
        label: 'Arts Walk',
        text: 'A permanent art collection placed across campus: Wingspan · Torsionsphere · The Hurdler · Girl on Swing · Crater · the "Eyes Up" Reflection Garden Mosaic, and more. Several works have sports themes, so part of the collection reads as sculpture about the school’s identity. A separate yearly community event, "Arts Walk: Create and Celebrate," runs each October.',
      },
      {
        label: 'The season calendar',
        text: 'Mosaic Night · Behind the Curtain · the Youth Art Month opening reception · the Senior Art Show · music recitals · a community sing-along · a student fashion show. It is a full calendar of events.',
      },
      {
        label: 'Guest artists',
        text: 'Guest artist presentations on campus reinforce classroom concepts, though no individual visiting artists are named on the school’s pages.',
      },
    ],
    photo: {
      src: '/arts/charlotte-latin-arts-facilities.jpg',
      name: 'The arts building',
      caption:
        'Etched-glass panels of a microphone and instruments mark the entrance. The school shares photos of its arts facilities but does not publish room names or seat counts.',
      credit: 'charlottelatin.org — Arts Facilities gallery',
    },
    sources: [
      { label: 'charlottelatin.org — The Arts', url: CL_ARTS },
      { label: 'Performing Arts', url: CL_PERF },
      { label: 'Visual Arts', url: CL_VISUAL },
      { label: 'Upper School course offerings', url: CL_COURSES },
      { label: 'Latin Arts Association', url: CL_LAA },
    ],
  },

  theatre: {
    headline:
      'A Best Actress Blumey win in 2022, the region’s marquee individual award, with quieter results since.',
    subhead:
      'The Blumeys are Blumenthal Performing Arts’ Charlotte-region high-school musical-theater awards; 59 schools competed in 2026. Latin has entered since the inaugural 2012 year.',
    seasonTitle: 'The season rhythm — five productions across three divisions',
    season: [
      {
        season: 'Fall',
        kind: 'Upper School Play',
        detail:
          '2026-27: The Trial (Oct 9–11) — a Kafka adaptation, a notably literary choice for a fall play. The 2025-26 fall play title is no longer posted; the calendar has rolled over.',
      },
      {
        season: 'Spring',
        kind: 'Upper School Musical',
        detail:
          '2026-27: The Little Mermaid (Feb 26–28) — Latin’s 2027 Blumey entry. 2025-26: Cabaret, which sold out with a box-office waitlist. 2024-25: The Drowsy Chaperone.',
      },
      {
        season: 'Also staged',
        kind: 'MS & LS shows',
        detail:
          '2026-27: Into the Woods Jr. (MS, Nov), Madagascar Kids (LS, Jan), The Odyssey (MS play, May).',
      },
    ],
    whoRunsIt:
      'Alicia Long heads the performing arts program. The tech track is laid out step by step. First comes Backstage from Grade 6, a year before Theater, though the Middle School course list does not include a backstage class. Then the Upper School sequence runs Stagecraft I → Stagecraft II → Advanced Design, plus an after-school stagecraft option. The track produced a 2025 Blumey nomination for Best Student Stage Manager.',
    venueNote:
      'Latin runs a dedicated box office (boxoffice@charlottelatin.org) with a waitlist for sold-out shows. The theatre program runs like a ticketed venue. The school publishes no name for a theatre director or technical director.',
    ledgerTitle: 'The Blumey ledger — results from six years',
    ledger: [
      {
        year: '2026',
        show: 'Cabaret',
        result:
          'Five finalists: Best Actor (as MC) · Best Actress (as Fraulein Schneider) · Best Supporting Actor (as Herr Schultz) · Best Supporting Actress (as Fraulein Kost) · Best Featured Performer (as Gorilla Ballerina). No nominations, in a 59-school field.',
      },
      {
        year: '2025',
        show: 'The Drowsy Chaperone',
        result:
          'Nominated: Best Student Stage Manager — a craft category rather than a performance one. It also had five finalists in the performance categories.',
      },
      {
        year: '2024',
        show: 'Mean Girls High School Edition',
        result:
          'Five finalists: Best Actor (as Damien) · Best Actress (as Cady Herron) · Best Supporting Actor (as Aaron Samuels) · Best Supporting Actress (as Karen Smith) · Best Featured Performer (as Kevin G.). No nominations.',
      },
      {
        year: '2023',
        show: 'Shrek the Musical',
        result:
          'Five finalists: Best Actor (as Farquad) · Best Actress (as Fiona) · Best Supporting Actor (as Pinocchio) · Best Supporting Actress (as Dragon) · Best Featured Performer (as Gingy/Wicked Witch).',
      },
      {
        year: '2022',
        show: 'Bright Star',
        result:
          'Best Actress — a student playing Alice Murphy. Also won Best Featured Performer — a student playing Daryl. Two wins in one night.',
        win: true,
      },
      {
        year: '2012',
        show: 'Joseph and the Amazing Technicolor Dreamcoat',
        result:
          'The inaugural Blumeys: nominated for Wells Fargo Best Musical and Best Actor (as Joseph).',
      },
    ],
    honestContext:
      'A Best Actress Blumey is the most competitive individual honor in the region, and Latin has one, plus Best Featured Performer the same night. Results since then have been quieter. Latin had five finalists in each year from 2023 to 2026. Its one nomination in 2024–26 was for stage manager in 2025. Latin’s competitive theatre centers on the Blumeys (musicals), not on NCTC (a play festival), and no NCTC one-act results are published. This list covers six years of Blumenthal releases, so Latin may have earned more in other years.',
    photo: {
      src: '/arts/charlotte-latin-production.jpg',
      name: 'Winnie the Pooh Jr.',
      caption:
        'A Lower School production on the mainstage — the fourth- and fifth-grade musical is an annual fixture.',
      credit: 'charlottelatin.org — Performing Arts',
    },
    sources: [
      { label: 'charlottelatin.org — Performing Arts', url: CL_PERF },
      { label: 'Arts Calendar', url: CL_CAL },
      {
        label: 'Blumenthal Arts — inaugural 2012 nominees',
        url: 'https://www.blumenthalarts.org/news/detail/blumenthal-performing-arts-announces-the-inaugural-blumey-awards-nominees',
      },
      {
        label: 'Blumenthal Arts — 9th annual (2022) winners',
        url: 'https://www.blumenthalarts.org/news/detail/blumenthal-performing-arts-announced-the-9th-annual-blumey-awards-winners',
      },
      {
        label: 'Blumenthal Arts — 2025 nominations',
        url: 'https://www.blumenthalarts.org/news/detail/2025-blumey-awards-nominations',
      },
      { label: 'Blumenthal Arts — 2023 nominees & finalists (PDF)', url: 'https://www.blumenthalarts.org/assets/doc/2023-Blumey-Nominees-and-Finalists-dc56d4a6fb.pdf' },
      { label: 'Blumenthal Arts — 2024 all nominees & finalists (PDF)', url: 'https://www.blumenthalarts.org/assets/doc/2024-Blumey-All-Nominees-and-Finalists-c0f5a7ba22.pdf' },
      { label: 'Blumenthal Arts — 2026 nominees & finalists', url: 'https://www.blumenthalarts.org/news/detail/blumenthal-arts-announces-nominees-finalists-for-2026-blumey-awards' },
      { label: 'Blumenthal Arts — 2025 all nominees & finalists (PDF)', url: 'https://www.blumenthalarts.org/assets/doc/2025-Blumey-All-Nominees-and-Finalists-9b848e893a.pdf' },
      {
        label: 'Blumenthal Arts — 2026 nominees (59 competing schools)',
        url: 'https://www.blumenthalarts.org/news/detail/2026blumeyawardsnominees',
      },
    ],
  },

  music: {
    headline:
      'Band, orchestra and choir, each open to grades 5–12 with no auditioned tier — deliberately inclusive, with a two-step theory path to AP.',
    subhead:
      'The school describes it as a place for both the most advanced students and those trying something new for the first time.',
    tracks: [
      {
        label: 'Curricular — join by enrolling',
        ensembles: ['Band (5–12)', 'Orchestra (5–12)', 'Concert Choir (5–12)', 'Community Chorale'],
      },
      {
        // `ensembles` is in SKIP_KEYS as "proper noun — ensemble name", so
        // nothing in this array is ever extracted or translated. A hedge
        // sentence here therefore shipped as raw English to every non-English
        // locale — the Telugu print-out showed it sitting directly under its
        // own translated label. The label already carries the hedge, so the
        // sentence was redundant; the empty array renders as an empty row.
        label: 'Auditioned — none published',
        ensembles: [],
      },
      {
        label: 'Classroom — theory track',
        ensembles: ['Music Theory I', 'AP Music Theory'],
      },
    ],
    boardNote:
      'Alicia Long chairs performing arts; Pam Sweer is named as Assistant Band Director. The school does not publish the names of a Director of Bands, orchestra director or choral director. Orchestra splits into MS and US groups for spring concerts. Whether the Community Chorale is auditioned, or includes adults, is not published.',
    ladderTitle: 'The honors ladder — how far it goes',
    ladder: [
      {
        label: 'Join an ensemble',
        text: 'band, orchestra or choir from Grade 5, with six-plus concerts a year plus recitals, a community sing-along and Grandparents’ Day.',
      },
      {
        label: 'Audition up',
        text: 'there is no published next rung on campus — Latin lists no auditioned or tiered ensembles, so an advanced player stays in the same ensemble rather than moving up one.',
      },
      {
        label: 'Get selected beyond campus',
        text: 'an eighth-grade clarinetist cleared the South Central District audition at UNC Greensboro. She earned 11th chair of 20 in the NC Music Educators Association All-State Honors Band, announced May 2026. The school celebrated this one selection in a news post and named no other selected students.',
      },
      {
        label: 'Be honored for it',
        text: 'no Tri-M Music Honor Society chapter could be found, and no NCAIS honors ensemble participation or adjudicated festival ratings are published.',
      },
    ],
    ladderNote:
      'Latin, a 1,500-student school, has shared one All-State music honor publicly. It lists no auditioned ensembles for an already-advanced player to move up into. So a good question for your tour is how that player keeps progressing.',
    sources: [
      { label: 'charlottelatin.org — Performing Arts', url: CL_PERF },
      { label: 'Upper School course offerings', url: CL_COURSES },
      { label: 'Arts Calendar', url: CL_CAL },
      {
        label: 'Latin news — eighth grader earns All-State Honors Band seat',
        url: 'https://www.charlottelatin.org/about/school-news/news-details/~board/kudos/post/latin-eighth-grader-earns-seat-in-all-state-honors-band',
      },
    ],
  },

  visual: {
    headline:
      'Six studios and an unusual Grade 8 self-designed course — but the ladder tops out at Art Studio IV, with no AP studio option at all.',
    subhead:
      'Documented Scholastic recognition across fashion, oil painting, drawing and photography, including a Gold Key.',
    mediaTitle: 'Studio media',
    media: [
      { name: 'Drawing & painting', detail: 'oil painting among the Scholastic-recognized work' },
      { name: 'Sculpture', detail: 'named in the Grade 8 self-designed course' },
      { name: 'Photography', detail: 'its own Upper School course; a Gold Key winner' },
      { name: 'Design', detail: 'named in the Grade 8 self-designed course' },
      { name: 'Fashion & fiber', detail: 'practiced but not a named course — two Scholastic pieces plus a student fashion show' },
      { name: 'Per-studio detail', detail: 'not published — which of the six studios holds ceramics, a kiln or a darkroom is unknown' },
    ],
    path: [
      { name: 'Grade 8 self-designed' },
      { name: 'Art Studio I' },
      { name: 'II · III' },
      { name: 'Art Studio IV', terminal: true },
    ],
    pathNote:
      'Photography runs alongside. Latin does not offer AP Studio Art, AP 2-D/3-D Art & Design or AP Art History. The capstone is Art Studio IV plus the Senior Art Show. AP Music Theory is the one arts AP on the course list',
    exhibits: [
      {
        when: 'February',
        name: 'Senior Art Show',
        detail: 'the capstone exhibition in place of an AP portfolio submission',
      },
      {
        when: 'March',
        name: 'Youth Art Month',
        detail: 'opening reception for the month-long showcase',
      },
      {
        when: 'April',
        name: 'Mosaic Night',
        detail: 'an annual department event',
      },
      {
        when: 'Standing',
        name: 'Student Art Gallery',
        detail: 'an online exhibition organized by division, framed as a development opportunity for personal artistic voice',
      },
    ],
    footnote:
      'Richard Fletcher chairs visual arts. Scholastic Art & Writing recognition found: a student took a GOLD KEY for "Strike" (photography), the top regional award, which advances to national judging · a student (fashion, "Silk Strength") · another student (fashion, 2023) · another student (oil painting, 2023) · another student (drawing, 2023). The school mentions the Fab Lab in connection with portfolio work, but it is part of Innovation & Design, not the arts department. The school does not describe a cross-disciplinary art course, project or equipment list, so the Fab Lab is not shown here as an arts facility. The school describes its visual arts faculty as a team of dedicated and experienced art educators, and does not name the others.',
    sources: [
      { label: 'charlottelatin.org — Visual Arts', url: CL_VISUAL },
      { label: 'Upper School course offerings', url: CL_COURSES },
      { label: 'Arts Calendar', url: CL_CAL },
      { label: 'Arts Walk', url: CL_ARTSWALK },
      {
        label: 'Student Art Gallery',
        url: 'https://www.charlottelatin.org/the-arts/student-art-gallery-clone',
      },
    ],
  },

  verdict: {
    headline:
      'A broad, inclusive arts culture with a real Blumey win and a strong tech-theatre track, though with few outside honors and no AP studio path.',
    subhead:
      'Three things make good tour questions: there are no auditioned ensembles listed, there is no AP studio art, and the arts facilities are shown only in photos.',
    holdsUp: [
      {
        label: 'A Blumey win in the marquee category',
        text: 'a student took Best Actress at the 2022 Blumeys for Bright Star, with another student taking Best Featured Performer the same night. Best Actress is the most competitive individual honor available.',
      },
      {
        label: 'A genuinely articulated tech-theatre track',
        text: 'the arts page lists Backstage from Grade 6, a year before Theater, though the Middle School course list names no backstage class. The Upper School runs Stagecraft I → II → Advanced Design, plus after-school stagecraft. It produced a 2025 Blumey nomination for Best Student Stage Manager.',
      },
      {
        label: 'An independent-study on-ramp at Grade 8',
        text: 'eighth graders design their own visual arts course and may sculpt, paint, draw, design or photograph any subject in any genre — self-directed portfolio behavior two years before Upper School.',
      },
      {
        label: 'A dense, named season',
        text: 'five productions across three divisions in 2026-27 · six-plus concerts · the Senior Art Show · Youth Art Month · Mosaic Night · Arts Walk: Create and Celebrate. The fall play is a Kafka adaptation, a sign the program is willing to stage literary work.',
      },
      {
        label: 'Documented Scholastic recognition and real demand',
        text: 'a Gold Key for photography plus recognized work in fashion, oil painting and drawing — and Cabaret sold out with a managed box-office waitlist.',
      },
    ],
    ask: [
      'You offer AP Music Theory but no AP Studio Art, AP 2-D/3-D Art & Design or AP Art History. If my child wants to submit a college-level studio portfolio, what is the path past Art Studio IV?',
      'Latin had two Blumey wins in 2022. It had five finalists in each year from 2023 to 2026. In 2024–26 it had only one nomination, for stage manager in 2025. What changed, and where is the musical theatre program heading with The Little Mermaid?',
      'Your materials name Alicia Long, Richard Fletcher and an assistant band director. They name no Director of Bands, orchestra director, choral director, theatre director or technical director. Who leads each ensemble, and how long have they been here?',
      'There are no auditioned or tiered ensembles published — no jazz band, no chamber or wind ensemble. The club list has an open Acapella Club. Is there an auditioned a cappella group, and how does a player already at All-State level keep progressing rather than coasting?',
      'The arts page lists Backstage for Grades 6–12, but the Middle School course list names no backstage class. Is Backstage in Grade 6 a class or an after-school crew?',
      'Six studios — which media does each hold? Is there a kiln, a darkroom, a printmaking press, a dedicated dance studio? The Arts Facilities page is photos only, with no descriptive text.',
      'You cite over 80% arts participation. Does that count required Lower and Middle School arts classes, or only elective and ensemble enrollment — and what is the Upper School–only number?',
      'How is the Fab Lab actually used by the arts department, as opposed to Innovation & Design? Walk me through one project combining digital fabrication with studio art.',
    ],
    sources: [
      { label: 'charlottelatin.org — The Arts', url: CL_ARTS },
      { label: 'Upper School course offerings', url: CL_COURSES },
      {
        label: 'Verdict synthesized by the researcher from the sources cited on cards 1a–1d',
      },
    ],
  },
}
