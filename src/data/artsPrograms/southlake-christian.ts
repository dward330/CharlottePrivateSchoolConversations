// SouthLake Christian Academy — The Arts research area.
//
// Every fact is from the school's own pages and documents, read 2026-12-27: the
// Fine Arts, Visual Arts, Music, Performing Arts, Theatre Production and Friends
// of Fine Arts pages, the "Important Dates for Fine Arts 2026-2027" sheet linked
// from the Friends of Fine Arts page, the 2026-2027 Courses Offered sheet, the
// 2024-2025 Upper School Curriculum Guide, the staff directory and the handbook.
// The one outside source is Blumenthal Arts' own 2014 Blumey Awards nominee list.
// See source-material/the-arts/southlake-christian/.
//
// Three things worth knowing before editing:
//
//  1. NO STUDENT IS NAMED. Blumenthal's list names the two 2014 nominees; the
//     ledger carries the show, the category and the role only.
//  2. The theatre card is titled for the spring musical, not the Blumeys: the
//     school is not on Blumenthal Arts' list of schools taking part in 2026, and
//     its last nominations on that body's lists are from 2014.
//  3. No photo is used. The site's production photos show students, and none has
//     a caption naming the show.

import type { ArtsProgram } from '../artsProgram.ts'

const SITE = 'https://www.southlakechristian.org'
const FILE = `${SITE}/fs/resource-manager/view`
const FINE_ARTS = `${SITE}/fine-arts`
const VISUAL = `${SITE}/fine-arts/visual-arts`
const MUSIC = `${SITE}/fine-arts/music`
const THEATRE = `${SITE}/fine-arts/theatre`
const BOX_OFFICE = `${SITE}/fine-arts/box-office`
const FRIENDS = `${SITE}/fine-arts/fine-arts-boosters`
const DATES = `${FILE}/16dfe4c4-7a67-4750-ac40-620212993ba8`
const COURSES = `${FILE}/9b9c134a-1e9c-434c-8424-a576dd2628e6`
const GUIDE = `${FILE}/d3394354-5232-473c-a5cf-9386cabc5860`
const HANDBOOK = `${FILE}/65868c0d-58cc-4c11-86c3-aa4a24da8950`
const LOWER = `${SITE}/academics/lower-school`
const COCURRICULARS = `${SITE}/campus-life/upper-school-co-curriculars`
const DIRECTORY = `${SITE}/about-us/faculty-staff`
const BLUMEY_2014 =
  'https://www.blumenthalarts.org/about-us/news/detail/blumenthal-announces-blumey-awards-nominees'
const BLUMEY_2026_SCHOOLS =
  'https://www.blumenthalarts.org/assets/doc/Blumey-Awards-Schools-Web-bf39748e25.pdf'

