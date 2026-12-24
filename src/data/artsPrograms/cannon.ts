// Cannon School — The Arts.
//
// Transcribed from source-material/the-arts/cannon/
// "Cannon - The Arts - Arts Redesign Deep Research.md", which carries a source
// URL and a VERIFIED / SCHOOL-CLAIM / NOT FOUND marker on every fact. The
// 44-page Upper School course catalog was text-extracted, which overturned much
// of the earlier baseline.
//
// The headline correction: Cannon DOES compete in the Blumeys. Being in Concord
// (Cabarrus County) does not exclude it — the footprint is regional, the
// school's own Backstage page says the winter show competes, and Blumenthal's
// primary lists confirm fifteen finalist placements across 2023, 2025 and 2026.
// So this card keeps the Blumey title and carries a real ledger.
// Every located line sits under a "Finalists for…" heading, so the ledger says
// nominations/finalists and never "wins."
//
// The inverse finding, equally decision-relevant: there is NO documented music
// honors pipeline. No All-State or All-District selections, no NCAIS honors
// ensembles, no adjudicated ratings and no named jazz festival appearances
// could be confirmed. (A Tri-M chapter is listed on the Upper School page —
// plan `consistency2`, CAN-R1.) Rather than fill the honors ladder with
// unsourced claims, card 1c's ladder states the asymmetry outright — strong
// theatre recognition, undocumented music recognition — and leads instead on
// music's real strength, a three-level Ableton/Logic production track and the
// new Texas Grace Audio Lab.
//
// Catalog corrections absorbed here, each of which contradicts the earlier note:
//   - All 24 Upper School arts courses are Honors / AP / Advanced Topics. There
//     is no regular-track arts course, behind a two-year arts requirement.
//   - No "Acting 1-2", no "Stagecraft 1-2", no "Studio Arts I" — the real names
//     are Honors Theater I/II/In Performance and Honors Studio-2D / 3D.
//   - String Ensemble runs I–IV (not II); Music Tech I–III; CDE is I, II, Studio.
//   - "Varsity" Band/Chorus/Orchestra are 7:30 a.m. co-curriculars, not courses.
//   - The TAB pilot was 2011 in the Lower School by Krista Johns, not 2015-16.
//   - The makerspace is "The Mill." "ThinkTank" appears nowhere and is dropped.
//   - Media Arts has NO catalog entry despite being promoted on the website and
//     cited as an AP prerequisite — flagged as a tour question, not asserted.

import type { ArtsProgram } from '../artsProgram.ts'

const CS_ARTS = 'https://www.cannonschool.org/arts'
const CS_VISUAL = 'https://www.cannonschool.org/arts/visual-arts'
const CS_MUSIC = 'https://www.cannonschool.org/arts/music'
const CS_FACILITIES = 'https://www.cannonschool.org/arts/facilities'
const CS_BACKSTAGE =
  'https://www.cannonschool.org/arts/theater/cannon-theater-company-backstage'
const CS_PRODUCTIONS = 'https://www.cannonschool.org/arts/theater/theater-productions'
const CS_VISIONARIES = 'https://www.cannonschool.org/artistic-visionaries'