export const southlakeChristian: ArtsProgram = {
  /* ------------------------------------------------------- 1a the ladder -- */
  ladder: {
    headline:
      'Art and music start as weekly classes in JK and build to for-credit ensembles, studio courses and a yearly musical in the Upper School.',
    subhead:
      'Every Upper School student must earn two arts credits to graduate, and freshmen must take an arts course.',
    stats: [
      { value: 'JK–12', label: 'arts taught in all three divisions' },
      { value: '12', label: 'Upper School arts courses on the 2026-27 list' },
      { value: '3', label: 'Upper School ensembles taken for credit' },
      { value: '2', label: 'arts credits needed to graduate' },
    ],
    divisions: [
      {
        name: 'Lower School',
        grades: 'JK–4',
        items: [
          'Art every week: drawing, painting and sculpture',
          'Music every week: rhythm, melody and a first try at instruments',
          'Christmas programs on stage each December',
        ],
      },
      {
        name: 'Middle School',
        grades: '5–8',
        items: [
          'Art in grades 5–8: drawing, painting, sculpture and digital art',
          'Choir and Band, with winter and spring concerts',
          'Grades 7 and 8 may audition for the spring musical',
        ],
      },
      {
        name: 'Upper School',
        grades: '9–12',
        items: [
          'Seven visual arts courses, including photography and graphic design',
          'Chapel Band, Concert Choir, Symphonic Band and a Theater course',
          'A full spring musical with cast, crew and orchestra',
        ],
      },
    ],
    enrichmentTitle: 'Beyond the class schedule',
    enrichment: [
      {
        label: 'Celebration of the Arts Week',
        text: 'April 20–23, 2027 in the Worship Center: an art gallery and adjudication, a band concert, a choir concert and an all-school talent show.',
      },
      {
        label: 'Chapel',
        text: 'Chapel Band students lead the music at Middle and Upper School chapel on Wednesdays.',
      },
      {
        label: 'Off-campus performances',
        text: 'The 2026-27 calendar lists the Concert Choir singing at the Biltmore in November and the NC State Honors Chorus weekend in Winston-Salem.',
      },
      {
        label: 'Friends of Fine Arts',
        text: 'A group of parents, grandparents and alumni that supports theater, music and visual arts, with volunteer roles and a fall dinner.',
      },
    ],
    sources: [
      { label: 'southlakechristian.org — Fine Arts', url: FINE_ARTS },
      { label: 'southlakechristian.org — Lower School (Specials)', url: LOWER },
      { label: 'southlakechristian.org — Visual Arts (by division)', url: VISUAL },
      { label: 'southlakechristian.org — Music (by division)', url: MUSIC },
      { label: 'southlakechristian.org — 2026-2027 Courses Offered (arts courses and credits)', url: COURSES },
      { label: 'southlakechristian.org — Important Dates for Fine Arts 2026-2027', url: DATES },
      { label: 'southlakechristian.org — Friends of Fine Arts', url: FRIENDS },
      { label: 'southlakechristian.org — Parent-Student Handbook 2026-2027 (arts credits)', url: HANDBOOK },
    ],
  },

  /* ------------------------------------------------------------ 1b theatre -- */
  theatre: {
    headline:
      'One full musical each spring is the center of the theater program. Mary Poppins is the show for spring 2027.',
    subhead:
      'The school also stages an all-school talent show and Lower School Christmas programs each year.',
    season: [
      {
        season: 'Spring',
        kind: 'Musical',
        detail:
          'Mary Poppins runs March 11–13, 2027 in the Worship Center, with auditions in October for grades 7–12. Cinderella ran March 12–14, 2026. The Performing Arts page also shows Hello Dolly and Willy Wonka.',
      },
      {
        season: 'Spring',
        kind: 'Talent show',
        detail: 'An all-school talent show closes Celebration of the Arts Week on April 23, 2027. Auditions are held at the start of April.',
      },
      {
        season: 'December',
        kind: 'Christmas programs',
        detail: 'Lower School classes perform Christmas programs in the Worship Center.',
      },
    ],
    whoRunsIt:
      'MaryAnn Foltz is the Director of Fine Arts. The musical is open to every Upper School grade and to some Middle School grades. Upper School art students work on the sets, and the school profile lists cast, crew and orchestra roles.',
    venueNote:
      'Shows are staged in the school’s Worship Center. The day before opening, the dress rehearsal is given as a performance for senior citizens. An Upper School course called Theater is on the 2026-27 list for all four grades.',
    ledgerTitle: 'Blumey Awards on record',
    ledger: [
      {
        year: '2014',
        show: 'The Wizard of Oz',
        result: 'Two Blumey Award nominations: Best Actor (as the Scarecrow) and Best Supporting Actress (as the Lion)',
      },
    ],
    honestContext:
      'The Blumey Awards are the Charlotte area’s high school musical theater awards, run by Blumenthal Arts. SouthLake Christian is not on Blumenthal Arts’ list of schools taking part in 2026, and its nominee lists for 2024 and 2025 do not name the school. The school’s own pages name no theater award.',
    sources: [
      { label: 'southlakechristian.org — Performing Arts (productions, annual events)', url: THEATRE },
      { label: 'southlakechristian.org — Theatre Production (Upper School production, March 12-14, 2026)', url: BOX_OFFICE },
      { label: 'southlakechristian.org — Fine Arts (Mary Poppins, spring 2027; Director of Fine Arts)', url: FINE_ARTS },
      { label: 'southlakechristian.org — Important Dates for Fine Arts 2026-2027 (auditions, performances, talent show)', url: DATES },
      { label: 'southlakechristian.org — Upper School Co-curriculars (who may join the musical)', url: COCURRICULARS },
      { label: 'southlakechristian.org — Visual Arts (students work on sets)', url: VISUAL },
      { label: 'blumenthalarts.org — Blumey Awards nominees, 2014', url: BLUMEY_2014 },
      { label: 'blumenthalarts.org — 2026 Blumey Awards participating schools', url: BLUMEY_2026_SCHOOLS },
    ],
  },

  /* -------------------------------------------------------------- 1c music -- */
  music: {
    headline:
      'Three Upper School ensembles are taught as courses for credit: Chapel Band, Concert Choir and Symphonic Band.',
    subhead:
      'A student can take each one every year, from level I in grade 9 to level IV in grade 12. No audition is published for any of them.',
    boardTitle: 'The ensembles, by division',
    tracks: [
      {
        label: 'Upper School — join by enrolling',
        ensembles: ['Chapel Band', 'Concert Choir', 'Symphonic Band'],
      },
      {
        label: 'Middle School',
        ensembles: ['Choir', 'Band'],
      },
    ],
    boardNote:
      'The staff directory lists four teachers of music, band and choir (Stacy Brown, Krista Krueger, Marcus Mims and Maren Stager). It also lists a Middle School band teacher, Derek Smith, and a worship leader, Meridith Matson.',
    ladderTitle: 'How a student moves up',
    ladder: [
      {
        label: 'Start in Lower School',
        text: 'Music is a weekly class: basic theory, rhythm and melody, a try at different instruments, and school concerts.',
      },
      {
        label: 'Join Choir or Band in Middle School',
        text: 'Choir covers vocal technique, music theory and choral music from many styles. Grades 5–8 perform in winter and spring concerts.',
      },
      {
        label: 'Enroll in an Upper School ensemble',
        text: 'Symphonic Band brings wind, percussion and string players together. Concert Choir and Symphonic Band both take part in concerts and competitions. Chapel Band students lead worship and run the live sound.',
      },
      {
        label: 'Perform beyond campus',
        text: 'The 2026-27 calendar lists the NC State Honors Chorus weekend in Winston-Salem, the Concert Choir at the Biltmore, and a spring trip with adjudication.',
      },
    ],
    ladderNote:
      'The school does not publish adjudication ratings, honors-ensemble selections or a music honor society. Its Music page also lists Music Appreciation, which is not on the 2026-27 course list.',
    sources: [
      { label: 'southlakechristian.org — Music (by division)', url: MUSIC },
      { label: 'southlakechristian.org — 2026-2027 Courses Offered (ensemble courses, levels I–IV)', url: COURSES },
      { label: 'southlakechristian.org — Upper School Curriculum Guide 2024-2025 (ensemble descriptions)', url: GUIDE },
      { label: 'southlakechristian.org — Important Dates for Fine Arts 2026-2027 (concerts, honors chorus, adjudication)', url: DATES },
      { label: 'southlakechristian.org — Upper School Co-curriculars (grades 5–8 concerts)', url: COCURRICULARS },
      { label: 'southlakechristian.org — Faculty & Staff directory', url: DIRECTORY },
    ],
  },

  /* -------------------------------------------------------- 1d visual arts -- */
  visual: {
    headline:
      'Upper School art is seven half-credit courses, from Art Foundations and painting to photography, graphic design and yearbook.',
    subhead:
      'Student work hangs in the school buildings and in Gallery Crawls the Art Department hosts through the year.',
    mediaTitle: 'What students work in',
    media: [
      { name: 'Drawing', detail: 'Basic Drawing: shading and drawing from observation' },
      { name: 'Acrylic painting', detail: 'Basic Acrylic Painting: color theory and still life' },
      { name: 'Mixed media', detail: 'Art Foundations, with a first portfolio' },
      { name: 'Digital photography', detail: 'Photography I to IV' },
      { name: 'Graphic design', detail: 'separate courses in Adobe Illustrator and Photoshop' },
      { name: 'Yearbook', detail: 'page design, writing and photography' },
      { name: 'Sculpture', detail: 'Lower and Middle School art' },
      { name: 'Digital art', detail: 'Middle School art' },
    ],
    // No `pathTitle`: the shared sections.coursePath heading is used. A title of its own
    // called Photography the one four-level course, and the note below says Yearbook has four too.
    path: [
      { name: 'Photography I' },
      { name: 'Photography II' },
      { name: 'Photography III' },
      { name: 'Photography IV', terminal: true },
    ],
    pathNote:
      'Yearbook also runs from level I to level IV. The other art courses are single half-credit classes. The 2026-27 course list has no AP or Honors art course.',
    exhibitsTitle: 'Where the work is shown',
    exhibits: [
      {
        when: 'Through the year',
        name: 'Gallery Crawls',
        detail: 'Hosted by the Art Department. Student work also hangs on the walls of the school buildings.',
      },
      {
        when: 'April',
        name: 'Art Gallery & Adjudication',
        detail: 'April 20, 2027 in the Worship Center, during Celebration of the Arts Week.',
      },
      {
        when: 'November',
        name: 'Christmas Card Cover Contest',
        detail: 'Entries are due November 11.',
      },
    ],
    footnote:
      'The staff directory lists Natalie Pearce as the Upper School graphic design teacher and Karen Liebner-Proce as the Middle School art teacher. The Visual Arts page says students enter competitions, but it does not name any.',
    sources: [
      { label: 'southlakechristian.org — Visual Arts (by division, Gallery Crawls)', url: VISUAL },
      { label: 'southlakechristian.org — 2026-2027 Courses Offered (visual arts courses)', url: COURSES },
      { label: 'southlakechristian.org — Upper School Curriculum Guide 2024-2025 (course descriptions)', url: GUIDE },
      { label: 'southlakechristian.org — Important Dates for Fine Arts 2026-2027 (gallery, contest)', url: DATES },
      { label: 'southlakechristian.org — Faculty & Staff directory', url: DIRECTORY },
    ],
  },

  /* ------------------------------------------------------------- 1e verdict -- */
  verdict: {
    headline:
      'A small program that reaches every division: weekly art and music from JK, three ensembles for credit and one big musical a year.',
    subhead:
      'The school publishes its courses and its calendar. It publishes few results, so some questions are best asked in person.',
    holdsUp: [
      { label: 'The arts are required', text: 'Freshmen must take an arts course, and every graduate needs two arts credits.' },
      { label: 'Ensembles are real courses', text: 'Chapel Band, Concert Choir and Symphonic Band each earn credit and run for all four years.' },
      { label: 'There is a full calendar', text: 'The 2026-27 arts calendar lists a musical, two concert seasons, an art gallery with adjudication and an all-school talent show.' },
      { label: 'Younger students are included', text: 'Art and music are weekly classes from JK, and grades 7 and 8 may audition for the musical.' },
      { label: 'Parents back the program', text: 'Friends of Fine Arts raises support and supplies volunteers for theater, music and visual arts.' },
    ],
    ask: [
      'Which competitions do art students enter, and how have they done? The Visual Arts page says students compete but names no contest.',
      'What ratings did the band and choir earn at their last adjudication?',
      'Does the school plan to enter the Blumey Awards with its musical?',
      'What does the Theater course cover, and can a student take it more than once?',
      'How many students were in the cast, crew and orchestra of the last musical?',
      'Is there an advanced or portfolio course for a student who wants to study art in college?',
      'How are students chosen for Chapel Band, and when does it rehearse?',
    ],
    sources: [
      { label: 'Verdict synthesized by the researcher from the sources cited on the cards above' },
    ],
  },
}