export const cannon: ArtsProgram = {
  ladder: {
    headline:
      'Every one of the 24 Upper School arts courses is Honors, AP or Advanced Topics — there is no regular-track arts course, behind a two-year arts graduation requirement.',
    subhead:
      'Choice-based (TAB) visual art in every division since 2016-17, piloted in the Lower School back in 2011. A purpose-built 2014 performing arts center whose lobby is the student gallery.',
    stats: [
      { value: 'JrK–12', label: 'choice-based art in every division' },
      { value: '24', label: 'US arts courses — all honors or above' },
      { value: '2 years', label: 'arts required to graduate' },
      { value: '11,486 sq ft', label: 'Cindric center · 450 moveable seats' },
    ],
    divisions: [
      {
        name: 'Lower School',
        grades: 'JrK–4',
        items: [
          'Choice-based (TAB) visual art — drawing, painting, collage, paper sculpture, clay, fiber art',
          'The school says students work the way practicing artists do, with autonomy over creative direction',
          'Music built on the Orff approach, expanding into advanced ensembles later',
          'TAB was piloted here in 2011 by Krista Johns, then adopted upward — teacher-originated, roughly 15 years deep',
        ],
      },
      {
        name: 'Middle School',
        grades: '5–8',
        items: [
          'Choice-based art continues: drawing, painting, printmaking, ceramics, sculpture',
          '5th–6th grade arts rotate quarterly; 7th–8th grade are year-long electives',
          'Year-long options include Photography & Tech Art Fusion, Creative Explorations, and Arts Magazine',
          'A separate Lower/Middle School musical for grades 3–6 — an on-ramp years before the Upper School company',
          'Varsity Band spans grades 6–12; Varsity Orchestra is competitive, with seats to win and hold',
        ],
      },
      {
        name: 'Upper School',
        grades: '9–12',
        items: [
          'Three visual pathways: Studio Arts, Media Arts & Productions, and Creative Design & Engineering',
          'Visual: Honors Visual Foundations → Studio-2D / 3D → Studio Arts II → III → AP Studio Art; plus Advanced Topics: Art History',
          'Music: Honors Concert Chorus, String Ensemble I–IV, Upper School Band, Jazz Combo, Modern Ensemble, Music Technology I–III',
          'Theater: Honors Theater I, II, and Theater in Performance',
          'Design: Honors CDE I, II and CDE Studio',
        ],
      },
    ],
    enrichmentTitle: 'The enrichment layer — beyond the classroom',
    enrichment: [
      {
        label: 'The 7:30 a.m. Varsity ensembles',
        text: 'Varsity Chorus, Band and Orchestra meet before school for students who want arts beyond their class schedule. That is why they appear nowhere in the course catalog. Rob Burlington founded Varsity Chorus. The chorus is auditioned and has 40 students, and its popularity led to the Orchestra and Band. This is how the program opens access: a student whose day is full of AP courses can still sing in an auditioned 40-person chorus. A 6th grader can also play alongside 12th graders. The cost is a 7:30 a.m. commitment.',
      },
      {
        label: 'The gallery is the lobby',
        text: 'The light-filled Campbell Gallery greets you as you enter the Cindric Performing Arts Center, so every concert and play audience walks through the student art exhibition. Visual and performing arts share one front door. The gallery also doubles as theatre overflow — any event can be broadcast from the house to the foyer.',
      },
      {
        label: 'The Mill & the Texas Grace Audio Lab',
        text: 'The makerspace is called The Mill, where 3D printers print students’ designs. The recently opened Texas Grace Audio Lab supports sound engineering and music production. The lab is the space behind the three-level music technology track.',
      },
      {
        label: 'How the arts mission was rebuilt',
        text: 'In spring 2022, the Head of School assigned the three arts directors and Dr. Regina Nixon to rebuild Cannon’s artistic mission and vision. They spent a year on it, surveying students, faculty and parents through an "I like, I wish, I wonder" exercise. The result is meant to guide decisions about courses and extracurricular activities. It makes a good tour topic: what has changed as a result?',
      },
    ],
    photo: {
      src: '/arts/cannon-cpac.jpg',
      name: 'Cindric Performing Arts Center',
      caption:
        'The Leck Family thrust stage, raised 42 inches, under the curved acoustic "clouds" — 450 moveable seats on a flat floor so the room can host dances, dinners and exhibits too.',
      credit: 'cannonschool.org — Arts Facilities',
    },
    sources: [
      { label: 'cannonschool.org — Arts', url: CS_ARTS },
      { label: 'Visual Arts', url: CS_VISUAL },
      { label: 'Arts Facilities', url: CS_FACILITIES },
      { label: 'Artistic Visionaries (leadership, TAB history)', url: CS_VISIONARIES },
    ],
  },

  theatre: {
    headline:
      'Fifteen Blumey finalist placements across 2023, 2025 and 2026, from a four-part season that runs NCTC festival play → Blumey musical → Arts Jam → Cabaret.',
    subhead:
      'Concord’s location does not exclude Cannon — the Blumey footprint is regional, and the school competes every winter.',
    seasonTitle: 'The season rhythm — a four-part year',
    season: [
      {
        season: 'Fall',
        kind: 'One-Acts (NCTC)',
        detail:
          'The Cannon Theater Company performs a fall play at the North Carolina Theatre Conference festival. 2025: "Say It To My Face: Five Short Plays," one of which — "Parker and the City in the Sea" by Ian Shephard — was the NCTC entry.',
      },
      {
        season: 'Winter',
        kind: 'Musical (Blumey)',
        detail:
          '2025-26: Mean Girls: High School Version, Feb 11–14, directed by Andy Macdonald. Recent: Mamma Mia! (2025), Freaky Friday (2023).',
      },
      {
        season: 'Spring & May',
        kind: 'Arts Jam · Cabaret',
        detail:
          'A spring Arts Jam, then an annual end-of-season Cabaret in May — an evening of short scenes, songs and award presentations.',
      },
    ],
    whoRunsIt:
      'Andy Macdonald, Director of Theater Arts since 2012, teaches all three Upper School theater levels. He directs both the fall one-acts and the winter musical. Rob Burlington, Director of Music Arts, is music director for the winter musical. So the show that competes in the Blumeys is co-led by the theater and music directors. The website mentions acting and stagecraft, but they are not separate courses in the catalog. The courses run Honors Theater I, II and Theater in Performance. Students can also enter Theater in Performance by doing three company productions instead of the prerequisite. No technical director is named publicly. Instead, the tech side is built into the building. The catwalk above the stage lets students help rig lighting. There is also an AV control room at the back of the theater. The school says its computer systems were specifically designed so students can help with the technical side of productions.',
    venueNote:
      'All of it happens in the Cindric Performing Arts Center, on the Leck Family thrust stage. The stage juts into the audience on three sides. Its hardwood floor is painted black and lets crews firmly anchor multiple sets. A built-in grid overhead handles set changes and rearranging the curtains.',
    ledgerTitle: 'The Blumey ledger — finalist placements by year',
    ledger: [
      {
        year: '2026',
        show: 'Mean Girls: High School Version (listed by Blumenthal as Mean Girls School Edition)',
        result:
          'Five finalist placements: Best Actor (as Damian Hubbard) · Best Actress (as Cady Heron) · Best Supporting Actor (as Aaron Samuels) · Best Supporting Actress (as Janis Sarkisian) · Best Featured Performer (as Mrs. Norbury). None was a top-six nominee.',
      },
      {
        year: '2025',
        show: 'Mamma Mia!',
        result:
          'Five finalist placements, one in every performance category: Best Actor (as Harry Bright) · Best Actress (as Rosie) · Best Supporting Actor (as Sam Carmichael) · Best Supporting Actress (as Tanya) · Best Featured Performer (as Pepper).',
      },
      {
        year: '2024',
        show: 'Not in the nominee list',
        result:
          'Cannon is not on either of the 2024 nominee lists. That does not mean it sat the year out. It may have taken part without earning finalist placements.',
      },
      {
        year: '2023',
        show: 'Freaky Friday',
        result:
          'Five finalist placements, again one in every performance category: Best Actor (as Adam) · Best Actress (as Ellie Blake) · Best Supporting Actor (as Mike) · Best Supporting Actress (as Torrey) · Best Featured Performer.',
      },
    ],
    honestContext:
      'Cannon earned five Blumey finalist placements in each of 2023, 2025 and 2026. These are fifteen finalist placements, not fifteen awards. No Cannon win is listed. NCTC is built into the program, and Cannon takes part every year. The school does not publish its regional placements, state advancement or named awards by year, so they are not listed here. For scale, the NCTC festival draws 3,500+ students from 100+ schools across 130+ productions. Select plays advance from regionals to state. The director’s own view is notably not about trophies. He says the judges’ feedback and seeing other schools’ work is what makes the festival special. Cannon appears to have taken part in the Blumeys since at least 2019.',
    photo: {
      src: '/arts/cannon-ctc-production.png',
      name: 'Cannon Theater Company',
      caption:
        'A company production on the Leck stage — built scenery, stage lighting rigged in part by students from the catwalk above.',
      credit: 'cannonschool.org — Theater',
    },
    sources: [
      { label: 'cannonschool.org — Theater productions', url: CS_PRODUCTIONS },
      { label: 'Cannon Theater Company Backstage', url: CS_BACKSTAGE },
      {
        label: 'Blumenthal Arts — 2025 all nominees & finalists (PDF)',
        url: 'https://www.blumenthalarts.org/assets/doc/2025-Blumey-All-Nominees-and-Finalists-9b848e893a.pdf',
      },
      { label: 'Blumenthal Arts — 2026 nominees & finalists', url: 'https://www.blumenthalarts.org/news/detail/blumenthal-arts-announces-nominees-finalists-for-2026-blumey-awards' },
      { label: 'Blumenthal Arts — 2026 final nominees', url: 'https://www.blumenthalarts.org/news/detail/2026blumeyawardsnominees' },
      {
        label: 'Blumenthal Arts — 2023 nominees & finalists (PDF)',
        url: 'https://www.blumenthalarts.org/assets/doc/2023-Blumey-Nominees-and-Finalists-dc56d4a6fb.pdf',
      },
      {
        label: 'Blumenthal Arts — participating schools (PDF)',
        url: 'https://www.blumenthalarts.org/assets/doc/Blumey-Awards-Schools-Web-bf39748e25.pdf',
      },
      { label: 'NCTC — High School Play Festival', url: 'https://nctc.org/programs/high-school-play-festival/' },
    ],
  },

  music: {
    headline:
      'A four-year strings ladder, a Hip-Hop-inclusive Modern Ensemble, and a novice-to-portfolio production track on Ableton and Logic Pro. The school does not publish outside honors, such as All-State selections.',
    subhead:
      'All eleven Upper School music courses carry an Honors designation, and most can be repeated. The transcript keeps the same course name while the work gets harder each year.',
    tracks: [
      {
        label: 'Auditioned / permission-gated',
        ensembles: ['Honors Jazz Combo', 'Honors String Ensemble I'],
      },
      {
        label: 'Prior experience — or audition if inexperienced',
        ensembles: ['Honors Upper School Band', 'Honors Modern Ensemble'],
      },
      {
        label: 'Open enrollment — no prerequisite',
        ensembles: ['Honors Concert Chorus'],
      },
      {
        label: 'Vertical progression — a four-year ladder',
        ensembles: [
          'Honors String Ensemble I',
          'String Ensemble II',
          'String Ensemble III',
          'String Ensemble IV',
        ],
      },
      {
        label: 'Production track — novice to portfolio',
        ensembles: [
          'Honors Music Technology I',
          'Music Technology II — Ableton Live & Push',
          'Music Technology III — Ableton & Logic Pro',
        ],
      },
    ],
    boardNote:
      'Rob Burlington directs Music Arts (since 2012) and teaches Middle and Upper School chorus. No band, strings, jazz or music-technology instructor is named publicly, and the catalog names no instructors. Modern Ensemble is unusually contemporary. It takes any mix of rhythm section, winds, strings, vocalists or Hip-Hop MCs, across rock, R&B and rap. It works heavily in multi-track recording on Soundtrap. A named Hip-Hop MC role in a for-credit honors ensemble is genuinely rare. The Jazz Combo is audition-only and requires a year of "Jazz 1," a course that does not appear in the Upper School catalog.',
    ladderTitle: 'The honors ladder — and what is not published',
    ladder: [
      {
        label: 'Join an ensemble',
        text: 'Concert Chorus takes anyone with no prerequisite; Band and Modern Ensemble want prior experience or a director’s audition. Performance is required and forms a large part of the grade.',
      },
      {
        label: 'Audition up, or climb',
        text: 'the Jazz Combo is audition-only. String Ensemble runs a genuine four-year ladder toward harder music, stronger technique and leadership. Outside the timetable, Varsity Chorus and Varsity Orchestra are auditioned at 7:30 a.m.',
      },
      {
        label: 'Build a portfolio instead',
        text: 'this is where music’s real depth sits. Music Technology I is designed for beginners. II moves to Ableton Live and the Push controller and ends with a well-stocked audio portfolio. III adds Logic Pro and self-directed projects. Backed by the new Texas Grace Audio Lab. For a student who wants to produce rather than perform, that is a real four-year path.',
      },
      {
        label: 'Outside honors — mostly not published',
        text: 'the Upper School has a Tri-M Music Honor Society chapter. The school does not publish All-State or All-District selections, NCAIS honors ensembles, adjudicated festival ratings or named jazz festival appearances.',
      },
    ],
    ladderNote:
      'What Cannon shares about music covers participation and facilities, not a path to outside honors. Its published outside recognition is all in theatre. If your child’s goal is All-State selection, ask directly whether students audition and how they do.',
    sources: [
      { label: 'cannonschool.org — Music', url: CS_MUSIC },
      { label: 'Arts', url: CS_ARTS },
      { label: 'Artistic Visionaries', url: CS_VISIONARIES },
      { label: 'Upper School (honor societies, incl. Tri-M)', url: 'https://www.cannonschool.org/academics/upper-school' },
    ],
  },

  visual: {
    headline:
      'Three visual pathways behind one mandatory gateway course — studio art, media arts, and a design-engineering track running CNC, laser cutting and electronics.',
    subhead:
      'Choice-based practice is part of the courses themselves. Both Studio-2D and Studio-3D are choice-based classrooms where students pursue themes they develop independently.',
    mediaTitle: 'Studio media',
    media: [
      { name: '2-D studio', detail: 'drawing, painting, printmaking, digital production' },
      { name: '3-D studio', detail: 'clay, wire, wood, plaster, found objects' },
      { name: 'Digital painting', detail: 'and illustration, within Studio Arts' },
      { name: 'Media Arts', detail: 'graphic design, commercial illustration, photo manipulation, video' },
      { name: 'CDE fabrication', detail: 'CAD, woodworking, metalworking, textiles, 3D printing, laser, CNC' },
      { name: 'Electronics & coding', detail: 'inside an arts track' },
    ],
    path: [
      { name: 'Visual Foundations' },
      { name: 'Studio-2D / 3D' },
      { name: 'Studio Arts II · III' },
      { name: 'AP Studio Art', terminal: true },
    ],
    pathNote:
      'Honors Visual Foundations is the single required entry course for every visual pathway. AP Studio Art offers 2-D Design, 3-D Design and Drawing portfolios, and it may be repeated for a second portfolio. Advanced Topics: Art History is a second AP-level option, for the arts student who does not make art',
    exhibits: [
      {
        when: 'Rotating',
        name: 'Campbell Gallery',
        detail: 'the lobby of the performing arts center — every audience walks through it',
      },
      {
        when: 'Year-long',
        name: 'Media Arts Senior Seminar',
        detail: 'a real-world nonprofit client project ending in a presentation of learning',
      },
      {
        when: 'Annual',
        name: 'Arts Magazine',
        detail: 'the student cross-media publication, produced as a Middle School elective',
      },
      {
        when: 'Required',
        name: 'Museum & gallery trips',
        detail: 'named in the catalog as required extensions of the AP Studio Art course',
      },
    ],
    footnote:
      'Krista Johns is the school’s Director of Arts. She joined in 2007 as the Lower School art teacher, piloted TAB in the Lower School in 2011 and became Visual Art Director in 2022. Her view of why the choice-based approach works: "when you\'re creating work that\'s based on your own experiences and interests, and you\'re not comparing yourself to anyone next to you, you\'re more willing to try new things." The school does not name its CDE or Media Arts instructors. Two things are worth asking about on a tour. Media Arts is on the website and is an AP prerequisite, but it has no course entry in the 2026–27 catalog. AP Studio Art also asks for "Studio Arts I" and "Media Arts I," and neither is a course in the catalog. So ask which courses count for AP entry. No external visual-arts recognition (Scholastic Art & Writing or otherwise) could be found for any year.',
    photo: {
      src: '/arts/cannon-campbell-gallery.jpg',
      name: 'Campbell Gallery',
      caption:
        'Hung with student work from across the divisions. It is the foyer of the Cindric Performing Arts Center, so the art exhibition is the way into every concert and play.',
      credit: 'cannonschool.org — Arts Facilities',
    },
    sources: [
      { label: 'cannonschool.org — Visual Arts', url: CS_VISUAL },
      { label: 'Arts Facilities', url: CS_FACILITIES },
      { label: 'Artistic Visionaries', url: CS_VISIONARIES },
    ],
  },

  verdict: {
    headline:
      'An arts department that sets every arts course at an academic level — 24 courses all at honors or above, a two-year requirement, and a documented strategic mission.',
    subhead:
      'Theatre and music are strong in different ways. Theatre has earned outside recognition. Music’s strength lies in production, and the school does not publish outside honors for it.',
    holdsUp: [
      {
        label: 'The arts carry academic course levels',
        text: 'all 24 Upper School arts courses are Honors, AP or Advanced Topics — there is no regular-track arts course. On top of that, there is a two-year arts graduation requirement. You can see that in how the arts appear on a transcript. Only AP Studio Art and AT Art History add GPA weight; Honors adds none.',
      },
      {
        label: 'Theatre has earned outside recognition',
        text: 'fifteen Blumey finalist placements, five in each of 2023, 2025 and 2026, plus an every-year NCTC festival commitment.',
      },
      {
        label: 'Choice-based art is teacher-originated and 15 years deep',
        text: 'TAB was piloted in the Lower School in 2011 by the teacher who is now Director of Arts, then adopted upward once it worked. Upper School Studio-2D and 3D are choice-based classrooms too.',
      },
      {
        label: 'A design-engineering track inside the arts',
        text: 'CDE runs these across three levels: CAD · woodworking · metalworking · electronics · coding · textiles · 3D printing · laser cutting · CNC milling. That is the strongest single thing that sets the program apart.',
      },
      {
        label: 'A real production path for the non-performer',
        text: 'Music Technology I–III takes a beginner to a portfolio on Ableton Live and Logic Pro, supported by the new Texas Grace Audio Lab.',
      },
      {
        label: 'Access without a timetable conflict',
        text: 'the 7:30 a.m. Varsity ensembles let a student with a full AP schedule still sing in an auditioned 40-person chorus, and put 6th graders alongside 12th graders.',
      },
    ],
    ask: [
      'Media Arts is promoted on your website and named as an AP Studio Art prerequisite, but it has no entry in the course catalog. Is it currently offered, and which courses actually satisfy AP entry?',
      'Fifteen Blumey finalist placements in 2023, 2025 and 2026 but no win I could find — how many Blumey wins has the program had, and in which years?',
      'What are your NCTC results year by year? Participation is clearly annual, but no regional placement, state advancement or named award is published anywhere.',
      'Do music students audition for All-State, All-District or NCAIS honors ensembles, and how do they do? No selections or adjudicated ratings could be found — is that a gap in publishing or in the program?',
      'Who is the technical director for theatre? And how much of the lighting and control-room work do students genuinely run themselves?',
      'The 2022 arts mission and vision process — what actually changed as a result, in curriculum or extracurricular terms?',
      'Is the parent arts organization now "Parents at Cannon Create" or still CAFTA? Both names appear on your site.',
      'Varsity Chorus and Orchestra meet Monday, Wednesday and Friday before school. When does Varsity Band meet, and does any of it collide with athletics?',
    ],
    sources: [
      { label: 'cannonschool.org — Arts', url: CS_ARTS },
      { label: 'Artistic Visionaries', url: CS_VISIONARIES },
      {
        label: 'Verdict synthesized by the researcher from the sources cited on cards 1a–1d',
      },
    ],
  },
}
