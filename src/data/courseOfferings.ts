// The "Course Offerings" research area — three per-division cards (Lower /
// Middle / Upper School Courses) on the school detail page, replacing the
// generic prose renderer (see components/CourseOfferings.tsx).
//
// Recreates the design's `#courses` section using the app's own tokens
// (src/index.css): per-card department tabs driving a scrollable course list,
// AP/Post-AP tags in tag-accent and everything else in tag-outline, and a
// SOURCE row per division that respects the hide-sources toggle.
//
// Every course title is transcribed verbatim from that school's OWN published
// curriculum guide or division page, and every description is condensed from
// that school's own catalog prose — see the committed research files under
// source-material/course-offerings/<school>/ for the full hard data, source
// URLs, and per-school gap notes. Nothing here is inferred, averaged, or
// carried across schools.
//
// Divisions differ by school and are labeled with each school's OWN grade
// bands (PDS/Latin lead with TK, Country Day and Cannon with JK/JrK, Charlotte
// Christian puts Grade 5 in Middle School, Davidson Day starts Lower at K).
// A school that does not publish named courses for a division gets subject
// areas instead — that is the correct grain of published data, not a gap to
// paper over. `notPublished` records that honestly on the card.

/** One course row: title + optional short tag + one-sentence description. */
import {
  localized,
  indexOverlay,
  setOverlayIndex,
  overlayIndex,
  hasOverlay,
  type OverlayFile,
} from '../lib/localizeData.ts'

export type Course = {
  /** Course title, verbatim as the school publishes it. */
  title: string
  /**
   * Short qualifier shown beside the title. "AP" / "Post-AP" (and IB, which
   * Country Day genuinely offers) render in tag-accent; everything else —
   * grade bands, Honors, Semester, Year — renders in tag-outline.
   */
  tag?: string
  /** One sentence, condensed from the school's own catalog language. */
  description: string
}

/** One department tab within a division, and the courses behind it. */
export type Department = {
  /** Department name as published, used as the tab label. */
  name: string
  courses: Course[]
}

/** One division card: Lower, Middle, or Upper School. */
export type Division = {
  /** Card title, e.g. "Upper School Courses". */
  title: string
  /** Uppercase kicker showing this school's own grade band, e.g. "GRADES 9 – 12". */
  grades: string
  /** Collapsed-card teaser. Counts must match the data below. */
  teaser: string
  /** Citation for this division, shown in the SOURCE row. */
  source: string
  /** Deep-link URL for the citation, rendered as a clickable link. */
  sourceUrl?: string
  /**
   * Set when the school publishes subject areas rather than named courses for
   * this division. Rendered as an honest note above the list so a parent knows
   * the granularity is the school's choice, not missing research.
   *
   * This note rides ABOVE a real course list — a division with ZERO named
   * courses gets no card at all (omit the division from `divisions`), never an
   * empty card carrying only this note. The scope note belongs on a sibling
   * division's teaser instead. (Standing rule, 2026-08-16.)
   */
  notPublished?: string
  departments: Department[]
}

export type CourseOfferings = {
  /** Collapsed teaser for the section, and the muted count in the header. */
  divisions: Division[]
  /** Curriculum-guide vintage, e.g. "2025-26". Shown in the section header. */
  guideYear: string
}

/* ── Providence Day School ──────────────────────────────────────────────────
   2026-27 Upper and Middle School Course of Study PDFs (172 Upper School
   entries, 30 AP courses; 153 rows rendered). Re-sourced 2026-11-20 from the
   2025-26 editions (plan consistency; census in .claude/plans/consistency-data/
   pd-census.md). Lower School publishes four core curriculum areas
   plus Special Area Classes, not named courses. PDS does NOT offer IB — its
   second diploma is the school-designed Global Studies Diploma. */
const PROVIDENCE_DAY: CourseOfferings = {
  guideYear: '2026-27',
  divisions: [
    {
      title: 'Lower School Courses',
      grades: 'TK – Grade 5',
      teaser:
        'Four core curriculum areas plus 11 Special Area Classes — structured literacy from TK and Singapore Math from kindergarten.',
      source: "PDS Lower School curriculum & Global Education pages",
      sourceUrl: 'https://www.providenceday.org/academics/lower-school',
      notPublished:
        'Providence Day publishes four core curriculum areas and a Special Area Class list for TK–5, not named courses. It publishes no Lower School course-of-study guide.',
      departments: [
        {
          name: 'Core Curriculum',
          courses: [
            {
              title: 'Math',
              tag: 'TK–Gr 5',
              description:
                'Uses the concepts of Singapore Math, teaching the why and how behind concepts with bar modeling emphasized in Grades 2–5.',
            },
            {
              title: 'Language Arts',
              tag: 'TK–Gr 5',
              description:
                'A structured-literacy program beginning in TK, systematically fostering phonological awareness, phonics, fluency, vocabulary, and comprehension.',
            },
            {
              title: 'Science',
              tag: 'TK–Gr 5',
              description:
                'Uses inquiry-based methodology with open-ended challenges, empowering students to rely on their own reasoning rather than seeking teacher answers.',
            },
            {
              title: 'Social Studies',
              tag: 'TK–Gr 5',
              description:
                'Students explore identity and community from the TK Goes Global unit outward to Charlotte and the world, with each grade level having its own focus.',
            },
          ],
        },
        {
          name: 'World Language',
          courses: [
            {
              title: 'French, Spanish & Mandarin Exposure',
              tag: 'TK–Gr 1',
              description:
                'Students are exposed to French, Spanish, and Mandarin Chinese during their earliest years at Providence Day.',
            },
            {
              title: 'Selected Language of Study',
              tag: 'Gr 2–5',
              description:
                'By second grade one language is selected for the remaining four years of Lower School — the start of an 11-year journey toward proficiency.',
            },
          ],
        },
        {
          name: 'Special Area Classes',
          courses: [
            { title: 'Art', tag: 'TK–Gr 5', description: 'A Lower School special area class in visual art.' },
            { title: 'Music', tag: 'TK–Gr 5', description: 'A Lower School special area class in music.' },
            {
              title: 'Band, Orchestra & Chorus',
              tag: 'TK–Gr 5',
              description: 'Performing ensembles offered as Lower School special area classes.',
            },
            { title: 'Theatre', tag: 'TK–Gr 5', description: 'A Lower School special area class in theatre.' },
            {
              title: 'Physical Education',
              tag: 'TK–Gr 5',
              description: 'A Lower School special area class in physical education.',
            },
            {
              title: 'Science Lab',
              tag: 'TK–Gr 5',
              description: 'A dedicated Lower School science lab special area class.',
            },
            {
              title: 'Tech Tank',
              tag: 'TK–Gr 5',
              description: "Providence Day's Lower School technology special area class.",
            },
            {
              title: 'IDEAS',
              tag: 'TK–Gr 5',
              description: 'The Lower School strand of IDEAS@PDS, the school’s TK–12 innovation initiative.',
            },
            {
              title: 'Learning Loft',
              tag: 'TK–Gr 5',
              description: 'A Lower School special area class. The school does not describe it further.',
            },
            {
              title: 'Library',
              tag: 'TK–Gr 5',
              description: 'A Lower School library special area class.',
            },
          ],
        },
      ],
    },
    {
      title: 'Middle School Courses',
      grades: 'Grades 6 – 8',
      teaser:
        '72 courses across 7 departments — where math placement paths and the five-language world-language sequence begin. Shown here as 53 entries, with ensembles, art, acting, PE/Health and language levels grouped.',
      source: "PDS Middle School Course of Study '26–27",
      sourceUrl:
        'https://resources.finalsite.net/images/v1788362944/provday/qzrb4ef3hjjfokpysrzd/2026-2027MiddleSchoolCourseofStudy.pdf',
      departments: [
        {
          name: 'English',
          courses: [
            {
              title: 'English 6',
              tag: 'Gr 6',
              description:
                'Lays a foundation for effective communication through novels, poetry, short stories, and nonfiction, with paragraph structure and vocabulary in context.',
            },
            {
              title: 'English 7',
              tag: 'Gr 7',
              description:
                'Emphasizes written and verbal expression through literature, composition, and mechanics, introducing thesis statements and the formal research paper.',
            },
            {
              title: 'English 8',
              tag: 'Gr 8',
              description:
                'Students synthesize skills from English 6 and 7, writing analytical essays across genres and analyzing texts independently.',
            },
            {
              title: 'Creative Writing 6',
              tag: 'Semester',
              description:
                'Students write a personal narrative, short story, and poems as a community of writers.',
            },
            {
              title: 'World Myths and Legends',
              tag: 'Gr 6–7',
              description:
                'Myths and legends from six continents featuring King Arthur, Loki, Mulan, Beowulf, and Anansi.',
            },
            {
              title: 'Lights, Camera, Action: Literature through Movies',
              tag: 'Gr 7–8',
              description:
                'A writing-focused course using film to understand tone, imagery, and symbolism.',
            },
          ],
        },
        {
          name: 'Mathematics',
          courses: [
            {
              title: 'Mathematics 6',
              tag: 'Gr 6',
              description:
                'Built on seven foundational elements — number skills, measurement, geometry, patterns and functions, statistics and probability, logic, and algebra.',
            },
            {
              title: 'Math 7',
              tag: 'Gr 7',
              description:
                'Recurring practice on whole numbers, fractions, decimals, percent, ratios, proportions, powers and roots, equations, integers, and rational numbers.',
            },
            {
              title: 'Pre-Algebra 7 – Accelerated',
              tag: 'Accelerated',
              description:
                'Reinforces basic concepts as an introduction to algebra covering the number system, percents, and linear equations and inequalities.',
            },
            {
              title: 'Advanced Pre-Algebra',
              tag: 'Advanced',
              description:
                'Extends Pre-Algebra with rational number computation, equations and inequalities, linear functions, polynomials, and factoring.',
            },
            {
              title: 'Pre-Algebra 8',
              tag: 'Gr 8',
              description:
                'The traditional eighth-grade Pre-Algebra course covering the number system, percents, and linear equations and inequalities.',
            },
            {
              title: 'Algebra I-8 Accelerated',
              tag: 'Accelerated',
              description:
                'Foundation for the Upper School math sequence covering algebraic expressions, linear and quadratic equations, systems, factoring, and radicals.',
            },
            {
              title: 'Advanced Algebra I',
              tag: 'Advanced',
              description:
                'Similar to Algebra I Accelerated with more emphasis on proofs, applications, and mathematical reasoning, plus strong word-problem focus.',
            },
          ],
        },
        {
          name: 'Science',
          courses: [
            {
              title: 'Science 6',
              tag: 'Gr 6',
              description:
                'The first part of an integrated, inquiry-based sequence, with major units on properties of matter and organisms.',
            },
            {
              title: 'Science 7',
              tag: 'Gr 7',
              description:
                'The second part of the integrated sequence, with major units on weather and climate and on light and optics.',
            },
            {
              title: 'Science 8',
              tag: 'Gr 8',
              description:
                'The final part of the integrated sequence, with units on human body systems and electricity, energy, and alternative resources.',
            },
            {
              title: 'The Amazing Human Body',
              tag: 'Gr 6–7',
              description:
                'The main human body systems with lab specimens, models, microscopes, first aid, and CPR.',
            },
          ],
        },
        {
          name: 'History',
          courses: [
            {
              title: 'History 6',
              tag: 'Gr 6',
              description:
                'Focuses on selected cultures of the ancient and medieval world, stressing note taking, research, map reading, and cooperative learning.',
            },
            {
              title: 'U.S. History 7',
              tag: 'Gr 7',
              description:
                'An in-depth study of the formation and development of the United States from the Constitution to civil rights, relating past to present via current events.',
            },
            {
              title: 'Global Perspectives 8',
              tag: 'Gr 8',
              description:
                'Examines countries, landforms, resources, climates, peoples, cultures, religions, and governmental systems to build global awareness.',
            },
            {
              title: '“How does my brain work?”: A Middle School Introduction to Psychology',
              tag: 'Gr 7–8',
              description:
                'A student-driven look at how the brain shapes emotion, learning, and behavior, where small groups lead units they choose and each student ends with a research project.',
            },
            {
              title: 'Contemporary Global Issues',
              tag: 'Gr 7–8',
              description:
                'In-depth investigation of selected current events and their historical context.',
            },
          ],
        },
        {
          name: 'IDEAS@PDS',
          courses: [
            {
              title: 'Computer Applications',
              tag: 'Semester',
              description:
                'Digital and media literacy using the SIFT framework, keyboarding, and Google Sites portfolios.',
            },
            {
              title: 'Computer Programming',
              tag: 'Semester',
              description:
                "Interactive programming in MIT's Scratch to build animations, narratives, and games.",
            },
            {
              title: 'Robotics',
              tag: 'Semester',
              description:
                'Robot development and design using Lego Spike Prime and block-based programming.',
            },
            {
              title: 'Web Design',
              tag: 'Semester',
              description: 'HTML projects using a variety of publishing tools; requires Computer Applications.',
            },
            {
              title: 'Introduction to Engineering 6',
              tag: 'Gr 6',
              description: 'A hands-on STEM introduction for the budding scientist.',
            },
            {
              title: 'SPARK: Environmental Problem Solving by Design',
              tag: 'Gr 6–8',
              description:
                'Design thinking applied to environmental issues via the UN Sustainable Development Goals.',
            },
            {
              title: 'Broadcast Media',
              tag: 'Gr 7–8',
              description:
                'Television production across pre-production, production, and post-production.',
            },
            {
              title: 'Social Entrepreneurship: Incubation & Acceleration',
              tag: 'Gr 7–8',
              description: 'Innovation projects that combine subjects, run as short entrepreneurial sprints.',
            },
            {
              title: 'Engineering the Future',
              tag: 'Gr 7–8',
              description:
                'Labs and hands-on STEM activities benefiting the local and global community.',
            },
            {
              title: 'Introduction to Personal Finance',
              tag: 'Gr 8',
              description: 'Taxes, accounts, credit, investing, insurance, and budgeting.',
            },
          ],
        },
        {
          name: 'World Language',
          courses: [
            {
              title: 'Exploring Latin through Mythology',
              tag: 'Gr 6–8',
              description: 'A semester introduction to Latin through the myths of the classical world.',
            },
            { title: 'Latin 1', tag: 'Gr 7–12', description: 'The Upper School Latin I course, open from Grade 7.' },
            { title: 'Latin 2', tag: 'Gr 8–12', description: 'The Upper School Latin II course, open from Grade 8 after Latin 1 with a “B-” (80) or better.' },
            {
              title: 'Spanish 1–4',
              tag: 'Gr 6–8',
              description: 'A four-level Middle School Spanish sequence; levels 2+ require prerequisite approval.',
            },
            {
              title: 'French 1–4',
              tag: 'Gr 6–8',
              description: 'A four-level Middle School French sequence; levels 2+ require prerequisite approval.',
            },
            {
              title: 'Mandarin Chinese 1–4',
              tag: 'Gr 6–8',
              description: 'A four-level Middle School Mandarin sequence; levels 2+ require prerequisite approval.',
            },
            {
              title: 'German 1–3',
              tag: 'Gr 6–8',
              description: 'A three-level Middle School German sequence; levels 2+ require prerequisite approval.',
            },
          ],
        },
        {
          name: 'Fine Arts & PE',
          courses: [
            {
              title: 'Band 6 / Band 7–8',
              tag: 'Year',
              description: 'The Middle School band ensembles, split by grade band.',
            },
            {
              title: 'Chorus 6 / Chorus 7–8',
              tag: 'Year',
              description: 'The Middle School choral ensembles, split by grade band.',
            },
            {
              title: 'Orchestra 6 / Orchestra 7–8',
              tag: 'Year',
              description: 'The Middle School string ensembles, split by grade band.',
            },
            {
              title: 'Art 6 & Art Foundations',
              tag: 'Semester',
              description: 'Introductory Middle School visual art courses.',
            },
            {
              title: 'Introduction to Art and Design',
              tag: 'Semester',
              description: 'An introduction to the elements and principles of art and design.',
            },
            {
              title: 'Introduction to Painting',
              tag: 'Semester',
              description: 'An introductory Middle School painting course.',
            },
            {
              title: 'Introduction to Printmaking',
              tag: 'Semester',
              description: 'An introductory Middle School printmaking course.',
            },
            {
              title: 'Introduction to 3D Design',
              tag: 'Semester',
              description: 'An introductory Middle School three-dimensional design course.',
            },
            {
              title: 'Theatre 6',
              tag: 'Gr 6',
              description: 'The sixth-grade introduction to theatre arts.',
            },
            {
              title: 'Acting 1, Acting 2 & One Act Production Studio',
              tag: 'Semester',
              description: 'Three semester courses for Grades 7 and 8 — Intro to Acting & Improv, Training for Stage & Screen, and One Act Production Studio, which requires a theatre course or a past PDS production.',
            },
            {
              title: 'Middle School Stagecraft',
              tag: 'Semester',
              description: 'Technical theatre and stagecraft for Middle School students.',
            },
            {
              title: 'Communication Arts',
              tag: 'Gr 6–8',
              description: 'A Middle School course in communication and presentation.',
            },
            {
              title: 'Physical Education/Health 6, 7 & 8',
              tag: 'Required',
              description:
                'Weekly fitness-based exercise and sport skills plus health units on nutrition, substances, media influence, and human development.',
            },
            {
              title: 'Movement & Yoga',
              tag: 'Gr 8',
              description:
                'Dance, yoga, and mindfulness; does not replace the Grade 8 PE requirement.',
            },
          ],
        },
      ],
    },
    {
      title: 'Upper School Courses',
      grades: 'Grades 9 – 12',
      teaser:
        '172 catalogued courses across 11 departments — foundations through 30 AP courses and post-AP mathematics. Shown here as 153 entries, with the French, German, Spanish and Mandarin level sequences grouped.',
      source: "PDS Upper School Course of Study '26–27",
      sourceUrl:
        'https://resources.finalsite.net/images/v1788362356/provday/lefyqhx5ttu0r4ajnpha/2026-2027UpperSchoolCourseofStudy.pdf',
      departments: [
        {
          name: 'English',
          courses: [
            {
              title: 'English I',
              tag: 'Gr 9',
              description:
                'Ninth-graders read novels, short stories, and plays including Macbeth and The House on Mango Street, building analytical skills through essays, journals, and a research-based podcast project.',
            },
            {
              title: 'English II',
              tag: 'Gr 10',
              description:
                'Sophomore English focuses writing skills on American literature such as The Great Gatsby and Their Eyes Were Watching God.',
            },
            {
              title: 'Writing Seminar',
              tag: 'Semester',
              description:
                'A junior course in which student writing constitutes the text, emphasizing style, voice, and rhetorical organization.',
            },
            {
              title: 'Creative Writing',
              tag: 'Semester',
              description:
                'Students write original prose fiction and poetry in a workshop setting, inventing characters and plots while critiquing classmates’ work.',
            },
            {
              title: 'Creative Writing (Advanced)',
              tag: 'Advanced',
              description:
                'Builds on Creative Writing with more challenging reading, more complex poetry and prose, and stricter standards for writing and peer critique.',
            },
            {
              title: 'New Media Storytelling',
              tag: 'Semester',
              description:
                'Students examine storytelling strategies from news articles to Instagram reels and apply narrative methods across communication formats.',
            },
            {
              title: 'English Studies in Film: Philosophy in Film',
              tag: 'Semester',
              description:
                'Students pair film with classical philosophical texts to investigate good and evil, self, existence, and reality.',
            },
            {
              title: 'Detective and Crime Fiction',
              tag: 'Semester',
              description:
                'Students explore the detective and crime fiction genre from the 1800s to the present across short stories, drama, novels, film, and TV.',
            },
            {
              title: 'Global Literature: Women’s Voices',
              tag: 'Semester',
              description:
                'Students read short stories, poetry, novels, and non-fiction by and about women from Asia, the Caribbean, Africa, and Latin America, asking what issues affect women worldwide.',
            },
            {
              title: 'Graphic Novels',
              tag: 'Semester',
              description:
                'Students scrutinize long-form comics as global literature and design a multimedia work of literary analysis culminating in a student-organized comic-con.',
            },
            {
              title: 'Modern Dramatic Literature',
              tag: 'Semester',
              description:
                'A survey of modern drama from Ibsen to Ionesco exploring the loss of individualism, empathy, and meaningful communication through reader’s theater.',
            },
            {
              title: 'Shakespeare',
              tag: 'Semester',
              description:
                'Students study a broad sampling of plays, including The Merchant of Venice, Othello, The Tempest, Measure for Measure, and Richard III, reading them aloud and analyzing film versions.',
            },
            {
              title: 'War Literature (Advanced)',
              tag: 'Advanced',
              description:
                'Students study how veteran authors portray war, from the Thirty Years’ War through Afghanistan and Iraq, then write a project on a work of war literature they choose.',
            },
            {
              title: 'Latino American Literature',
              tag: 'Semester',
              description:
                'An introduction to Latino American literature and cultures in the U.S. from 1960 to the present, analyzing diaspora and border identities.',
            },
            {
              title: 'AP African American Studies',
              tag: 'AP',
              description:
                'An AP course that draws on literature, arts, political science, geography, and science to explore African American experience.',
            },
            {
              title: 'AP English Language and Composition',
              tag: 'AP',
              description:
                'College-level expository, analytical, and argumentative writing, with readings from non-fiction genres and a focus on rhetorical technique and logic.',
            },
            {
              title: 'AP English Literature and Composition',
              tag: 'AP',
              description:
                'Refines literary analysis through regularly taught novels such as Moby-Dick, Invisible Man, and Mrs. Dalloway, plus Dickinson, Frost, and Shakespeare, with an outside-reading list.',
            },
          ],
        },
        {
          name: 'History',
          courses: [
            {
              title: 'Global Civics: Government Structures and Economic Systems',
              tag: 'Gr 9',
              description:
                'Focuses on the roles and responsibilities of citizens from local to global perspectives, comparing American government and economic systems to others worldwide.',
            },
            {
              title: 'World History',
              tag: 'Year',
              description:
                'Fosters appreciation for cultural diversity through the geographical and thematic development of events from 600 CE to the Age of Globalization.',
            },
            {
              title: 'AP World History: Modern',
              tag: 'AP',
              description:
                'Surveys Afro-Eurasian and American societies from 1200 CE to the present around governance, innovation, culture, and human-environment interaction.',
            },
            {
              title: 'United States History',
              tag: 'Year',
              description:
                'A general survey from the European encounter of the Americas to the present, using role-playing simulations and primary-source analysis.',
            },
            {
              title: 'AP United States History',
              tag: 'AP',
              description:
                'A college-level course stressing historical thinking skills — causation, comparison, continuity and change — through critical national trends.',
            },
            {
              title: 'AP European History',
              tag: 'AP',
              description:
                'Investigates major events and ideas from the Renaissance to the present, developing history as an interpretive discipline through original sources.',
            },
            {
              title: 'AP U.S. Government and Politics',
              tag: 'AP',
              description:
                'Gives a critical perspective on American government via constitutional underpinnings, parties, institutions, and civil liberties, plus civic-engagement projects.',
            },
            {
              title: 'AP Human Geography',
              tag: 'AP',
              description:
                'Promotes global literacy through geographic study of population, political organization of space, land use, economic development, and urbanization.',
            },
            {
              title: 'AP Microeconomics',
              tag: 'AP',
              description:
                'Students gain thorough understanding of principles relating to consumers and producers, including supply/demand models and factor markets.',
            },
            {
              title: 'AP Macroeconomics',
              tag: 'AP',
              description:
                'Covers economic principles for the system as a whole — GDP, unemployment, inflation, aggregate demand and supply, and fiscal and monetary policy.',
            },
            {
              title: 'AP Psychology',
              tag: 'AP',
              description:
                'Covers research methods, neuroscience, development, sensation and perception, learning, memory, cognition, personality, and mental health.',
            },
            {
              title: 'Introduction to Psychology',
              tag: 'Semester',
              description:
                'A broad overview of psychology emphasizing everyday application, covering perspectives, research methods, identity, and positive psychology.',
            },
            {
              title: 'Comparative Government and Politics',
              tag: 'Semester',
              description:
                'Students study the governmental systems of the United Kingdom, Nigeria, China, Russia, Iran, and Mexico as case studies in diverse political structures.',
            },
            {
              title: 'Herstory: Women in Global History',
              tag: 'Semester',
              description:
                'Introduces the progression of gender roles and the history of women and gender worldwide over the last 1500 years using primary documents.',
            },
            {
              title: 'Legal Issues',
              tag: 'Semester',
              description:
                'Students explore what it means to think like a lawyer, applying legal case studies to real court cases and arguing as both lawyer and judge.',
            },
            {
              title: 'Economics of Development',
              tag: 'Semester',
              description:
                'Explores international trade, foreign exchange, foreign direct investment, and growth with focus on economic dependencies in Latin America.',
            },
            {
              title: 'Global Studies: Genocide',
              tag: 'Semester',
              description:
                'Introduces the Universal Declaration of Human Rights and investigates past and current genocides and human rights violations through case studies.',
            },
            {
              title: 'Global Studies: Latin America',
              tag: 'Semester',
              description:
                'A multi-disciplinary examination of regional trends and cultures, generating research-driven policy recommendations.',
            },
            {
              title: 'Global Studies: Comparative Religions',
              tag: 'Semester',
              description:
                'Enhances understanding of religions such as Christianity, Judaism, Islam, Hinduism, and Buddhism through primary and secondary readings and philosophical discussion.',
            },
            {
              title: 'Global Studies: Africa',
              tag: 'Semester',
              description:
                'A multi-disciplinary exploration of Sub-Saharan Africa with in-depth study of several countries, including South Africa, the DRC, Rwanda, and Nigeria.',
            },
            {
              title: 'Global Studies: Asia',
              tag: 'Semester',
              description:
                'A multi-disciplinary exploration of Asia with in-depth examinations of several countries, including China and the Koreas.',
            },
            {
              title: 'Global Studies: Middle East and North Africa',
              tag: 'Semester',
              description:
                'A multi-disciplinary examination of regional trends and cultures in the Middle East and North Africa through a historical lens.',
            },
            {
              title: 'Global Leadership',
              tag: 'Advanced',
              description:
                'Required for seniors in the Global Studies Diploma; aims to make students more effective global collaborators and leaders, with a research project and an exit interview.',
            },
          ],
        },
        {
          name: 'Mathematics',
          courses: [
            {
              title: 'Algebra I',
              tag: 'Year',
              description:
                'A first-year algebra course integrating algebra and physics concepts through data collection, symbolic rule-building, and real-world applications.',
            },
            {
              title: 'Geometry',
              tag: 'Year',
              description:
                'Students study points, lines, planes, triangles, polygons, circles, and solids, exploring congruence and similarity with ACT/SAT geometry content covered.',
            },
            {
              title: 'Geometry (Accelerated)',
              tag: 'Accelerated',
              description:
                'Teaches how mathematics develops from a postulate system using deductive reasoning, with mathematical proof, constructions, and coordinate geometry.',
            },
            {
              title: 'Geometry (Advanced)',
              tag: 'Advanced',
              description:
                'Develops direct and indirect proofs carefully and in depth across congruence, similarity, circles, and triangle trigonometry.',
            },
            {
              title: 'Algebra II',
              tag: 'Year',
              description:
                'Reviews Algebra I then covers polynomials, linear and quadratic equations, real and complex numbers, logarithms, graphing, inequalities, and functions.',
            },
            {
              title: 'Algebra II/Trigonometry (Accelerated)',
              tag: 'Accelerated',
              description:
                'Students study functions, graphing, rational exponents, polynomials, systems, sequences, series, logarithms, conic sections, and trigonometry.',
            },
            {
              title: 'Algebra II/Trigonometry (Advanced)',
              tag: 'Advanced',
              description:
                'Studies linear through trigonometric functions plus logic, set theory, and proof, seeking algebraic, graphical, numerical, and verbal treatments.',
            },
            {
              title: 'Precalculus',
              tag: 'Year',
              description:
                'Satisfies the four-year requirement via trigonometry and advanced algebraic topics viewed through personal finance, culminating in a personal budget.',
            },
            {
              title: 'Precalculus (Advanced)',
              tag: 'Advanced',
              description:
                'Covers trigonometry, logarithmic and exponential functions, induction, conics, complex numbers, polar coordinates, and limits to prepare for college calculus.',
            },
            {
              title: 'Analysis (Advanced)',
              tag: 'Advanced',
              description:
                'A thorough analysis of polynomial, rational, exponential, and logarithmic functions plus vectors and an introduction to limits and first derivatives.',
            },
            {
              title: 'Statistics',
              tag: 'Year',
              description:
                'An introductory course covering data collection, experimental design, descriptive and inferential statistics, and probability using applets and Excel.',
            },
            {
              title: 'Sports Analytics and Data Science',
              tag: 'Semester',
              description:
                'A math and IDEAS course that uses sports data to teach data collection, Excel, data visualization, and statistics, building up to predictive modeling and regression; requires Algebra II.',
            },
            {
              title: 'Calculus (Advanced)',
              tag: 'Advanced',
              description:
                'Introduces differential calculus concepts and applications, teaching students to evaluate limits and differentiate and integrate elementary functions.',
            },
            {
              title: 'AP Calculus AB',
              tag: 'AP',
              description:
                'Students learn to evaluate limits, differentiate, and integrate elementary functions, using a graphing calculator as an integral part of the course.',
            },
            {
              title: 'AP Calculus BC',
              tag: 'AP',
              description:
                'Covers AB content plus vector, polar, and parametric equations and the calculus of infinite series.',
            },
            {
              title: 'AP Statistics',
              tag: 'AP',
              description:
                'Students simulate probability distributions and analyze relationships between variables via correlation and regression using calculators and software.',
            },
            {
              title: 'Calculus III (Advanced)',
              tag: 'Post-AP',
              description:
                'Follows BC Calculus with multivariable and vector-valued functions, curvature, double and triple integrals, and vector analysis.',
            },
            {
              title: 'Linear Algebra (Advanced)',
              tag: 'Post-AP',
              description:
                'Moves into three- and n-dimensional space covering matrices, determinants, simultaneous linear equations, vector spaces, rank, inverses, and inner products.',
            },
            {
              title: 'Differential Equations (Advanced)',
              tag: 'Post-AP',
              description:
                'Students examine differential equations and their solutions, Laplace Transforms, linear and nonlinear systems, series methods, and Fourier Series.',
            },
          ],
        },
        {
          name: 'Science',
          courses: [
            {
              title: 'Physics I',
              tag: 'Required',
              description:
                'A modeling-based course in which students develop models for motion, forces, energy, and electrostatics using algebra to express quantitative relationships.',
            },
            {
              title: 'Physics I Accelerated',
              tag: 'Accelerated',
              description:
                'Moves faster than Physics I and uses more math, adding circular motion and waves.',
            },
            {
              title: 'Chemistry I',
              tag: 'Required',
              description:
                'Students build a foundation in matter, composition, periodicity, energy, and reactions, developing models to explain the structure of matter.',
            },
            {
              title: 'Chemistry I Accelerated',
              tag: 'Accelerated',
              description:
                'Covers Chemistry I topics at greater depth and pace, highly recommended for students considering AP sciences.',
            },
            {
              title: 'Biology I',
              tag: 'Required',
              description:
                'A college-preparatory course covering basic ecology, human anatomy and physiology, cell biology, and evolution with mammalian dissection.',
            },
            {
              title: 'Biology I Accelerated',
              tag: 'Accelerated',
              description:
                'Differs significantly in range, depth, pace, and longer-term guided-independent laboratory work, with dissection central.',
            },
            {
              title: 'Anatomy and Physiology',
              tag: 'Semester',
              description:
                'Students learn human anatomy and physiology while working in pairs on a semester-long cat dissection documented in portfolios.',
            },
            {
              title: 'Applied Sports Anatomy',
              tag: 'Gr 10–12',
              description:
                'Students learn the anatomy of key body regions, from the foot and ankle to the shoulder and hand, plus common sports injuries, recovery, and basic treatment methods.',
            },
            {
              title: 'Astronomy',
              tag: 'Semester',
              description:
                'Students study stars, galaxies, the solar system, and the composition, structure, and origins of the universe using astrolabs and sun spotters.',
            },
            {
              title: 'Bioethics/Biotechnology',
              tag: 'Gr 10–12',
              description:
                'A lab and case-study course using micropipettes, PCR, DNA isolation, and gel electrophoresis while weighing the ethics of transgenic organisms, genome privacy, and cloning.',
            },
            {
              title: 'Environmental Sustainability',
              tag: 'Semester',
              description:
                'A multidisciplinary exploration of sustainable development in urban planning, energy, water, and agriculture with hands-on work in Charger Gardens.',
            },
            {
              title: 'Forensic Science',
              tag: 'Gr 10–12',
              description:
                'Students apply fingerprint analysis, DNA profiling, and bloodstain pattern interpretation through labs, simulations, and case studies.',
            },
            {
              title: 'Microbiology',
              tag: 'Gr 10–12',
              description:
                'A hands-on introduction to bacteria and viruses, identifying environmental bacteria and discussing global topics such as antibiotic resistance.',
            },
            {
              title: 'Neuroscience',
              tag: 'Semester',
              description:
                'A hands-on introduction to how the nervous system works at the cellular and molecular level, with lab investigations that include two brief dissections.',
            },
            {
              title: 'STEM Research and Design',
              tag: 'Semester',
              description:
                'Students pursue original scientific research, choosing a topic, designing and conducting experiments, and presenting results.',
            },
            {
              title: 'AP Biology',
              tag: 'AP',
              description:
                'Follows the College Board syllabus around evolution, energetics, information storage, and systems interactions with double periods for college-level labs.',
            },
            {
              title: 'AP Chemistry',
              tag: 'AP',
              description:
                'In-depth study of atomic theory, chemical kinetics, thermodynamics, and equilibrium with double class periods for labs.',
            },
            {
              title: 'AP Environmental Science',
              tag: 'AP',
              description:
                'Provides principles to analyze natural and human-made environmental problems, synthesizing physics, chemistry, biology, geology, and economics.',
            },
            {
              title: 'AP Physics 1',
              tag: 'AP',
              description:
                'Students use algebra to study introductory college physics in labs, analyzing data and building models of motion, forces, energy, momentum, rotation, oscillations, and fluids.',
            },
            {
              title: 'AP Physics C',
              tag: 'AP',
              description:
                'Develops classical mechanics and electricity and magnetism concepts, meeting two periods daily for frequent laboratory activities.',
            },
          ],
        },
        {
          name: 'Computing & Innovation',
          courses: [
            {
              title: 'Architecture Design',
              tag: 'Semester',
              description:
                'Focuses on architectural design principles and Building Information Modeling using 3D CAD tools such as REVIT for floor plans, sections, and elevations.',
            },
            {
              title: 'Architecture II: Sustainable Design & LEED Fundamentals',
              tag: 'Semester',
              description:
                'A project-based course on green, high-performance building that prepares students to pursue the LEED Green Associate certification, ending in a Green Building Design Project; requires Architecture Design.',
            },
            {
              title: 'Computer-Aided Design with 3D Printing',
              tag: 'Semester',
              description:
                'An introduction to traditional mechanical drawing using CAD software plus 3D printing, isometric drawings, and full 3D modeling techniques.',
            },
            {
              title: 'Computer Programming with Python',
              tag: 'Semester',
              description:
                'Introduces programming in Python covering variables, data types, iteration, flow of control, functions, GUIs, and event-driven programming.',
            },
            {
              title: 'Advanced Data Structures in Java',
              tag: 'Post-AP',
              description:
                'For students who completed AP CS A, covering data abstraction and encapsulation including stacks, queues, linked lists, binary trees, and hash maps.',
            },
            {
              title: 'Game Development with Unity and C#',
              tag: 'Semester',
              description:
                'Students learn to develop video games from scratch using the C# language and Unity engine via the "Create with Code" curriculum.',
            },
            {
              title: 'iOS Programming with Swift',
              tag: 'Semester',
              description:
                'Students use Xcode and the iOS SDK to learn Swift and the Cocoa Touch frameworks, testing apps on their own mobile devices.',
            },
            {
              title: 'Physical Computing',
              tag: 'Semester',
              description:
                'Students engineer interactive systems with Arduinos and Raspberry Pis using buttons, sensors, displays, LEDs, motors, and wireless modules.',
            },
            {
              title: 'Robotics & Engineering 1',
              tag: 'Semester',
              description:
                'Explores robotics and engineering foundations and global issues in the field through hands-on problem solving and debate over ethical implications.',
            },
            {
              title: 'Robotics & Engineering 2',
              tag: 'Semester',
              description:
                'Building on Robotics & Engineering 1, students take on 2 or 3 real-world challenges, working with community partners to research and engineer a solution.',
            },
            {
              title: 'AP Computer Science A',
              tag: 'AP',
              description:
                'Follows the College Board syllabus in Java, emphasizing syntax, class structure, object-oriented methodologies, algorithms, and data structures.',
            },
            {
              title: 'AP Computer Science Principles',
              tag: 'AP',
              description:
                'Engages students in creative aspects of computer science using computational tools to analyze large data sets and draw conclusions from trends.',
            },
          ],
        },
        {
          name: 'Design & Entrepreneurship',
          courses: [
            {
              title: 'Broadcast Journalism',
              tag: 'Semester',
              description:
                'Students create and edit compelling stories in Adobe Premiere Pro, producing feature stories, interviews, sports, podcasts, and film challenges.',
            },
            {
              title: 'Introduction to Financial Analytics',
              tag: 'Semester',
              description:
                'Covers daily personal finance skills through advanced topics such as the difference between fundamental and technical analysis.',
            },
            {
              title: 'Social Entrepreneurship',
              tag: 'Gr 10–12',
              description:
                'A hands-on course guiding students to launch businesses that create social value, testing ideas quickly against customer and marketplace feedback.',
            },
            {
              title: 'STEM Research and Design',
              tag: 'Semester',
              description:
                'Students pursue original scientific research, designing and conducting experiments and presenting results; also carries Science credit.',
            },
            {
              title: 'Design & Entrepreneurship',
              tag: 'Semester',
              description:
                'Students cultivate design-thinking skills as a studio of designers and enterprise of entrepreneurs to address pressing issues facing students.',
            },
            {
              title: 'Advanced Entrepreneurship: Incubator to Accelerator',
              tag: 'Gr 12',
              description:
                'The senior capstone of the Diploma in Entrepreneurial Studies, where students test a market need, build a first working version of a product and give a formal business presentation.',
            },
            {
              title: 'AP Business with Personal Finance',
              tag: 'AP',
              description:
                'A year-long course for juniors and seniors covering entrepreneurship, marketing, finance, accounting, and management plus personal finance, with a chance to earn college credit and an employer-endorsed credential.',
            },
            {
              title: 'AI Literacy: Understanding and Navigating Artificial Intelligence',
              tag: 'Semester',
              description:
                'Students learn how machine learning works, how to judge and use AI in school and work, and how AI affects society; no prior experience is needed.',
            },
          ],
        },
        {
          name: 'World Language',
          courses: [
            {
              title: 'French / German / Spanish I–V',
              tag: 'Year',
              description:
                'Sequenced ACTFL-aligned courses progressing from Novice High through Intermediate Mid 2 proficiency across themes from family to health and storytelling.',
            },
            {
              title: 'French / German / Spanish 6',
              tag: 'Advanced',
              description:
                'Advanced courses promoting fluency and accuracy toward Intermediate High proficiency, exploring culture in contemporary and historical contexts.',
            },
            {
              title: 'Spanish 7 Advanced: Conversation and Culture',
              tag: 'Advanced',
              description:
                'Develops strong conversational skills and deeper appreciation of Hispanic culture through formal and colloquial language and contact with native speakers.',
            },
            {
              title: 'French 7 Advanced: Francophone Culture through Literature',
              tag: 'Advanced',
              description:
                'Improves proficiency and cultural awareness through francophone novels and graphic novels such as Oscar et la Dame Rose and Aya de Yopoungon.',
            },
            {
              title: 'French 7 Advanced: Francophone Culture through Movies',
              tag: 'Advanced',
              description:
                'Improves proficiency and cultural awareness through francophone films such as Bienvenue Chez les Ch’tis and Mariam.',
            },
            {
              title: 'AP French Language',
              tag: 'AP',
              description:
                'Prepares seniors for the AP French Language and Culture exam through argumentative essays and units built on authentic sources, from Global Challenges to Beauty and Aesthetics.',
            },
            {
              title: 'AP German',
              tag: 'AP',
              description:
                'Prepares students for the AP German Language Exam, with class held only in German and all materials from authentic sources; requires German 6 Advanced with an 87%.',
            },
            {
              title: 'AP Spanish Language',
              tag: 'AP',
              description:
                'Prepares seniors for the AP Spanish Language Exam by building all-around language skills, with Spanish-only classroom conversation.',
            },
            {
              title: 'Latin 1',
              tag: 'Year',
              description:
                'Familiarizes students with classical language acquisition through language, historical context, and Rome’s impact, covering daily life, gods, and heroes.',
            },
            {
              title: 'Latin 2',
              tag: 'Year',
              description:
                'Students read Latin stories set in ancient Rome, studying grammar concepts through themes of feasting, bathing, piracy, gladiators, and political unrest.',
            },
            {
              title: 'Latin 3',
              tag: 'Year',
              description:
                'Reviews grammar and introduces clauses, progressing to original, unadapted Latin through the prose of Caesar, Pliny, Livy, and Eutropius.',
            },
            {
              title: 'Latin 4 (Advanced)',
              tag: 'Advanced',
              description:
                'A literature course on the poetry and mythology of Catullus, Ovid, and Vergil, weighing how well each poet uses literary devices, meter, tone, and purpose.',
            },
            {
              title: 'Latin 5 (Advanced)',
              tag: 'Advanced',
              description:
                'A prose and poetry literature course with a project comparing texts on shared themes, reading Vergil, Pliny, Catullus, and Ovid alongside authors from outside the ancient Roman period.',
            },
            {
              title: 'AP Latin',
              tag: 'AP',
              description:
                'Presents the material and skills for the AP Latin Exam, analyzing text, recognizing literary devices, and citing underlying themes.',
            },
            {
              title: 'Mandarin Chinese 1–5',
              tag: 'Year',
              description:
                'Sequenced courses from Novice Mid to Intermediate Mid 1 proficiency across themes such as Greetings, Dining, Travel, and In the Restaurant.',
            },
            {
              title: 'Mandarin Chinese 6 (Advanced)',
              tag: 'Advanced',
              description:
                'Consolidates Intermediate Mid 2 abilities while exploring contemporary Chinese culture in educational, social, and technological contexts.',
            },
            {
              title: 'Mandarin Chinese 7 (Advanced)',
              tag: 'Advanced',
              description:
                'Continues Intermediate Mid 2 consolidation, exploring culture through Education, Festivals, Environmental Challenges, and Healthy Living.',
            },
            {
              title: 'AP Chinese Language and Culture',
              tag: 'AP',
              description:
                'Covers aural and oral skills, reading comprehension, grammar, and composition across the five goal areas, developing awareness of China’s global role.',
            },
          ],
        },
        {
          name: 'Visual Arts',
          courses: [
            {
              title: 'Foundations of Art and Design',
              tag: 'Prerequisite',
              description:
                'Students learn to communicate visually through elements and principles of aesthetic design, exploring drawing, painting, and 3D design.',
            },
            {
              title: 'Drawing',
              tag: 'Semester',
              description:
                'An introduction to drawing as visual investigation involving perspective, proportion, rendering, and expression across various techniques and media.',
            },
            {
              title: 'Painting',
              tag: 'Semester',
              description:
                'Provides a foundation of painting concepts and techniques with water-based and mixed media, brush technique, and basic color theory.',
            },
            {
              title: '3D Design',
              tag: 'Semester',
              description:
                'Focuses on three-dimensional elements and principles through figurative and non-figurative sculpture, assemblage, ceramics, and installation.',
            },
            {
              title: 'Photography',
              tag: 'Semester',
              description:
                'Students learn traditional black-and-white darkroom processes from film negatives plus digital color correction and manipulation in Adobe Photoshop.',
            },
            {
              title: 'Digital Media',
              tag: 'Semester',
              description:
                'Introduces Adobe Photoshop, InDesign, Illustrator, and Premiere Pro for print, video, and web projects including logo design and photo compositing.',
            },
            {
              title: 'Studio Art',
              tag: 'Semester',
              description:
                'For highly motivated students ready to work independently, practicing various media, art criticism, and an individual exploratory approach.',
            },
            {
              title: 'Understanding Art: A Contemporary Global View',
              tag: 'Semester',
              description:
                'Examines fine art across cultures with focus on Postmodern and Global Contemporary periods, emphasizing visual literacy.',
            },
            {
              title: 'Yearbook',
              tag: 'Year',
              description:
                'A collaborative course using Photoshop and InDesign to design and produce the school’s yearbook, developing graphic design and interview skills.',
            },
            {
              title: 'AP Art History',
              tag: 'AP',
              description:
                'From Paleolithic cave paintings to contemporary works, makes the serious art student aware of historical styles, movements, and individual artists.',
            },
            {
              title: 'AP Art and Design',
              tag: 'AP',
              description:
                'A year-long program of three portfolio courses — AP 2-D Art and Design, AP 3-D Art and Design, and AP Drawing — developing sustained investigation.',
            },
          ],
        },
        {
          name: 'Performing Arts',
          courses: [
            {
              title: 'Band',
              tag: 'Year',
              description:
                'Students explore, rehearse, and perform wind band repertoire in an ensemble setting, also performing at athletic events as pep band.',
            },
            {
              title: 'Chorus',
              tag: 'Year',
              description:
                'Students sing music representing a variety of genres in an ensemble, working for unified tone quality and intonation across contests and concerts.',
            },
            {
              title: 'Jazz Ensemble',
              tag: 'Audition',
              description:
                'Provides instruction in performing various jazz styles with practical preparation in improvisation, harmony, and chord/scale relationships.',
            },
            {
              title: 'Orchestra',
              tag: 'Year',
              description:
                'Offers instruction and performance on orchestral stringed instruments, mastering tone, intonation, technique, and interpretation.',
            },
            {
              title: 'Music Technology and Production',
              tag: 'Semester',
              description:
                'Students use music production software and recording equipment to learn multitrack recording, audio editing, and audio design; prior music experience is preferred.',
            },
            {
              title: 'Theatre I: Introduction to Performance',
              tag: 'Semester',
              description:
                'Introduces theatrical performance from the actor’s perspective through pantomime, improvisation, scene work, and contentless scenes.',
            },
            {
              title: 'Theatre II: Advanced Acting',
              tag: 'Semester',
              description:
                'Explores advanced techniques including Meisner and Stanislavski, musical theatre, text and character analysis, and audition technique.',
            },
            {
              title: 'Musical Theatre',
              tag: 'Semester',
              description:
                'Students build the singing, acting, and dancing skills of a musical theatre performer and study the genre’s history, ending in a final performance.',
            },
            {
              title: 'Theatre Around the World',
              tag: 'Semester',
              description:
                'Examines global theatrical traditions including Japanese Noh, Indian Kathakali, UK Pantomime, Italian Opera, and Brazilian Theatre of the Oppressed.',
            },
            {
              title: 'Theatrical Production and Design',
              tag: 'Semester',
              description:
                'Students explore costumes, stage makeup, props, and stage management, learning sewing, special-effect makeup, and prop building.',
            },
            {
              title: 'RE(ACT): Theatre and Social Change',
              tag: 'Semester',
              description:
                'Establishes dramatic performance as social change, studying Augusto Boal’s Theatre of the Oppressed and modern plays on world events.',
            },
            {
              title: 'Technical Theatre',
              tag: 'Semester',
              description:
                'A hands-on course in which students design and build scenery, paint backdrops, focus lighting, and create sound and special effects.',
            },
            {
              title: 'Honors Band',
              tag: 'Honors',
              description:
                'For seniors who completed three years of Upper School Band, meeting audition requirements and additional instructor-set requirements.',
            },
            {
              title: 'Honors Chorus',
              tag: 'Honors',
              description:
                'For seniors who completed three years of Upper School Chorus, meeting audition and additional course requirements.',
            },
            {
              title: 'Honors Jazz Ensemble',
              tag: 'Honors',
              description:
                'For seniors who completed three years of Upper School Band or Jazz Ensemble, meeting audition and additional requirements.',
            },
            {
              title: 'Honors Orchestra',
              tag: 'Honors',
              description:
                'For seniors who completed three years of Upper School Orchestra, meeting audition and additional requirements.',
            },
            {
              title: 'AP Music Theory',
              tag: 'AP',
              description:
                'Students study melody, harmony, texture, rhythm, form, and some history and style, entering with basic theory and notation skills.',
            },
          ],
        },
        {
          name: 'PE & Health',
          courses: [
            {
              title: 'Ninth Grade Health',
              tag: 'Required',
              description:
                'Empowers students to research, analyze, and set goals across six aspects of health: spiritual, mental, physical, intellectual, environmental, and social.',
            },
            {
              title: 'P.E. — Lifetime Wellness',
              tag: 'Gateway',
              description:
                'Students study fitness, health, and wellness concepts using heart rate monitors and fitness lab testing, culminating in a personal fitness program.',
            },
            {
              title: 'P.E. — Athletic Development',
              tag: 'Semester',
              description:
                'Emphasizes personal strength and movement enhancement through Olympic lifts, metabolic conditioning, plyometrics, agility, and core stability.',
            },
            {
              title: 'P.E. — Dancercise',
              tag: 'Semester',
              description:
                'Students learn techniques from jazz to hip hop while improving fitness; may be taken only once for a half unit of credit.',
            },
            {
              title: 'P.E. — Dancercise II',
              tag: 'Semester',
              description:
                'Advanced instruction in dance and hatha yoga with advanced jazz and ballet movements plus mindfulness exercises.',
            },
            {
              title: 'P.E. — Yoga and Mindfulness',
              tag: 'Semester',
              description:
                'Students gain understanding of yoga’s history and philosophy alongside daily practice of poses and vinyasas for mental and physical benefit.',
            },
            {
              title: 'P.E. — International Games',
              tag: 'Semester',
              description:
                'Combines core fitness components with the history and play of games from around the world such as Sepak Takraw, Floorball, and Gaelic Football.',
            },
          ],
        },
        {
          name: 'Teaching',
          courses: [
            {
              title: 'The Art and Science of Teaching',
              tag: 'Gr 11–12',
              description:
                'Students explore the teaching profession through child development, psychology of learning, instructional practices, and classroom management.',
            },
          ],
        },
      ],
    },
  ],
}

/* ── Charlotte Latin School ─────────────────────────────────────────────────
   Live Upper School course-offerings page (122 course posts, 13 departments,
   23 AP courses). Every Upper School title opens a click-to-open description
   post that a plain fetch does not return (found 2026-11-11, plan
   coursecensus; saved in the "Full Descriptions" source file). Middle School
   descriptions come from its page; Lower School publishes subject areas. */
const CHARLOTTE_LATIN: CourseOfferings = {
  guideYear: 'current listing',
  divisions: [
    {
      title: 'Lower School Courses',
      grades: 'TK – Grade 5',
      teaser:
        '11 subject areas across 3 groupings — structured literacy on six components, Spanish from TK, instrument choice in Grade 5.',
      source: 'Charlotte Latin Lower School curriculum page',
      sourceUrl: 'https://www.charlottelatin.org/academics/lower-school',
      notPublished:
        'Charlotte Latin publishes Lower School subject areas, not named courses.',
      departments: [
        {
          name: 'Core Academics',
          courses: [
            {
              title: 'Structured Literacy',
              tag: 'TK–Gr 5',
              description:
                'Built on six components: phonology, sound-symbol association, syllable, morphology, syntax, and semantics.',
            },
            {
              title: 'Mathematics',
              tag: 'TK–Gr 5',
              description: 'Taught through a concrete-pictorial-abstract progression.',
            },
            {
              title: 'Science',
              tag: 'TK–Gr 5',
              description: 'Inquiry-based investigations across the Lower School years.',
            },
            {
              title: 'History / Social Studies',
              tag: 'TK–Gr 5',
              description:
                'Students discover the story of the United States and the world from varied perspectives.',
            },
            {
              title: 'STEAM',
              tag: 'TK–Gr 2',
              description: 'Integrated STEAM instruction in the earliest grades.',
            },
          ],
        },
        {
          name: 'World Language',
          courses: [
            {
              title: 'Spanish',
              tag: 'TK–Gr 5',
              description:
                'Interpretive, interpersonal, and presentational modes developed via stories, songs, games, and movement.',
            },
          ],
        },
        {
          name: 'Arts, PE & Library',
          courses: [
            { title: 'Music', tag: 'TK–Gr 5', description: 'Music instruction from TK onward.' },
            { title: 'Art', tag: 'TK–Gr 5', description: 'Art instruction from TK onward.' },
            {
              title: 'Band / Strings / Choir',
              tag: 'Gr 5',
              description:
                'In Grade 5 students choose an instrument for Band or Strings, and they also take part in Choir.',
            },
            {
              title: 'Physical Education',
              tag: 'TK–Gr 5',
              description:
                'Lifelong wellness through team and individual sports and health education.',
            },
            {
              title: 'Library',
              tag: 'TK–Gr 5',
              description: 'Library instruction anchored by a 16,000-volume print collection.',
            },
          ],
        },
      ],
    },
    {
      title: 'Middle School Courses',
      grades: 'Grades 6 – 8',
      teaser:
        '23 courses with published descriptions across 5 departments — plus Fab Lab STEAM and the Speech & Debate on-ramp.',
      source: 'Charlotte Latin Middle School page',
      sourceUrl: 'https://www.charlottelatin.org/academics/middle-school',
      departments: [
        {
          name: 'English',
          courses: [
            {
              title: 'English 6',
              tag: 'Gr 6',
              description:
                'Students practice skills that help them develop as public speakers and confident readers and writers.',
            },
            {
              title: 'English 7',
              tag: 'Gr 7',
              description:
                'Designed to inspire a love of reading and help students develop into lifelong learners.',
            },
            {
              title: 'English 8',
              tag: 'Gr 8',
              description: 'Students develop as mature readers and confident writers.',
            },
          ],
        },
        {
          name: 'History',
          courses: [
            {
              title: 'History 6: Ancient World History & Culture',
              tag: 'Gr 6',
              description:
                'Examines ancient civilizations found in the Middle East, Africa, China, India, and Europe, and makes connections to current events.',
            },
            {
              title: 'History 7: A More Perfect Union',
              tag: 'Gr 7',
              description:
                'Covers English migrations and the transatlantic slave trade through Reconstruction.',
            },
            {
              title: 'History 8',
              tag: 'Gr 8',
              description:
                'Post-Civil War to modern day through the lens of five core ideals: equality, rights, liberty, opportunity, and democracy.',
            },
          ],
        },
        {
          name: 'Mathematics',
          courses: [
            {
              title: 'Math 6',
              tag: 'Gr 6',
              description:
                'Enhances students’ core math skills while strengthening their ability to think critically.',
            },
            {
              title: 'Pre-Algebra',
              tag: 'Gr 6–7',
              description: 'Builds a strong foundation for success in algebra.',
            },
            {
              title: 'Advanced Pre-Algebra',
              tag: 'Advanced',
              description: 'A bridge between concrete and abstract mathematical thinking.',
            },
            {
              title: 'Algebra IA',
              tag: 'Gr 8',
              description: 'The first year of a two-year sequence.',
            },
            {
              title: 'Algebra I',
              tag: 'Gr 8',
              description:
                'A full-year course covering foundational skills and deep conceptual understanding.',
            },
            {
              title: 'Advanced Algebra',
              tag: 'Advanced',
              description:
                'For students seeking an advanced and challenging mathematical experience.',
            },
          ],
        },
        {
          name: 'Science',
          courses: [
            {
              title: 'Science 6',
              tag: 'Gr 6',
              description:
                'Explores how the world is organized, across the living and non-living world.',
            },
            {
              title: 'Science 7',
              tag: 'Gr 7',
              description:
                'An integrated approach focusing on lab skills, introductory chemistry, and human biology.',
            },
            {
              title: 'Science 8',
              tag: 'Gr 8',
              description:
                'Uses the geologic timeline to explore space, geology, natural selection and evolution, and environmental science.',
            },
          ],
        },
        {
          name: 'World Languages',
          courses: [
            {
              title: 'Latin 7',
              tag: 'Gr 7',
              description:
                'A year-long introduction to Latin and to the history, myths and daily life of the people who spoke it; it is not a prerequisite for Latin I.',
            },
            {
              title: 'Latin I',
              tag: 'Gr 8',
              description: 'Latin I taught in Middle School, introducing elementary Latin vocabulary and grammar and simple Latin stories.',
            },
            { title: 'French 6', tag: 'Gr 6', description: 'The sixth-grade French course.' },
            { title: 'French 7', tag: 'Gr 7', description: 'The seventh-grade French course.' },
            {
              title: 'French I (MS)',
              tag: 'Gr 8',
              description: 'French I taught in Middle School, with tasks targeting the Novice High level of proficiency.',
            },
            { title: 'Spanish 6', tag: 'Gr 6', description: 'The sixth-grade Spanish course.' },
            { title: 'Spanish 7', tag: 'Gr 7', description: 'The seventh-grade Spanish course.' },
            {
              title: 'Spanish I (MS)',
              tag: 'Gr 8',
              description: 'Spanish I taught in Middle School, with tasks targeting the Novice High level of proficiency.',
            },
          ],
        },
        {
          name: 'Electives',
          courses: [
            {
              title: 'Art / Band / Concert Choir / Strings',
              tag: 'Gr 6',
              description: 'The Grade 6 elective slate; titles are published without descriptions.',
            },
            {
              title: 'Engineering',
              tag: 'Gr 6–8',
              description: 'An elective in Grades 6, 7 and 8; the school publishes the title without a description.',
            },
            {
              title: 'Computer Programming',
              tag: 'Gr 7–8',
              description: 'Added to the elective slate in Grades 7 and 8.',
            },
            {
              title: 'Drama',
              tag: 'Gr 7–8',
              description: 'Added to the elective slate in Grades 7 and 8.',
            },
            {
              title: 'Leadership Lab',
              tag: 'Gr 7–8',
              description: 'Added to the elective slate in Grades 7 and 8.',
            },
            {
              title: 'Speech and Debate',
              tag: 'Gr 7–8',
              description:
                'The Middle School on-ramp to Charlotte Latin’s Speech and Debate program.',
            },
          ],
        },
      ],
    },
    {
      title: 'Upper School Courses',
      grades: 'Grades 9 – 12',
      teaser:
        '122 courses across 13 departments — 23 AP courses on the school’s course-offerings page, Greek as a second language, and an MIT-network Fab Lab. Shown here as 105 entries: sequences such as French I–V share a row, Drama and Music share a tab, and Online Courses lists no course.',
      source: 'Charlotte Latin Upper School course offerings',
      sourceUrl: 'https://www.charlottelatin.org/academics/upper-school/course-offerings',
      departments: [
        {
          name: 'English',
          courses: [
            {
              title: 'World Literature',
              tag: 'Gr 9',
              description:
                'The ninth-grade entry point to the Upper School English sequence, surveying world literature.',
            },
            {
              title: 'Composition',
              tag: 'Gr 10',
              description:
                'Sophomore-year focus on composition and the mechanics of academic writing.',
            },
            {
              title: 'American Literature',
              tag: 'Gr 11',
              description: 'The junior-year survey of American literature.',
            },
            {
              title: 'American Literature (Honors)',
              tag: 'Honors',
              description: 'A chronological survey of American literature at the honors level.',
            },
            {
              title: 'English 12 AP: Literature and Composition',
              tag: 'AP',
              description: 'College-level literary analysis and composition for seniors.',
            },
            {
              title: 'Literature of War — Stories, Secrets, and Survival',
              tag: 'Elective',
              description: 'An English elective on the literature of war.',
            },
            {
              title: 'Horror & The Other in Western Literature',
              tag: 'Semester',
              description: 'A semester elective, open mainly to seniors, on horror and otherness in the Western canon.',
            },
            {
              title: 'From Book To Box Office',
              tag: 'Elective',
              description:
                'An English elective comparing literary works with their film adaptations.',
            },
            {
              title: 'Shakespeare and the Human Condition',
              tag: 'Semester',
              description:
                'A semester elective, open mainly to seniors, on Shakespeare’s treatment of the human condition.',
            },
            {
              title: 'Exploring Imaginary Worlds in Fantasy Literature',
              tag: 'Elective',
              description: 'An English elective on world-building in fantasy literature.',
            },
            {
              title: 'Early British Literature — Heroes, Myths, & Monsters',
              tag: 'Elective',
              description: 'An English elective on early British literature.',
            },
            {
              title: 'Visions of the Future',
              tag: 'Semester',
              description: 'A semester elective, open mainly to seniors, on dystopian fiction.',
            },
          ],
        },
        {
          name: 'History',
          courses: [
            { title: 'World History I', tag: 'Gr 9', description: 'The ninth-grade world history survey.' },
            {
              title: 'World History II',
              tag: 'Gr 10',
              description: 'The sophomore continuation of the world history sequence.',
            },
            {
              title: 'United States History',
              tag: 'Gr 11',
              description: 'The junior-year United States history survey.',
            },
            {
              title: 'United States History (AP)',
              tag: 'AP',
              description: 'College-level U.S. history.',
            },
            { title: 'European History (AP)', tag: 'AP', description: 'College-level European history.' },
            {
              title: 'United States Government and Politics (AP)',
              tag: 'AP',
              description: 'College-level American government and politics.',
            },
            {
              title: 'Comparative Government and Politics (AP)',
              tag: 'AP',
              description: 'College-level comparative government and politics.',
            },
            {
              title: 'Honors American Studies',
              tag: 'Honors',
              description:
                'An honors course that the school’s profile says is as demanding as AP U.S. History.',
            },
            {
              title: 'History of Music Seminar',
              tag: 'Semester',
              description: 'A semester seminar, with an honors option, on how music has influenced the course of history.',
            },
            {
              title: 'Strangers in a Common Land: Global Immigration and Migration',
              tag: 'Semester',
              description: 'A semester seminar, with an honors option, on global immigration and migration.',
            },
          ],
        },
        {
          name: 'Humanities & Social Sciences',
          courses: [
            {
              title: 'Economics (AP)',
              tag: 'AP',
              description:
                'College-level economics covering both macroeconomics and microeconomics.',
            },
            { title: 'Psychology (AP)', tag: 'AP', description: 'College-level psychology.' },
            {
              title: 'Philosophy: The Love of Wisdom',
              tag: 'Honors',
              description: 'An honors introduction to philosophical inquiry.',
            },
            {
              title: 'Defining Moments: The Civil Rights Movement',
              tag: 'Semester',
              description: 'A semester elective on the Civil Rights Movement.',
            },
          ],
        },
        {
          name: 'Mathematics',
          courses: [
            { title: 'Algebra I', tag: 'Year', description: 'The first-year algebra course.' },
            { title: 'Algebra IB', tag: 'Year', description: 'A second entry point in the algebra sequence.' },
            { title: 'Geometry', tag: 'Year', description: 'The standard geometry course.' },
            { title: 'Geometry (Honors)', tag: 'Honors', description: 'Geometry at honors depth, with added topics from logic, symbolic logic and transformational geometry.' },
            {
              title: 'Algebra II/Trigonometry',
              tag: 'Year',
              description: 'Second-year algebra combined with trigonometry.',
            },
            {
              title: 'Algebra II/Trigonometry (Honors)',
              tag: 'Honors',
              description: 'The Algebra II/Trigonometry sequence at honors level.',
            },
            {
              title: 'Advanced Functions and Trigonometry',
              tag: 'Year',
              description: 'Advanced work in functions and trigonometry.',
            },
            { title: 'Pre-Calculus', tag: 'Year', description: 'The standard pre-calculus course.' },
            {
              title: 'Pre-Calculus (Honors)',
              tag: 'Honors',
              description: 'Pre-calculus at honors depth, for students with very strong math ability.',
            },
            { title: 'Calculus', tag: 'Year', description: 'A non-AP calculus course.' },
            {
              title: 'Mathematics of Social Choice and Management Science',
              tag: 'Honors',
              description:
                'An honors course applying mathematics to social choice and management science.',
            },
            {
              title: 'Introduction to Probability and Statistics',
              tag: 'Honors',
              description: 'An honors introduction to probability and statistics.',
            },
            {
              title: 'Data Analytics: How Do They Know?',
              tag: 'Honors',
              description: 'An honors course in data analytics.',
            },
            { title: 'Statistics (AP)', tag: 'AP', description: 'College-level statistics.' },
            {
              title: 'Calculus (AP-AB)',
              tag: 'AP',
              description: 'College-level differential and integral calculus, AB syllabus.',
            },
            { title: 'Calculus (AP-BC)', tag: 'AP', description: 'College-level calculus, BC syllabus.' },
          ],
        },
        {
          name: 'Science',
          courses: [
            {
              title: 'Conceptual Physics',
              tag: 'Gr 9',
              description: 'The ninth-grade physics-first entry to the science sequence.',
            },
            {
              title: 'Advanced Conceptual Physics',
              tag: 'Advanced',
              description: 'Conceptual Physics at accelerated pace and depth.',
            },
            { title: 'Chemistry', tag: 'Gr 10', description: 'The sophomore-year chemistry course.' },
            {
              title: 'Chemistry (Honors)',
              tag: 'Honors',
              description: 'Chemistry at honors pace and depth.',
            },
            {
              title: 'Chemistry II (AP)',
              tag: 'AP',
              description: 'Second-year chemistry at the level of a first-year college general chemistry course.',
            },
            { title: 'Biology', tag: 'Gr 11', description: 'The junior-year biology course.' },
            { title: 'Biology (Honors)', tag: 'Honors', description: 'Biology at honors pace and depth.' },
            { title: 'Biology (AP)', tag: 'AP', description: 'College-level biology.' },
            {
              title: 'Environmental Science (AP)',
              tag: 'AP',
              description: 'College-level environmental science.',
            },
            {
              title: 'Physics (Honors)',
              tag: 'Honors',
              description: 'Honors-level physics beyond the ninth-grade course.',
            },
            {
              title: 'Physics C (Mechanics) (AP)',
              tag: 'AP',
              description: 'Calculus-based college physics in mechanics.',
            },
            {
              title: 'Physics C (Mechanics and E&M) (AP)',
              tag: 'AP',
              description:
                'Calculus-based college physics in mechanics and electricity and magnetism.',
            },
            { title: 'Astronomy', tag: 'Elective', description: 'An elective course in astronomy.' },
            { title: 'Genetics', tag: 'Elective', description: 'An elective course in genetics.' },
            {
              title: 'Human Anatomy and Physiology',
              tag: 'Elective',
              description: 'An elective course in human anatomy and physiology.',
            },
            {
              title: 'Science of Medicine',
              tag: 'Elective',
              description: 'An elective course on the science underpinning medicine.',
            },
          ],
        },
        {
          name: 'World Languages',
          courses: [
            { title: 'French I–V', tag: 'Year', description: 'A five-level French sequence.' },
            {
              title: 'French III/IV Honors',
              tag: 'Honors',
              description: 'Honors-level French at the third and fourth years.',
            },
            {
              title: 'French Language & Culture (AP)',
              tag: 'AP',
              description: 'College-level French language and culture.',
            },
            {
              title: 'Spanish I, 1B, II, III, IV, V',
              tag: 'Year',
              description:
                'The Spanish sequence, with V split into Contemporary Issues of the Hispanic World and Composition and Conversation.',
            },
            {
              title: 'Spanish III/IV Honors',
              tag: 'Honors',
              description: 'Honors-level Spanish at the third and fourth years.',
            },
            {
              title: 'Spanish Language and Culture (AP)',
              tag: 'AP',
              description: 'College-level Spanish language and culture.',
            },
            {
              title: 'Spanish Literature and Culture (AP)',
              tag: 'AP',
              description: 'College-level Spanish literature and culture.',
            },
            { title: 'Latin I–V', tag: 'Year', description: 'A five-level Latin sequence.' },
            {
              title: 'Latin III Honors / Latin IV (Honors)',
              tag: 'Honors',
              description: 'Honors-level Latin.',
            },
            { title: 'Latin V (AP)', tag: 'AP', description: 'College-level Latin.' },
            {
              title: 'Greek III (Honors)',
              tag: 'Honors',
              description:
                'Honors Greek; per the school’s profile Greek may only be taken as a second world language.',
            },
            {
              title: 'Greek IV (Honors)',
              tag: 'Honors',
              description: 'The fourth-year honors Greek course.',
            },
          ],
        },
        {
          name: 'Innovation & Design',
          courses: [
            { title: 'Engineering I', tag: 'Semester', description: 'The introductory engineering course.' },
            { title: 'Engineering II', tag: 'Semester', description: 'The second engineering course, focused on electronics and microcontrollers.' },
            {
              title: 'Introduction to Civil Engineering',
              tag: 'Elective',
              description: 'An introduction to civil engineering.',
            },
            {
              title: 'Engineering in Motion: How to Make Things Move',
              tag: 'Elective',
              description: 'An engineering elective on mechanisms and motion.',
            },
            {
              title: 'Advanced Topics in Engineering',
              tag: 'Advanced',
              description: 'Advanced engineering topics.',
            },
            {
              title: 'Entrepreneurship and Global Marketplace Leadership',
              tag: 'Elective',
              description: 'Entrepreneurship and leadership in the global marketplace.',
            },
            {
              title: 'Digital Design and Web Development',
              tag: 'Elective',
              description: 'Digital design and web development.',
            },
            {
              title: 'Cybersecurity 1: Networking Fundamentals (AP)',
              tag: 'AP',
              description: 'Networking fundamentals and cybersecurity.',
            },
            {
              title: 'Computer Science Principles (AP)',
              tag: 'AP',
              description: 'College-level foundational computer science.',
            },
            {
              title: 'Computer Science A (AP)',
              tag: 'AP',
              description: 'College-level object-oriented programming.',
            },
            {
              title: 'App Design/Game Design',
              tag: 'Elective',
              description: 'Application and game design.',
            },
            {
              title: 'Java Data Structures',
              tag: 'Honors',
              description: 'Honors-level data structures in Java.',
            },
          ],
        },
        {
          name: 'Communications & Global Leadership',
          courses: [
            {
              title: 'Introduction to Speech and Debate',
              tag: 'Elective',
              description:
                'The entry course into Charlotte Latin’s speech and debate program.',
            },
            { title: 'Advanced Debate', tag: 'Advanced', description: 'Advanced competitive debate.' },
            { title: 'Advanced Speech', tag: 'Advanced', description: 'Advanced competitive speech.' },
            {
              title: 'Communications and Twenty-First Century Journalism',
              tag: 'Elective',
              description: 'Communications and contemporary journalism.',
            },
            {
              title: 'Leadership and Social Responsibility',
              tag: 'Elective',
              description: 'Leadership paired with social responsibility.',
            },
            {
              title: 'Leadership for the Twenty-First Century',
              tag: 'Elective',
              description: 'Contemporary leadership studies.',
            },
            { title: 'Yearbook', tag: 'Year', description: 'Production of the school yearbook.' },
            {
              title: 'Student Internship Program',
              tag: 'Elective',
              description: 'A credit-bearing student internship placement.',
            },
          ],
        },
        {
          name: 'Performing Arts',
          courses: [
            { title: 'Acting', tag: 'Elective', description: 'The foundational acting course.' },
            { title: 'Film Acting', tag: 'Elective', description: 'Acting technique for the camera.' },
            {
              title: 'Stagecraft I',
              tag: 'Elective',
              description: 'An introductory technical theatre course.',
            },
            {
              title: 'Stagecraft II',
              tag: 'Elective',
              description: 'A technical theatre course covering different topics from Stagecraft I; the two need not be taken in order.',
            },
            { title: 'Advanced Design', tag: 'Advanced', description: 'Advanced theatrical design.' },
            {
              title: 'After-School Theater and Stagecraft',
              tag: 'Elective',
              description: 'After-school theatre production and stagecraft.',
            },
            { title: 'Band', tag: 'Year', description: 'The Upper School band ensemble.' },
            { title: 'Concert Choir', tag: 'Year', description: 'The Upper School choral ensemble.' },
            { title: 'Orchestra', tag: 'Year', description: 'The Upper School orchestral ensemble.' },
            {
              title: 'Music Theory I',
              tag: 'Elective',
              description: 'The introductory music theory course.',
            },
            { title: 'Music Theory AP', tag: 'AP', description: 'College-level music theory.' },
          ],
        },
        {
          name: 'Visual Arts',
          courses: [
            {
              title: 'Art Studio I–IV',
              tag: 'Elective',
              description: 'A four-level studio art sequence.',
            },
            { title: 'Photography', tag: 'Elective', description: 'The photography course.' },
          ],
        },
        {
          name: 'Physical Education',
          courses: [
            {
              title: 'Physical Education/Health',
              tag: 'Required',
              description:
                'The Upper School physical education and health requirement; half can be waived by playing on or managing a school team, or by dancing in an approved musical.',
            },
            {
              title: 'Introduction to Sports Medicine',
              tag: 'Elective',
              description: 'An introduction to sports medicine.',
            },
          ],
        },
      ],
    },
  ],
}

/* ── Charlotte Country Day School ───────────────────────────────────────────
   2026-27 Upper School Academic Policies and Course Guide (120 index lines, 25
   AP titles, 18 IB courses). The only school here that offers BOTH AP and IB —
   the first independent school in North Carolina with the IB Diploma
   Programme, so IB tags are real, not carried over. Middle School is published
   as subjects by grade, with named courses mostly in mathematics; Lower School
   publishes ten subject areas. */
const CHARLOTTE_COUNTRY_DAY: CourseOfferings = {
  guideYear: '2026-27',
  divisions: [
    {
      title: 'Lower School Courses',
      grades: 'JK – Grade 4',
      teaser:
        '10 subject areas — both French and Spanish from JK, a Design Lab, and a Grade 4 Exhibition research capstone.',
      source: 'Country Day Lower School curriculum pages',
      sourceUrl: 'https://www.charlottecountryday.org/cd-education/lower-school/ls-curriculum',
      notPublished:
        'Charlotte Country Day publishes ten Lower School subject areas, described narratively per grade, rather than named courses. It publishes no Lower School course catalog.',
      departments: [
        {
          name: 'Core Academics',
          courses: [
            {
              title: 'Units of Inquiry',
              tag: 'JK',
              description:
                'Intentionally weave together literacy, math, science, and social studies instruction.',
            },
            {
              title: 'Language Arts / Literacy',
              tag: 'JK–Gr 4',
              description:
                'Focuses on the Five Pillars of Reading — phonics, phonological awareness, fluency, vocabulary, and comprehension — embedded throughout the day.',
            },
            {
              title: 'Mathematics',
              tag: 'JK–Gr 4',
              description:
                'Develops number sense, spatial awareness, and math language through active exploration and hands-on games, building toward harder problem solving.',
            },
            {
              title: 'Science',
              tag: 'JK–Gr 4',
              description:
                'Hands-on investigation via the scientific method across physical, life, and earth sciences — from seasonal change in JK to the solar system by Grade 4.',
            },
            {
              title: 'Social Studies',
              tag: 'JK–Gr 4',
              description:
                'Examines people in relation to their past, present, and future, their environment, and their society.',
            },
          ],
        },
        {
          name: 'Modern Languages',
          courses: [
            {
              title: 'French & Spanish',
              tag: 'JK–Gr 4',
              description:
                'Students are exposed to both French and Spanish from JK through Grade 1, then choose one in Grade 2, building the four language skills plus basic writing by Grade 4.',
            },
          ],
        },
        {
          name: 'Arts, PE & Design',
          courses: [
            {
              title: 'Fine Arts (Art, Music, Drama)',
              tag: 'Weekly',
              description:
                'Weekly immersion in art, music, and drama to instill a love of the arts and build design-thinking skills.',
            },
            {
              title: 'Physical Education',
              tag: 'Daily',
              description:
                'A daily opportunity to move, play, and learn, developing gross motor, body control, and spatial awareness skills.',
            },
            {
              title: 'Design Lab',
              tag: 'JK–Gr 4',
              description:
                'Engineering, coding, robotics, 3D printing, and multi-media design used to solve design problems collaboratively.',
            },
            {
              title: 'Library / Information Literacy',
              tag: 'JK–Gr 4',
              description:
                'Supports a growing love of reading and builds toward the full research cycle, applied in the Grade 4 Exhibition project.',
            },
          ],
        },
      ],
    },
    {
      title: 'Middle School Courses',
      grades: 'Grades 5 – 8',
      teaser:
        'Eight math courses, up to Honors Geometry in Grade 8, plus grade-level subjects in five other areas.',
      source: 'Country Day Middle School curriculum pages',
      sourceUrl: 'https://www.charlottecountryday.org/cd-education/middle-school/ms-curriculum',
      notPublished:
        'Country Day describes its Middle School grade by grade, mostly as subjects rather than named courses, except in math. It publishes no Middle School course catalog.',
      departments: [
        {
          name: 'Mathematics',
          courses: [
            {
              title: 'Mathematics',
              tag: 'Gr 5',
              description:
                'Whole numbers, decimals, fractions, percents, polygons and the coordinate plane, applied to multi-step, real-world problems.',
            },
            {
              title: 'Mathematics',
              tag: 'Gr 6',
              description:
                'Number operations, algebraic expressions and equations, ratios, data, statistics and probability.',
            },
            {
              title: 'Honors Pre-Algebra',
              tag: 'Honors · Gr 6–7',
              description:
                'The Pre-Algebra topics in greater depth and at a faster pace.',
            },
            {
              title: 'Pre-Algebra',
              tag: 'Gr 7',
              description:
                'Fractions, exponents, inequalities, proportions, percents, geometry, probability and statistics, leading to solving and graphing linear equations.',
            },
            {
              title: 'Honors Algebra',
              tag: 'Honors · Gr 7–8',
              description:
                'The Algebra topics in greater depth and at a faster pace.',
            },
            {
              title: 'Honors Geometry',
              tag: 'Honors · Gr 8',
              description:
                'Proofs, congruent and similar figures, right triangles, trigonometry, circles, area and volume, and coordinate geometry.',
            },
            {
              title: 'Algebra 8A',
              tag: 'Gr 8',
              description:
                'Core algebra topics at a deliberate pace, from equations to introductory quadratics, preparing students for Algebra 1.',
            },
            {
              title: 'Algebra',
              tag: 'Gr 8',
              description:
                'Linear equations and functions, systems, exponents, polynomials, factoring, quadratic equations, radicals and data analysis.',
            },
          ],
        },
        {
          name: 'English & Social Studies',
          courses: [
            {
              title: 'Language Arts',
              tag: 'Gr 5',
              description:
                'Nonfiction, fiction and poetry, with writing workshop, independent reading, grammar and vocabulary.',
            },
            {
              title: 'Social Studies',
              tag: 'Gr 5',
              description:
                'U.S. history from Indigenous peoples and the Age of Exploration through the Civil War and Reconstruction, using primary and secondary sources.',
            },
            {
              title: 'Language Arts',
              tag: 'Gr 6',
              description:
                'Literature and poetry on leadership, culture and the human experience, with memoir and other writing.',
            },
            {
              title: 'Social Studies',
              tag: 'Gr 6',
              description:
                'Ancient civilizations, including Mesopotamia, Egypt, India, Greece, Rome, Mesoamerica and West African empires.',
            },
            {
              title: 'English',
              tag: 'Gr 7',
              description:
                'Novels, short stories and poetry on identity, responsibility, technology and society, with analytical and creative writing.',
            },
            {
              title: 'World Geography',
              tag: 'Gr 7',
              description:
                'The five themes of geography applied to regions of the world, with an introduction to global organizations such as the United Nations.',
            },
            {
              title: 'English',
              tag: 'Gr 8',
              description:
                'Close reading of challenging texts, and analytical and creative writing with careful revision.',
            },
            {
              title: 'History',
              tag: 'Gr 8',
              description:
                'How the United States has changed, from Reconstruction and immigration through World War II, the Civil Rights Movement and Watergate.',
            },
          ],
        },
        {
          name: 'Science',
          courses: [
            {
              title: 'Science',
              tag: 'Gr 5',
              description:
                'Hands-on investigations of the water cycle, matter, electricity, living things and flight, using the engineering design process.',
            },
            {
              title: 'Science',
              tag: 'Gr 6',
              description:
                'Astronomy and geology, using the scientific method and the engineering design process.',
            },
            {
              title: 'Science',
              tag: 'Gr 7',
              description:
                'Life and physical science through the human body, including cells, genetics, energy, chemistry and waves, with the engineering design process.',
            },
            {
              title: 'Science',
              tag: 'Gr 8',
              description:
                'Environmental science, including biodiversity, water and air pollution, waste, climate change and population ecology.',
            },
          ],
        },
        {
          name: 'Modern & Classical Languages',
          courses: [
            {
              title: 'Spanish',
              tag: 'Gr 5–8',
              description:
                'Listening, speaking, reading and writing through conversation, stories, authentic materials and projects.',
            },
            {
              title: 'French',
              tag: 'Gr 5–8',
              description:
                'Themed units build listening, speaking, reading and writing, with music and stories in Grades 5 and 6 and more independent conversation by Grade 8.',
            },
            {
              title: 'Latin I',
              tag: 'Gr 7–8',
              description:
                'A two-year course in Latin language and culture; students switch from French or Spanish, or qualify to take both.',
            },
          ],
        },
        {
          name: 'Fine Arts',
          courses: [
            {
              title: 'Visual Art',
              tag: 'Gr 5–8',
              description:
                'A year-long course in Grades 5 and 6, and one of five arts students may choose for Grades 7 and 8.',
            },
            {
              title: 'Band',
              tag: 'Gr 5–8',
              description:
                'All fifth graders try it for a trimester; students may then choose it in Grade 6, and again for Grades 7 and 8.',
            },
            {
              title: 'Choir',
              tag: 'Gr 5–8',
              description:
                'Every fifth grader sings in it for a trimester. It is one of three music groups to pick from in Grade 6, and one of five arts for Grades 7 and 8.',
            },
            {
              title: 'Orchestra',
              tag: 'Gr 5–8',
              description:
                'Fifth graders spend one trimester in it. Sixth graders can make it their music group for the year, and older students can choose it for Grades 7 and 8.',
            },
            {
              title: 'Drama',
              tag: 'Gr 5–8',
              description:
                'All students take it for the full year in Grades 5 and 6. In Grades 7 and 8 it is one of the five arts they can focus on.',
            },
            {
              title: 'General Music',
              tag: 'From Gr 5',
              description:
                'Students sing and play melodies, rhythms and chords on a variety of instruments.',
            },
          ],
        },
        {
          name: 'PE, Health & Advisory',
          courses: [
            {
              title: 'Physical Education',
              tag: 'Daily',
              description:
                'Daily classes in fitness and a variety of sports; eighth graders choose activities that fit their interests.',
            },
            {
              title: 'Health',
              tag: 'Gr 5',
              description:
                'Human growth and development, and healthy relationships with friends and trusted adults.',
            },
            {
              title: 'Health',
              tag: 'Gr 6',
              description:
                'Nutrition and how the body uses energy from food, with team-building activities in the spring.',
            },
            {
              title: 'Health',
              tag: 'Gr 7',
              description:
                'Identity, stress management, coping skills, mental well-being and responsible decision-making.',
            },
            {
              title: 'Health',
              tag: 'Gr 8',
              description:
                'Human growth and development, and responsible decision-making.',
            },
            {
              title: 'Counseling',
              tag: 'Gr 5',
              description:
                'Monthly classes on naming emotions, setting goals, managing stress and solving conflicts.',
            },
            {
              title: 'Counseling',
              tag: 'Gr 6',
              description:
                'Monthly classes on healthy choices, resisting peer pressure, goal setting and clear communication.',
            },
            {
              title: 'Library Program',
              tag: 'Gr 5–8',
              description:
                'Independent reading, research and digital literacy, taught with classroom teachers.',
            },
            {
              title: 'The Advisory Program',
              tag: 'Gr 5–8',
              description:
                'A small group that meets daily with an advisor, who mentors each student and keeps in touch with the family.',
            },
          ],
        },
      ],
    },
    {
      title: 'Upper School Courses',
      grades: 'Grades 9 – 12',
      teaser:
        '120 course lines across 9 departments in the guide’s index — 25 AP courses AND 18 IB courses plus the full IB Diploma core. That is the 2026–27 guide; the 2026–27 profile counts 26 AP courses, adding AP Comparative Government. Shown here as 125 entries, including four courses the guide describes but does not index.',
      source: "Country Day Upper School Course Guide '26–27",
      sourceUrl:
        'https://www.charlottecountryday.org/fs/resource-manager/view/e9b6fbf5-c35e-4f7a-8b64-2c6cc747fb84',
      departments: [
        {
          name: 'English',
          courses: [
            {
              title: 'English 9: Foundations in English',
              tag: 'Gr 9',
              description:
                'First of a two-year foundations sequence, introducing advanced literary study through argument-building and examination of poetry, short stories, and longer texts.',
            },
            {
              title: 'English 10: Foundations in English II: The Individual in Society',
              tag: 'Gr 10',
              description:
                'Studies classic and modern texts through how literature reflects the desire to understand oneself in relation to the world.',
            },
            {
              title: 'English 11: American Literature',
              tag: 'Gr 11',
              description:
                'A selected survey covering the Enlightenment, Romanticism, and Modernism, culminating in an autobiographical portfolio.',
            },
            {
              title: 'AP English 11: Language & Composition',
              tag: 'AP',
              description:
                'College-level study of rhetoric and composition, with students expected to sit the AP exam.',
            },
            {
              title: 'AP English 12: Literature & Composition',
              tag: 'AP',
              description:
                'College-level literary analysis across genres and periods, with students expected to sit the AP exam.',
            },
            {
              title: 'IB English 11 (HL)',
              tag: 'IB HL',
              description:
                'Required first year for IB juniors, expanding experience with a broad range of genres, periods, and styles.',
            },
            {
              title: 'IB English 12 (HL)',
              tag: 'IB HL',
              description: 'Second year of the two-year IB Language & Literature commitment.',
            },
            {
              title: 'English 12',
              tag: 'Gr 12',
              description:
                'Senior English for students continuing from English 11 outside the AP and IB tracks.',
            },
            {
              title: 'Creative Writing',
              tag: 'Semester',
              description: 'A semester elective in original composition.',
            },
          ],
        },
        {
          name: 'Mathematics',
          courses: [
            { title: 'Algebra I', tag: 'Year', description: 'The foundational algebra course.' },
            { title: 'Geometry', tag: 'Year', description: 'Standard-level geometry.' },
            {
              title: 'Honors Geometry',
              tag: 'Honors',
              description: 'Geometry with more theory and in greater depth; requires 90 in Algebra I plus teacher recommendation.',
            },
            { title: 'Algebra II', tag: 'Year', description: 'The second-year algebra course.' },
            {
              title: 'Honors Algebra II',
              tag: 'Honors',
              description:
                'Much of the same material as Algebra II in much greater depth, with unfamiliar, non-routine problems; requires 90 in Geometry or 83 in Honors Geometry, plus teacher recommendation.',
            },
            {
              title: 'Honors Algebra II/Precalculus',
              tag: 'Gr 10 only',
              description:
                'A compressed two-subject course open only to sophomores who completed Honors Geometry in ninth grade and are recommended by the department.',
            },
            {
              title: 'Algebra III/Trigonometry',
              tag: 'Year',
              description: 'An alternative to Pre-calculus that reviews and extends Algebra II topics, including trigonometry, at a slower pace; students who take it cannot go on to Pre-calculus or AP Calculus.',
            },
            { title: 'Dynamic Math', tag: 'Year', description: 'An alternative mathematics pathway.' },
            { title: 'Pre-calculus', tag: 'Year', description: 'Standard precalculus.' },
            {
              title: 'Honors Pre-calculus',
              tag: 'Honors',
              description: 'An in-depth precalculus course that prepares students for AP Calculus; requires 90 in Algebra II or 83 in Honors Algebra II, plus teacher recommendation.',
            },
            {
              title: 'Introduction to Calculus & Statistics',
              tag: 'Year',
              description: 'A survey of both calculus and statistics concepts.',
            },
            {
              title: 'AP Statistics',
              tag: 'AP',
              description:
                'College-level statistics; Precalculus students who qualify should choose either AP Calculus AB or AP Statistics, not both.',
            },
            {
              title: 'Advanced AP Statistics with R and R Studio',
              tag: 'Post-AP',
              description:
                'Post-BC-Calculus statistics using the R language; requires 83 in BC Calculus or concurrent enrollment.',
            },
            { title: 'AP Calculus AB', tag: 'AP', description: 'First-semester college calculus.' },
            {
              title: 'AP Calculus BC',
              tag: 'AP',
              description:
                'The full-year college calculus sequence; requires 87 in Honors Precalculus or Honors Algebra II/Precalculus.',
            },
            {
              title: 'IB Applications SL',
              tag: 'IB SL',
              description: 'IB Mathematics: Applications and Interpretation at standard level.',
            },
            {
              title: 'IB Analysis SL',
              tag: 'IB SL',
              description:
                'IB Mathematics: Analysis and Approaches at standard level; requires 83 in Honors Precalculus or Honors Algebra II/Precalculus.',
            },
            {
              title: 'Calculus III/IB Analysis HL',
              tag: 'Post-AP',
              description:
                'Multivariable calculus doubling as IB Analysis Higher Level; requires 83 in BC Calculus.',
            },
          ],
        },
        {
          name: 'Sciences',
          courses: [
            {
              title: 'Inquiries in Biological and Physical Science',
              tag: 'Year',
              description: 'An introductory integrated science course.',
            },
            {
              title: 'Biology I',
              tag: 'Required',
              description:
                'Required of all students in ninth or tenth grade; the core high-school biology requirement.',
            },
            {
              title: 'AP Biology',
              tag: 'AP',
              description: 'College-level biology; prerequisites Biology I and Chemistry I or Honors Chemistry I, plus 90 in the current full-year science course (85 in Honors, 83 in AP).',
            },
            { title: 'IB Biology SL', tag: 'IB SL', description: 'IB biology at standard level.' },
            { title: 'IB Biology HL', tag: 'IB HL', description: 'IB biology at higher level.' },
            {
              title: 'AP Environmental Science',
              tag: 'AP',
              description:
                'College-level environmental science covering eutrophication, acid rain, ozone depletion, and climate change, with mandatory field trips.',
            },
            {
              title: 'Environmental Issues',
              tag: 'Semester',
              description:
                'A survey of contemporary environmental issues drawing on the humanities, social sciences, and natural sciences, culminating in team debates.',
            },
            {
              title: 'Marine Biology',
              tag: 'Semester',
              description:
                'Marine biology concepts including trophic dynamics and marine ecosystems, with a required overnight data-collection trip to Charleston.',
            },
            {
              title: 'Human Anatomy: External Structural Systems',
              tag: 'Semester',
              description:
                'The body’s major organ systems with in-depth study of the skeletal and muscular systems; dissection is mandatory.',
            },
            {
              title: 'Human Anatomy: Internal Structural Systems',
              tag: 'Semester',
              description:
                'Deeper study of the nervous, blood, cardiovascular, respiratory, and digestive systems; dissection is mandatory.',
            },
            {
              title: 'Chemistry I',
              tag: 'Year',
              description:
                'Develops conceptual understanding of chemistry; requires Biology I and concurrent Algebra II or higher.',
            },
            {
              title: 'Honors Chemistry I',
              tag: 'Honors',
              description: 'Accelerated chemistry; requires 87 in Biology and 87 in a math course (85 in Honors), plus previous or concurrent Algebra II.',
            },
            {
              title: 'AP Chemistry',
              tag: 'AP',
              description: 'College-level chemistry; requires 90 in Chemistry I or 87 in Honors Chemistry, plus previous or concurrent Precalculus.',
            },
            { title: 'IB Chemistry SL', tag: 'IB SL', description: 'IB chemistry at standard level.' },
            { title: 'IB Chemistry HL', tag: 'IB HL', description: 'IB chemistry at higher level.' },
            { title: 'Physics I', tag: 'Year', description: 'Introductory physics.' },
            {
              title: 'AP Physics 1',
              tag: 'AP',
              description:
                'College-level physics with lab work, covering motion, forces, energy, momentum, rotation and fluids. For grades 11–12, or Grade 10 with department approval. Requires 90 in Chemistry (87 in Honors), or 85 in Physics I or an AP science. Students also need 87 in math (85 in Honors), with Precalculus taken before or alongside.',
            },
            {
              title: 'AP Physics C: Mechanics, E&M',
              tag: 'AP',
              description:
                'Calculus-based college physics in mechanics and electricity and magnetism, taken after a first physics course; requires AP or IB Calculus, already taken or alongside.',
            },
            {
              title: 'Astronomy: Solar Systems',
              tag: 'Gr 11–12',
              description:
                'Constellations, celestial navigation, telescope design, electromagnetic radiation, and solar-system bodies, assessed by a major project.',
            },
            {
              title: 'Forensic Science: Biochemical Applications',
              tag: 'Semester',
              description:
                'Biological and biochemical methods of criminal investigation including forensic pathology, entomology, anthropology, and DNA profiling.',
            },
            {
              title: 'Forensic Science: Physical Applications',
              tag: 'Semester',
              description:
                'Physical-science forensics including glass and matter analysis, toxicology, bloodstain pattern analysis, fire investigation, and firearms identification.',
            },
            {
              title: 'Organic Chemistry',
              tag: 'Post-AP',
              description:
                'Replicates a semester of undergraduate organic chemistry with a full synthetic lab component; requires 87 in AP or IB Chemistry.',
            },
            {
              title: 'Honors Principles of Engineering',
              tag: 'Honors',
              description:
                'Structural mechanics, material science, and digital electronics through projects from digital keyboards to a wirelessly controlled robotic hand.',
            },
            {
              title: 'Physical Computational Biochemistry',
              tag: 'Research',
              description:
                'Primary research on protein folding and 3D-printed dynamic models, working with professors nationally with potential to publish.',
            },
          ],
        },
        {
          name: 'History & Social Studies',
          courses: [
            {
              title: '9th Grade History',
              tag: 'Required',
              description: 'Introduces basic historical thinking through in-depth study of several crucial themes.',
            },
            {
              title: 'Modern World History',
              tag: 'Required',
              description: 'The second required history course, typically taken in tenth grade.',
            },
            {
              title: 'Honors Modern World History',
              tag: 'Honors',
              description: 'Modern World History with more primary sources, more reading and more frequent, deeper writing; requires 87 in 9th Grade History.',
            },
            { title: 'IB World History SL', tag: 'IB SL', description: 'IB history at standard level.' },
            {
              title: 'United States History',
              tag: 'Required',
              description: 'Required of all graduates, usually completed junior year.',
            },
            {
              title: 'AP United States History',
              tag: 'AP',
              description:
                'College-level US History satisfying the graduation requirement; requires 87 in Modern World History or 80 in Honors Modern World History.',
            },
            {
              title: 'IB History of the Americas HL',
              tag: 'IB HL',
              description:
                'IB higher-level history through which IB students typically fulfill the US History requirement senior year.',
            },
            {
              title: 'AP Psychology',
              tag: 'AP',
              description: 'College-level psychology, with preference given to seniors.',
            },
            { title: 'IB Psychology SL', tag: 'IB SL', description: 'IB psychology at standard level.' },
            { title: 'AP Human Geography', tag: 'AP', description: 'College-level human geography.' },
            {
              title: 'AP European History',
              tag: 'AP',
              description: 'College-level European history, with preference given to seniors.',
            },
            {
              title: 'AP US Government and Politics',
              tag: 'AP',
              description:
                'College-level American government and politics, with preference given to seniors.',
            },
            {
              title: 'Ancient Empires',
              tag: 'Gr 11–12',
              description:
                'The origins, evolution, and varieties of ancient civilizations from about 3000 BCE to about 1000 CE, using primary sources and archaeological findings.',
            },
            {
              title: 'Adolescent Psychology and Behavior',
              tag: 'Gr 11–12',
              description:
                'Adolescent psychosocial development and the mental-health challenges adolescents face, including protective factors and intervention strategies.',
            },
            {
              title: 'African American History: From Slavery to Civil Rights',
              tag: 'Gr 11–12',
              description:
                'Major themes from slavery in Africa and the Americas through abolition, the Harlem Renaissance, and the Civil Rights Movement.',
            },
            {
              title: 'Honors Topics in Advanced Economics',
              tag: 'Honors',
              description:
                'A one-semester, college-level course in microeconomics and macroeconomics, taught through lectures, discussion and case studies. For grades 11–12. Requires 87 in Modern World History (85 in Honors or AP Human Geography) and 87 in Algebra II (85 in Honors), with Precalculus taken before or alongside.',
            },
            {
              title: 'Education for Social Justice',
              tag: 'Gr 11–12',
              description:
                'Critical analysis of several forms of social oppression and alternative ways of understanding social relations.',
            },
            {
              title: 'IB Digital Society',
              tag: 'IB',
              description:
                'How digital systems such as AI, data and algorithms shape society; open to IB and non-IB students in 11th and 12th grade. Requires 87 in the current history course (80 in honors) and previous or concurrent Precalculus.',
            },
          ],
        },
        {
          name: 'Modern & Classical Languages',
          courses: [
            {
              title: 'Honors Chinese I–V',
              tag: 'Honors',
              description:
                'A five-level Honors Mandarin sequence; entry requires 90 in a current French, Spanish, or Latin class, or 85 in a current Honors class.',
            },
            { title: 'Chinese II', tag: 'Year', description: 'Non-honors second-level Mandarin.' },
            { title: 'IB Chinese', tag: 'IB', description: 'The IB Mandarin course.' },
            {
              title: 'French I–V',
              tag: 'Year',
              description: 'A five-level French sequence building proficiency across all four skills.',
            },
            {
              title: 'Honors French II, III, IV',
              tag: 'Honors',
              description:
                'Accelerated French; requires 93 in the current language class or 87 in current Honors.',
            },
            {
              title: 'AP French Language & Culture',
              tag: 'AP',
              description: 'College-level French language and culture; requires 90 in Level 4 Honors.',
            },
            { title: 'IB French HL', tag: 'IB HL', description: 'IB French at higher level.' },
            { title: 'Spanish I–V', tag: 'Year', description: 'A five-level Spanish sequence.' },
            { title: 'Honors Spanish II, III, IV', tag: 'Honors', description: 'Accelerated Spanish.' },
            {
              title: 'AP Spanish Language & Culture',
              tag: 'AP',
              description: 'College-level Spanish language and culture.',
            },
            { title: 'IB Spanish HL', tag: 'IB HL', description: 'IB Spanish at higher level.' },
            { title: 'Latin I–V', tag: 'Year', description: 'A five-level Latin sequence.' },
            { title: 'Honors Latin II, III, IV', tag: 'Honors', description: 'Accelerated Latin.' },
            { title: 'AP Latin', tag: 'AP', description: 'College-level Latin.' },
            { title: 'IB Latin', tag: 'IB', description: 'The IB Latin course.' },
          ],
        },
        {
          name: 'Fine Arts',
          courses: [
            { title: 'Concert Choir', tag: 'Year', description: 'A non-audition choral ensemble.' },
            { title: 'Honors Concert Choir', tag: 'Honors', description: 'Honors-level concert choir, entered by application and audition.' },
            {
              title: 'Honors Chamber Choir',
              tag: 'Audition',
              description: 'A select choral ensemble for Grades 10–12, admitted by audition after one year of Concert Choir or an equivalent.',
            },
            { title: 'Symphonic Band', tag: 'Year', description: 'The concert wind band.' },
            {
              title: 'Honors Symphonic Band',
              tag: 'Audition',
              description: 'Honors wind band for students already in Middle or Upper School Symphonic Band, admitted by audition.',
            },
            { title: 'Orchestra', tag: 'Year', description: 'The string orchestra ensemble of violin, viola, cello, double bass, and piano.' },
            {
              title: 'Honors Orchestra',
              tag: 'Audition',
              description: 'Honors orchestra admitted by audition.',
            },
            {
              title: 'Introduction to Piano',
              tag: 'Semester',
              description: 'Beginning keyboard instruction.',
            },
            {
              title: 'Supersonic: Percussion Ensemble',
              tag: 'Semester',
              description: 'A percussion performance ensemble.',
            },
            {
              title: 'Chime Ensemble',
              tag: 'Semester',
              description:
                'Students play hand chimes as a group while learning to read music; no musical training is needed. For grades 10–12, and for ninth graders in the second semester.',
            },
            {
              title: 'AP Music Theory',
              tag: 'AP',
              description:
                'Develops the ability to recognize and describe melody, harmony, texture, rhythm, form, history, and style; requires 87 in the current music class and an entrance proficiency exam.',
            },
            {
              title: 'Acting/Directing I',
              tag: 'Semester',
              description:
                'Introduces the tools of acting through disciplined work on voice, speech, movement, and the actor’s use of self.',
            },
            {
              title: 'Acting/Directing II',
              tag: 'Gr 10–12',
              description:
                'Advanced acting and directing in a workshop, where students create original work and apply techniques to scripts across a range of genres.',
            },
            {
              title: 'Theater Workshop',
              tag: 'Gr 10–12',
              description: 'A capstone project course for advanced students in acting, directing, or improv.',
            },
            {
              title: 'Improvisation I',
              tag: 'Semester',
              description:
                'An in-depth introduction to responding spontaneously to ideas and situations, building ensemble skills, nonverbal communication and risk-taking.',
            },
            {
              title: 'Improvisation II',
              tag: 'Semester',
              description:
                'Refines performance skills and original work, and looks at the history of improvisational theater.',
            },
            {
              title: 'IB Theatre Arts (SL, HL)',
              tag: 'IB',
              description: 'IB theatre at standard or higher level.',
            },
            {
              title: '2-D Art I–IV',
              tag: 'Semester',
              description: 'A four-level sequence in two-dimensional art and drawing.',
            },
            {
              title: 'Design/Photography I–IV',
              tag: 'Semester',
              description: 'A four-level sequence in digital design and photography.',
            },
            {
              title: 'Sculpture I–IV',
              tag: 'Semester',
              description: 'A four-level sequence in three-dimensional and sculptural work.',
            },
            {
              title: 'Architectural Design Studio',
              tag: 'Semester',
              description: 'A studio course in architectural design.',
            },
            {
              title: 'Architectural Design Studio II',
              tag: 'Gr 11–12',
              description:
                'Building materials, construction methods and three-dimensional design, with hands-on Maker Space projects; follows the first studio.',
            },
            {
              title: 'Special Projects in Visual Arts',
              tag: 'Semester',
              description:
                'Portfolio-based independent studio work following Level IV; requires portfolio evaluation.',
            },
            {
              title: 'AP Studio: 2D Art',
              tag: 'AP',
              description:
                'A portfolio course emphasizing art-making as informed and critical decision-making.',
            },
            {
              title: 'AP Studio: Design/Photography',
              tag: 'AP',
              description: 'An AP portfolio course in digital and photographic arts.',
            },
            {
              title: 'AP Studio: Sculpture',
              tag: 'AP',
              description: 'An AP portfolio course addressing sculptural issues and purposeful decision-making.',
            },
            {
              title: 'AP Art History',
              tag: 'AP',
              description:
                'Significant works of art and architecture in European and non-European traditions from cave paintings to the twenty-first century.',
            },
            {
              title: 'IB Art I & II (SL, HL)',
              tag: 'IB',
              description:
                'A two-year IB visual arts course; portfolios due February of sophomore year for admittance.',
            },
            {
              title: 'Yearbook',
              tag: 'Year',
              description:
                'Students produce The Postscript, learning page layout, photo and copy editing, and writing.',
            },
            {
              title: 'Yearbook Editor, Honors',
              tag: 'Honors',
              description:
                'A leadership option for returning yearbook staff serving as team leaders and editors.',
            },
          ],
        },
        {
          name: 'Technology & Computer Science',
          courses: [
            {
              title: 'Intro to Python & Logic',
              tag: 'Semester',
              description:
                'Writing and debugging code in Python, for grades 9–12; no coding experience is needed.',
            },
            {
              title: 'AP Computer Science Principles',
              tag: 'AP',
              description:
                'How the internet works, how data is used and protected, and how algorithms shape decisions, with programming projects. For grades 10–12; requires 90 in Geometry or 85 in Honors Geometry. No coding experience is needed.',
            },
            {
              title: 'AP Computer Science A',
              tag: 'AP',
              description:
                'Follows the College Board syllabus in Java, emphasizing problem-solving, object-oriented methodologies, algorithms, and container classes.',
            },
            {
              title: 'Buccaneer Software Studio – Honors',
              tag: 'Honors',
              description:
                'Students work as a software team to build apps, web platforms and other large programs. For grades 11–12, after AP Computer Science A or with the instructor’s permission.',
            },
          ],
        },
        {
          name: 'Non-Departmental',
          courses: [
            {
              title: '9th Grade Seminar',
              tag: 'Required',
              description:
                'A required transition course covering goal setting, time management, decision-making, media literacy, leadership, wellness, and identity development.',
            },
            {
              title: 'Ethical Leadership in Practice: Centering Student Voice',
              tag: 'Gr 10–12',
              description:
                'Students study leadership theories and apply them to real questions at the school, then make recommendations to school leaders; taught by the Head of School.',
            },
            {
              title: 'IB Theory of Knowledge',
              tag: 'IB core',
              description:
                'A junior-year IB core course analyzing personal and shared knowledge using the knowledge framework.',
            },
            {
              title: 'Public Speaking',
              tag: 'Semester',
              description:
                'Students write their own talks and presentations, practice in front of a small class, and learn from recordings and feedback.',
            },
            {
              title: 'IB Extended Essay & CAS',
              tag: 'IB core',
              description:
                'The IB core also requires the Extended Essay, a major research paper completed junior year, and Creativity, Activity & Service.',
            },
          ],
        },
        {
          name: 'Physical Education',
          courses: [
            {
              title: 'Strength Training',
              tag: 'Semester',
              description:
                'Weightlifting technique, functional movement, nutrition, injury prevention, and goal setting; satisfies one of two annual co-curricular credits.',
            },
            {
              title: 'Ultimate Frisbee',
              tag: 'After-school',
              description:
                'Practices three days a week with winter-term scrimmages; credit based on attendance.',
            },
          ],
        },
      ],
    },
  ],
}

/* ── Cannon School ──────────────────────────────────────────────────────────
   2026-27 Upper School Course Catalog (104 courses, 8 departments, 14 AP + 13
   faculty-designed Advanced Topics courses). Cannon is the only school here
   with the AT designation, which carries the same +1.0 weight as an AP and
   culminates in a Signature Learning Experience — so AT is tagged as a
   first-class advanced track, not folded into "Honors". Cannon has no
   standalone CS department; CS lives in Innovation & Enterprise. */
const CANNON: CourseOfferings = {
  guideYear: '2026-27',
  divisions: [
    {
      title: 'Lower School Courses',
      grades: 'JrK – Grade 4',
      teaser:
        '12 named curriculum areas — Reveal Math, TAB art, the Orff Approach, Scratch 3.0 coding, and the CHAMP fitness test.',
      source: 'Cannon Lower School per-grade curriculum pages',
      sourceUrl: 'https://www.cannonschool.org/academics/lower-school',
      notPublished:
        'Cannon publishes up to 12 named curriculum areas per grade for JrK–4 rather than a course catalog.',
      departments: [
        {
          name: 'Core Academics',
          courses: [
            {
              title: 'Language Arts',
              tag: 'Gr 1–4',
              description:
                'A literacy block that mixes whole-class and small-group teaching, adjusted to each student’s level, across phonics, fluency, vocabulary, and comprehension.',
            },
            {
              title: 'Mathematics',
              tag: 'Gr 1–4',
              description:
                'Uses Reveal Math to develop number sense and problem solving; Grade 4 works with multi-digit numbers, fractions, and decimals.',
            },
            {
              title: 'Science',
              tag: 'Gr 1–4',
              description:
                'Inquiry-driven; by Grade 3 students generate their own scientific questions to test through experimentation.',
            },
            {
              title: 'Social Studies',
              tag: 'Gr 1–4',
              description:
                'Uses the Social Studies Alive! curriculum — Regions of Our Country in Grade 3, America’s Past in Grade 4.',
            },
            {
              title: 'Early Childhood Program',
              tag: 'JrK–K',
              description:
                'The curriculum builds a strong academic foundation in reading, writing, and math through hands-on, collaborative, and multi-sensory learning.',
            },
          ],
        },
        {
          name: 'World Language',
          courses: [
            {
              title: 'Spanish',
              tag: 'JrK–Gr 4',
              description:
                'Combines the Communicative Language Approach with the Foreign Language in the Elementary School (FLES) approach.',
            },
          ],
        },
        {
          name: 'Arts & PE',
          courses: [
            {
              title: 'Art',
              tag: 'Gr 1–4',
              description:
                'Grade 2 onward follows the TAB (Teaching for Artistic Behavior) model, and by Grade 3 students work and think as artists.',
            },
            {
              title: 'Music',
              tag: 'Gr 1–4',
              description:
                'Uses the Orff Approach; Grade 3 introduces the recorder including Recorder Karate.',
            },
            {
              title: 'Physical Education',
              tag: 'Gr 1–4',
              description:
                'Motor-skill development including the Cannon Health and Performance (CHAMP) Test.',
            },
          ],
        },
        {
          name: 'Technology & Makers',
          courses: [
            {
              title: 'Technology',
              tag: 'Gr 1–4',
              description:
                'Robotics and coding with Scratch 3.0 and block-based scripting, using Root Robotics and Edison robots.',
            },
            {
              title: 'Makers',
              tag: 'Gr 1–4',
              description: 'Problem solving through an engineering design thinking approach.',
            },
            {
              title: 'Library',
              tag: 'Gr 1–4',
              description: 'Research skills including use of the digital library catalog to locate materials.',
            },
            {
              title: 'School Counseling',
              tag: 'Gr 1–4',
              description:
                'The School Counseling webpage explains the typical challenges and characteristics of children by age and developmental stage.',
            },
          ],
        },
      ],
    },
    {
      title: 'Middle School Courses',
      grades: 'Grades 5 – 8',
      teaser:
        'Seven subject areas per grade, a Grade 5 rotation through all three world languages, and the ThinkTank makerspace. A select group takes Pre-Algebra in Grade 6, Algebra I in Grade 7 and Geometry in Grade 8.',
      source: 'Cannon Middle School per-grade curriculum pages',
      sourceUrl: 'https://www.cannonschool.org/academics/middle-school',
      notPublished:
        'Cannon publishes Middle School curriculum as per-grade subject descriptions, not a named-course catalog. The 44-page catalog is for the Upper School only.',
      departments: [
        {
          name: 'Core Academics',
          courses: [
            {
              title: 'English',
              tag: 'Gr 5–8',
              description:
                'Grade 5 explores genres and writing critically; Grade 6 reinforces grammar with narrative writing; Grade 7 integrates literature, writing, and grammar; Grade 8 builds all four skills.',
            },
            {
              title: 'Science',
              tag: 'Gr 5–8',
              description:
                'Grade 5 studies ecology; Grade 6 classification, cells, rocks, plate tectonics, and motion; Grade 7 chemistry, the electromagnetic spectrum, astronomy, and anatomy; Grade 8 the Sun’s impact on Earth.',
            },
            {
              title: 'Social Studies',
              tag: 'Gr 5–8',
              description:
                'Grades 5–6 study ancient and Medieval civilizations thematically; Grade 7 covers the origins of the United States; Grade 8 emphasizes modern U.S. history as it becomes a world power.',
            },
            {
              title: 'Physical Education',
              tag: 'Gr 5–8',
              description:
                'Soccer, flag football, volleyball, tennis, aerobics, cardiovascular fitness and conditioning, basketball, softball, baseball, and lacrosse.',
            },
            {
              title: 'Health Education',
              tag: 'Gr 5–8',
              description:
                'Human growth and development, evaluating health information, decision-making, family living, nutrition, safety and first aid, and environmental health.',
            },
          ],
        },
        {
          name: 'Mathematics',
          courses: [
            {
              title: 'Mathematics',
              tag: 'Gr 5–6',
              description:
                'Covers operations, equations and inequalities, ratio, proportion and percent, area and volume, statistics, and graphing linear equations.',
            },
            {
              title: 'Pre-Algebra',
              tag: 'Gr 6–7',
              description:
                'Builds on prior knowledge to dive deeper into expressions, equations, inequalities, integers, linear functions, geometry, probability, and statistics.',
            },
            {
              title: 'Seventh-Grade Algebra I',
              tag: 'Accelerated',
              description: 'An accelerated program that lets a select group of seventh graders take Algebra I.',
            },
            {
              title: 'Algebra I',
              tag: 'Gr 8',
              description:
                'Linear equations, inequalities, polynomials, factoring, graphing, radicals, quadratics, and an introduction to trigonometry.',
            },
            {
              title: 'Accelerated Geometry',
              tag: 'Accelerated',
              description:
                'Parallel and perpendicular lines, congruent triangles, similar polygons, trigonometry, quadrilaterals and circles, area and volume.',
            },
          ],
        },
        {
          name: 'World Languages',
          courses: [
            {
              title: 'World Language Rotation',
              tag: 'Gr 5',
              description:
                'Students rotate through all three world languages offered at Cannon — Spanish, French, and Mandarin — before choosing one to pursue.',
            },
            {
              title: 'World Language (daily)',
              tag: 'Gr 6',
              description:
                'Daily classes learning basic grammar and vocabulary to describe themselves and the world in the target language.',
            },
            {
              title: 'Spanish I / French I / Mandarin I',
              tag: 'Gr 7–8',
              description:
                'Students complete one of Spanish I, French I, or Mandarin I, conducted primarily in the target language.',
            },
          ],
        },
        {
          name: 'Arts & Technology',
          courses: [
            {
              title: 'Major Art: Strings, Band, or Chorus',
              tag: 'Gr 5–6',
              description: 'Students select one major performing art class.',
            },
            {
              title: 'Arts Rotation',
              tag: 'Gr 5–6',
              description:
                'A rotation through Visual Art, Theater, General Music, and Small Group Lessons in the major art.',
            },
            {
              title: 'Arts Electives (choose two)',
              tag: 'Gr 7–8',
              description:
                'Band, Chorus, Strings, Visual Art, Theater, Photography/Tech Art Fusion, Creative Explorations, and Art Magazine.',
            },
            {
              title: 'Academic Technology',
              tag: 'Gr 5–8',
              description:
                'Blends activities including 3D printing, virtual reality, drones, robotics, CAD design, and computer programming in the ThinkTank makerspace.',
            },
          ],
        },
      ],
    },
    {
      title: 'Upper School Courses',
      grades: 'Grades 9 – 12',
      teaser:
        '104 courses across 8 departments — 14 AP plus 13 faculty-designed Advanced Topics courses, each capped by a Signature Learning Experience or a final cumulative exam. Shown here as 101 entries: String Ensemble I–IV share a row.',
      source: "Cannon Upper School Course Catalog '26–27",
      sourceUrl:
        'https://resources.finalsite.net/images/v1769529893/cannonschoolorg/ihl0lzuqgs9loqntga7z/CannonAcademicCourseCatalog2026-2027.pdf',
      departments: [
        {
          name: 'English',
          courses: [
            {
              title: 'Honors English I',
              tag: 'Gr 9',
              description:
                'A foundational course cultivating critical thinking, analytical skills, and creative expression across genres including memoirs, plays, novels, poetry, and short stories.',
            },
            {
              title: 'Honors English II: Reading and Discourse',
              tag: 'Gr 10',
              description:
                'A sophomore seminar-style class reading and discussing influential literary and philosophical works from a variety of historical periods and cultures.',
            },
            {
              title: 'Honors English II: Reading and Composition',
              tag: 'Gr 10',
              description:
                'A process-driven sophomore course in which students read, write, and think in service of developing writing and analytical skills.',
            },
            {
              title: 'Honors English III',
              tag: 'Gr 11',
              description:
                'The study of rhetoric guided by Aristotle’s appeals of ethos, pathos, and logos, culminating in a writing-portfolio presentation.',
            },
            {
              title: 'Advanced Topics: English Language and Composition',
              tag: 'AT',
              description:
                'College-level nonfiction writing with major emphasis on revision, culminating in the Portfolio Defense signature learning experience.',
            },
            {
              title: 'Advanced Topics: English Seminar and Inquiry',
              tag: 'AT',
              description:
                'College-level reading and writing emphasizing inquiry, independent research, and multi-disciplinary analysis; optional AP Seminar exam.',
            },
            {
              title: 'Honors English IV',
              tag: 'Gr 12',
              description:
                'A senior course preparing college-bound students through diverse contemporary and canonical texts plus an Independent Reading program.',
            },
            {
              title: 'Advanced Topics: English Literature and Composition',
              tag: 'AT',
              description:
                'College-level literary conversation about fiction and poetry, culminating in the Lit Defense signature learning experience.',
            },
            {
              title: 'Honors Creative Writing: Fiction, Poetry and Screenwriting',
              tag: 'Elective',
              description:
                'Students develop individual literary voices through poetry, fiction, and screenwriting, completing a polished peer-critiqued screenplay.',
            },
            {
              title: 'Honors History of Film',
              tag: 'Elective',
              description:
                'A fast-paced survey tracing cinema from its 1895 origins through the digital revolution across genres and movements.',
            },
          ],
        },
        {
          name: 'Mathematics',
          courses: [
            {
              title: 'Honors Algebra I',
              tag: 'Honors',
              description: 'Introduces basic functions, their graphs, and the rules of solving equations.',
            },
            {
              title: 'Honors Principles of Geometry and Algebra',
              tag: 'Honors',
              description:
                'Strengthens and applies arithmetic, algebra, and reasoning to measure the world through traditional geometry concepts.',
            },
            {
              title: 'Honors Accelerated Geometry',
              tag: 'Accelerated',
              description:
                'Euclidean geometry with heavy emphasis on notation, justification, and proof, in more depth and at a harder level than Honors Geometry.',
            },
            {
              title: 'Honors Algebra II',
              tag: 'Honors',
              description:
                'Uses functions to reinforce and extend Algebra I skills, focusing on elementary functions and their properties.',
            },
            {
              title: 'Honors Accelerated Algebra II',
              tag: 'Accelerated',
              description:
                'An in-depth exploration of algebraic concepts, preparing students for Accelerated Precalculus and subsequently AP Calculus and AP Statistics.',
            },
            {
              title: 'Honors Precalculus',
              tag: 'Honors',
              description:
                'Further development of advanced algebraic concepts and trigonometry with heavy emphasis on functions and their properties.',
            },
            {
              title: 'Honors Accelerated Precalculus',
              tag: 'Accelerated',
              description:
                'Prepares students for college-level mathematics and is a prerequisite for AP Calculus.',
            },
            {
              title: 'Advanced Placement Precalculus',
              tag: 'AP',
              description:
                'A research-based exploration of function types modeling real-world phenomena, best suited to students on track for AP Calculus BC or planning several levels of calculus in college.',
            },
            {
              title: 'Honors Calculus',
              tag: 'Honors',
              description:
                'Introduces the topics of a semester of college calculus at a less intense pace and depth than the AP courses.',
            },
            {
              title: 'Honors Statistics',
              tag: 'Honors',
              description:
                'Exposes juniors and seniors to statistics through graphing data, normal probabilities, linear regression, and experimental design; no AP exam.',
            },
            {
              title: 'Advanced Placement Statistics',
              tag: 'AP',
              description:
                'Major concepts and tools for collecting, analyzing, and drawing conclusions from data, preparing students for the AP exam.',
            },
            {
              title: 'Honors Discrete Mathematics and Personal Finance',
              tag: 'Gr 12',
              description:
                'Explores mathematics as it relates to the social sciences plus the mathematics behind money in everyday life.',
            },
            {
              title: 'Advanced Placement Calculus AB',
              tag: 'AP',
              description:
                'A demanding course covering a semester of college calculus through limits, differential calculus, and integral calculus.',
            },
            {
              title: 'Advanced Placement Calculus BC',
              tag: 'AP',
              description:
                'An intense course covering two semesters of first-year college calculus including parametric equations, infinite series, vectors, and polar functions.',
            },
            {
              title: 'Advanced Topics in Mathematics and Calculus',
              tag: 'Post-AP',
              description:
                'A student-centered seminar for students who have completed AP Calculus BC, using Phillips Exeter Academy’s Mathematics 4C and 5 curricula.',
            },
          ],
        },
        {
          name: 'Science',
          courses: [
            {
              title: 'Honors Principles of Chemistry and Physics',
              tag: 'Gr 9',
              description:
                'A hands-on, inquiry-based introduction to physical science covering matter, energy transformations, motion, forces, and waves.',
            },
            {
              title: 'Honors Accelerated Principles of Chemistry and Physics',
              tag: 'Accelerated',
              description:
                'A challenging ninth-grade physical science course covering a broader range of chemistry and physics topics at an accelerated pace.',
            },
            {
              title: 'Honors Principles of Life Science',
              tag: 'Honors',
              description:
                'A comprehensive foundation in biological and environmental principles including cell biology, genetics, evolution, and ecology.',
            },
            {
              title: 'Honors Accelerated Principles of Life Science',
              tag: 'Accelerated',
              description:
                'In-depth life science emphasizing application-based learning and analytical reasoning from molecules to ecosystems.',
            },
            {
              title: 'Honors Chemistry',
              tag: 'Honors',
              description:
                'A guided-inquiry course developing the properties, composition, and structure of matter plus energy’s role in changing matter.',
            },
            {
              title: 'Honors Accelerated Chemistry',
              tag: 'Accelerated',
              description:
                'Covers Honors Chemistry at a faster pace plus added topics such as molecular geometry, periodicity, and acid-base chemistry.',
            },
            {
              title: 'Honors Chemistry and Physics II',
              tag: 'Honors',
              description:
                'An experimentation-driven course covering chemistry and physics concepts not included in the Honors and Accelerated courses.',
            },
            {
              title: 'Honors Biology',
              tag: 'Honors',
              description:
                'Introductory biology connecting key concepts through lab work and guided research, culminating in a third-trimester research project.',
            },
            {
              title: 'Honors Accelerated Biology',
              tag: 'Accelerated',
              description:
                'Major principles of biology at deeper level and faster pace, with additional lab experiences and a third-trimester research project.',
            },
            {
              title: 'Advanced Topics: Environmental Science',
              tag: 'AT',
              description:
                'The scientific principles behind the interrelationships of the natural world, culminating in an independent research project.',
            },
            {
              title: 'Advanced Placement Chemistry',
              tag: 'AP',
              description:
                'A year-long general chemistry equivalent covering nine major topics from atomic structure to thermodynamics.',
            },
            {
              title: 'Advanced Placement Biology',
              tag: 'AP',
              description:
                'The equivalent of a college introductory course for biology majors, built around student-directed, inquiry-based labs.',
            },
            {
              title: 'Advanced Placement Physics 1',
              tag: 'AP',
              description:
                'Algebra-based introductory college-level physics covering kinematics, dynamics, energy, momentum, torque, and rotational motion.',
            },
            {
              title: 'Advanced Placement Physics C',
              tag: 'AP',
              description:
                'A calculus-based mechanics course equivalent to introductory college physics for engineering or physical science majors.',
            },
            {
              title: 'Honors Marine Science',
              tag: 'Elective',
              description:
                'Studies the animals inhabiting the world’s oceans, including setup and maintenance of saltwater aquariums.',
            },
            {
              title: 'Honors Anatomy and Physiology',
              tag: 'Elective',
              description:
                'An introductory study of the anatomical structures and physiological processes of key human body systems.',
            },
            {
              title: 'Honors Seminar: Contemporary Issues in Science',
              tag: 'Online',
              description:
                'A fully online course, taken on the student’s own schedule, building appreciation for scientific phenomena relevant to scientifically literate adults.',
            },
          ],
        },
        {
          name: 'Social Studies',
          courses: [
            {
              title: 'Honors World History',
              tag: 'Gr 9',
              description:
                'Surveys prehistory through the twentieth century while equipping ninth graders with core humanities skills.',
            },
            {
              title: 'Honors Accelerated World History I',
              tag: 'Accelerated',
              description:
                'The ancient world through circa 1450 CE using the skills, practices, and methods employed by historians.',
            },
            {
              title: 'Honors Civics: Foundations of Democracy and Citizenship',
              tag: 'Gr 10',
              description:
                'Introduces the fundamental principles of democracy, citizenship, and economics in historical and modern contexts.',
            },
            {
              title: 'Advanced Topics: World History II',
              tag: 'AT',
              description:
                'Investigates world history from circa 1450 CE to the present, culminating in the Colloquium research project and policy proposal.',
            },
            {
              title: 'Honors United States History',
              tag: 'Honors',
              description:
                'Examines the development of equality, liberty, democracy, rights, and opportunity in American society.',
            },
            {
              title: 'Advanced Topics: United States History',
              tag: 'AT',
              description:
                'Hones analytical skills across themes in U.S. History, culminating in the Symposium signature learning experience.',
            },
            {
              title: 'Honors Practicum: Civil Discourse and the Social Sciences',
              tag: 'Elective',
              description:
                'Uses current events to explore economics, psychology, sociology, political science, and history; students teach mini-lessons in Lower and Middle School.',
            },
            {
              title: 'Honors Psychology',
              tag: 'Elective',
              description:
                'Introduces psychological science while diving into topics especially relevant to high school life.',
            },
            {
              title: 'Advanced Placement Psychology',
              tag: 'AP',
              description:
                'The scientific study of human behavior and mental processes mirroring an introductory college psychology course.',
            },
            {
              title: 'Advanced Topics: United States Government and Politics',
              tag: 'AT',
              description:
                'An analytical perspective on U.S. government and politics, culminating in an Oral Arguments Supreme Court simulation.',
            },
            {
              title: 'Advanced Topics: European History',
              tag: 'AT',
              description:
                'A hybrid senior course investigating European history from approximately 1450 to the present across seven themes.',
            },
          ],
        },
        {
          name: 'World Languages',
          courses: [
            {
              title: 'Honors Spanish I: Novice',
              tag: 'Level I',
              description:
                'Foundational communication, comprehension, and presentation skills on highly familiar topics.',
            },
            {
              title: 'Honors Spanish II: Intermediate Foundations',
              tag: 'Level II',
              description:
                'Progresses to Novice-High and Intermediate-Low proficiency across a broader range of familiar topics.',
            },
            {
              title: 'Honors Spanish III: Intermediate Mid A',
              tag: 'Level III',
              description:
                'Students participate in exchanges and present on a variety of topics using familiar vocabulary and learned grammar.',
            },
            {
              title: 'Honors Spanish IV: Intermediate Mid B',
              tag: 'Level IV',
              description: 'Refines skills and broadens exposure to diverse accents from Spanish-speaking countries.',
            },
            {
              title: 'Honors Spanish V: Language with a Purpose',
              tag: 'Level V',
              description:
                'Uses Spanish for communication and leadership through institution visits and conversations with native-speaking professionals.',
            },
            {
              title: 'AP Spanish Language and Culture: Advanced',
              tag: 'AP',
              description:
                'A demanding course that combines subjects, taught only in Spanish, building students’ proficiency toward advanced-low (a level on a standard language-proficiency scale).',
            },
            {
              title: 'Honors French I: Novice',
              tag: 'Level I',
              description:
                'Acquires vocabulary and skills to start communicating in French across simple communicative tasks.',
            },
            {
              title: 'Honors French II: Intermediate Foundations',
              tag: 'Level II',
              description:
                'Builds on French I with daily routines, past events, and future plans plus francophone cultures and current events.',
            },
            {
              title: 'Honors French III: Intermediate Mid A',
              tag: 'Level III',
              description:
                'Immersive oral and written exchanges within the context of culture, connections, and comparisons.',
            },
            {
              title: 'Honors French IV: Intermediate Mid B',
              tag: 'Level IV',
              description:
                'Deepens advanced grammar and vocabulary with exposure to accents from various French-speaking countries.',
            },
            {
              title: 'Honors French V: Intermediate High',
              tag: 'Level V',
              description:
                'An intensive class equivalent to a fourth-semester college course developing all four language skills.',
            },
            {
              title: 'Advanced Placement French Language: Advanced',
              tag: 'AP',
              description:
                'An intensive class preparing students for the AP French language examination in the spring.',
            },
            {
              title: 'Honors Chinese I: Novice',
              tag: 'Level I',
              description:
                'Introductory Mandarin covering functional communication plus Pinyin and Chinese characters.',
            },
            {
              title: 'Honors Chinese II: Novice Mid A',
              tag: 'Level II',
              description:
                'Students discern language patterns and forms to create complete sentences and short spontaneous conversations.',
            },
            {
              title: 'Honors Chinese III: Novice Mid B',
              tag: 'Level III',
              description:
                'Expands characters and compound usages with emphasis on verbal usage and circumlocution.',
            },
            {
              title: 'Honors Chinese IV: Intermediate Foundations',
              tag: 'Level IV',
              description:
                'More complex structures and current events, designed to prepare students for the AP language class.',
            },
            {
              title: 'Honors Chinese V: Intermediate Mid A',
              tag: 'Level V',
              description:
                'Emphasizes natural colloquial usage, idiomatic phrases, Hanzi writing, and essay writing.',
            },
            {
              title: 'Advanced Placement Chinese Language and Culture',
              tag: 'AP',
              description:
                'Comparable to fourth-semester college Mandarin, deepening immersion in the Chinese-speaking world.',
            },
          ],
        },
        {
          name: 'Arts',
          courses: [
            {
              title: 'Honors Visual Foundations',
              tag: 'Prerequisite',
              description:
                'A one-year introductory course and the prerequisite for all Studio Art and Media Arts courses.',
            },
            {
              title: 'Honors Studio-2D',
              tag: 'Honors',
              description:
                'Examines how art across two-dimensional media communicates ideas through a choice-based classroom model.',
            },
            {
              title: 'Honors Studio-3D',
              tag: 'Honors',
              description:
                'Hands-on exploration of materials such as clay, wire, wood, plaster, and found objects to create sculptures, installations, and functional designs.',
            },
            {
              title: 'Honors Studio Arts II',
              tag: 'Honors',
              description:
                'An introduction to deep studio practice, creating a series of work based on the student’s own artistic voice.',
            },
            {
              title: 'Honors Studio Arts III',
              tag: 'Honors',
              description:
                'A continuation of Studio Arts II with more independent research and out-of-class project work.',
            },
            {
              title: 'Advanced Placement Studio Art',
              tag: 'AP',
              description:
                'An intensive portfolio course for students seriously interested in the practical experience of art; portfolios replace a written exam.',
            },
            {
              title: 'Advanced Topics: Art History',
              tag: 'AT',
              description:
                'A journey across continents and centuries pairing art analysis with hands-on studio projects; prepares for the AP Art History exam.',
            },
            {
              title: 'Honors Theater I',
              tag: 'Honors',
              description:
                'Explores fundamental skills of realistic acting plus basic principles of directing and designing for the stage.',
            },
            {
              title: 'Honors Theater II',
              tag: 'Honors',
              description:
                'Further develops acting, directing, and design through more challenging projects and greater artistic ownership.',
            },
            {
              title: 'Honors Theater in Performance',
              tag: 'Repeatable',
              description:
                'For experienced students committing to public acting, directing, or production design, including Fall One-Acts and Arts Jam.',
            },
            {
              title: 'Honors Concert Chorus',
              tag: 'Repeatable',
              description:
                'Students sing a wide variety of literature composed for mixed choirs while learning healthful vocal production.',
            },
            {
              title: 'Honors String Ensemble I–IV',
              tag: 'Levels I–IV',
              description:
                'Accommodates experienced instrumentalists performing traditional orchestra and chamber repertoire with rising technical mastery and leadership each year.',
            },
            {
              title: 'Honors Upper School Band',
              tag: 'Repeatable',
              description:
                'Builds on middle school band across Concert Band, Big Band, and small classical Chamber Ensembles; students with fewer than two years of middle school band audition before registering.',
            },
            {
              title: 'Honors Cannon School Jazz Combo',
              tag: 'Audition',
              description:
                'Explores modern jazz in the small combo format with daily focus on jazz theory and improvisation.',
            },
            {
              title: 'Honors Modern Ensemble',
              tag: 'Repeatable',
              description:
                'Performs American Pop, Rock, R&B, and Rap with heavy use of multi-track recording via Soundtrap.',
            },
            {
              title: 'Honors Music Technology I',
              tag: 'Honors',
              description:
                'Learns the language and mechanics of music through composition using the latest music technology; designed for the music novice.',
            },
            {
              title: 'Honors Music Technology II',
              tag: 'Honors',
              description: 'Deepens compositional skills through Ableton Live and the Ableton Push MIDI controller.',
            },
            {
              title: 'Honors Music Technology III: Music Production',
              tag: 'Honors',
              description:
                'Advanced self-driven projects using industry-standard DAWs such as Ableton Live and Logic Pro.',
            },
            {
              title: 'Honors Creative Design and Engineering I',
              tag: 'Honors',
              description:
                'Project-based exploration of the Iterative Design Engineering process, using tools in areas such as woodworking, sewing, basic electronics, and CAD.',
            },
            {
              title: 'Honors Creative Design and Engineering II',
              tag: 'Honors',
              description:
                'Further develops idea curation, project planning, design, and fabrication through increasingly challenging design prompts.',
            },
            {
              title: 'Honors Creative Design and Engineering Studio',
              tag: 'Permission',
              description:
                'An open-block studio for independent maker projects, evaluated through portfolio development and project check-ins.',
            },
          ],
        },
        {
          name: 'Innovation & Enterprise',
          courses: [
            {
              title: 'Advanced Topics: Principles of Computer Science and Coding',
              tag: 'AT',
              description:
                'Introduces the breadth of computer science, covering algorithms, programs, the internet, and AI and their consequences.',
            },
            {
              title: 'Advanced Placement Computer Science A',
              tag: 'AP',
              description:
                'Fundamentals of computer science through object-oriented design in Java, including data structures and algorithms; open to juniors and seniors only.',
            },
            {
              title: 'Advanced Topics: Microeconomics: Politics and Policy',
              tag: 'AT',
              description:
                'College-level microeconomics examining supply and demand, market structures, and market failure alongside public policy.',
            },
            {
              title: 'Advanced Topics: Business and Entrepreneurship with Personal Finance',
              tag: 'AT',
              description:
                'A year-long project-based course where students develop and launch a business model, culminating in a Shark Tank-style pitch to investors.',
            },
            {
              title: 'Honors Business of Esports',
              tag: 'Honors',
              description:
                'A hands-on exploration of the esports industry and entrepreneurship; students intern for the Collective Esports Company.',
            },
            {
              title: 'Honors Glocal Perspectives',
              tag: 'Gr 12',
              description:
                'An immersive service-learning exploration of global and local perspectives; required for the Global Education Certificate.',
            },
            {
              title: 'Senior Colloquium: Leadership',
              tag: 'Gr 12',
              description:
                'Leadership training in which students read leadership literature and collaborate to chart the curriculum.',
            },
            {
              title: 'Honors Yearbook',
              tag: 'Repeatable',
              description:
                'Produces Cannon’s yearbook, The Flashback, covering graphic design, copywriting, photography, and publication business.',
            },
          ],
        },
        {
          name: 'Physical Education',
          courses: [
            {
              title: 'Wellness and Long-term Athletic Development',
              tag: 'Gr 11–12',
              description:
                'A whole-person wellness and athletic development course informed by kinesiology, exercise physiology, and biomechanics.',
            },
          ],
        },
      ],
    },
  ],
}

/* ── Charlotte Christian School ─────────────────────────────────────────────
   2026-27 Upper School Course Curriculum Guide (~135 unique titles, 21 AP
   course lines, 26 units to graduate). Note the school's OWN division bands:
   Lower School is JK–4 and Grade 5 sits in MIDDLE School, so the cards are
   labeled accordingly. Biblical Studies is a required department — 4 units,
   one Bible class every year enrolled — which no other school here has. */
const CHARLOTTE_CHRISTIAN: CourseOfferings = {
  guideYear: '2026-27',
  divisions: [
    {
      title: 'Lower School Courses',
      grades: 'JK – Grade 4',
      teaser:
        'Bible plus 5 core subject strands — Bible from JK through a Grade 4 Case for Christ apologetics capstone — plus six enrichment classes.',
      source: 'Charlotte Christian Lower School Curriculum brochure',
      sourceUrl:
        'https://www.charlottechristian.com/fs/resource-manager/view/94f7a8dc-97a5-4798-aeeb-bb83410b4312',
      notPublished:
        'Charlotte Christian publishes Lower School subject strands with grade-band content tables, not named courses. It publishes no Lower School course catalog.',
      departments: [
        {
          name: 'Bible',
          courses: [
            {
              title: 'Bible',
              tag: 'JK–Gr 3',
              description:
                'JK: Heroes of the Faith, God’s Love for All, and the Truth of God’s Word · K: a Survey of the Bible · Gr 1: Creation through the Promised Land · Gr 2: The Gospels · Gr 3: Israel.',
            },
            {
              title: 'Acts and the Early Church + Case for Christ',
              tag: 'Gr 4',
              description:
                'Grade 4 studies Acts and the Early Church plus a Case for Christ study, an introductory apologetics course that caps lower school biblical learning.',
            },
          ],
        },
        {
          name: 'Core Academics',
          courses: [
            {
              title: 'Literacy',
              tag: 'JK–Gr 4',
              description:
                'Reading uses a structured literacy approach with phonemic awareness and phonics in early grades, shifting to morphology and active comprehension later.',
            },
            {
              title: 'Writing',
              tag: 'JK–Gr 4',
              description:
                'Progresses from small moments and seed stories to narrative, informative, and persuasive styles via a workshop model with one-on-one conferencing.',
            },
            {
              title: 'Math',
              tag: 'JK–Gr 4',
              description:
                'Emphasizes the "why" over rote memorization, moving from concrete manipulatives to pictorial representation to algorithmic understanding.',
            },
            {
              title: 'Science',
              tag: 'JK–Gr 4',
              description:
                'JK covers My Five Senses, Animals, Weather and Sky, and Plants, progressing to Grade 4 Soils Rocks and Landforms, Environments, and Energy in the STEM Lab.',
            },
            {
              title: 'Social Studies',
              tag: 'JK–Gr 4',
              description:
                'JK covers friends and family, beginning maps, great Americans, and community helpers, progressing to Grade 4 North Carolina geography, history, economics, and government.',
            },
          ],
        },
        {
          name: 'Enrichment',
          courses: [
            { title: 'Art', tag: 'JK–Gr 4', description: 'A Lower School enrichment class in visual art.' },
            { title: 'Music', tag: 'JK–Gr 4', description: 'A Lower School enrichment class in music.' },
            {
              title: 'Media Center',
              tag: 'JK–Gr 4',
              description: 'A Lower School enrichment class in the media center.',
            },
            {
              title: 'Physical Education',
              tag: 'JK–Gr 4',
              description: 'A Lower School enrichment class in physical education.',
            },
            { title: 'Spanish', tag: 'JK–Gr 4', description: 'A Lower School enrichment class in Spanish.' },
            {
              title: 'Technology',
              tag: 'JK–Gr 4',
              description: 'Cross-curricular projects plus keyboarding taught from K through Grade 4.',
            },
          ],
        },
      ],
    },
    {
      title: 'Middle School Courses',
      grades: 'Grades 5 – 8',
      teaser:
        'Grade-by-grade sequences across 5 areas, three elective tracks, and Language Arts and Life Fitness strands — Grade 5 begins Middle School here, not Lower.',
      source: 'Charlotte Christian Middle School Curriculum brochure',
      sourceUrl:
        'https://resources.finalsite.net/images/v1740582395/charlotte/avxqip1tnakoukzjqeew/MiddleSchoolCourseCurriculumoverview.pdf',
      notPublished:
        'Charlotte Christian publishes grade-by-grade Middle School subject sequences; elective names are published without descriptions.',
      departments: [
        {
          name: 'Bible',
          courses: [
            {
              title: 'The Prophecy of Christ (Genesis)',
              tag: 'Gr 5',
              description: 'The fifth-grade Bible sequence, studying the prophecy of Christ in Genesis.',
            },
            {
              title: 'The Preparation for Christ (Exodus–Malachi)',
              tag: 'Gr 6',
              description: 'The sixth-grade Bible sequence, covering Exodus through Malachi.',
            },
            {
              title: 'The Plan of Christ (New Testament)',
              tag: 'Gr 7',
              description: 'The seventh-grade Bible sequence, covering the New Testament.',
            },
            {
              title: 'The Person of Christ (The Gospel of John)',
              tag: 'Gr 8',
              description: 'The eighth-grade Bible sequence, studying the Gospel of John.',
            },
          ],
        },
        {
          name: 'Mathematics',
          courses: [
            { title: 'Math 5', tag: 'Gr 5', description: 'The fifth-grade mathematics course.' },
            {
              title: 'Math 6 / Advanced Math 6',
              tag: 'Gr 6',
              description: 'Standard and advanced sixth-grade mathematics tracks.',
            },
            {
              title: 'Math 7 / Pre-Algebra / Algebra 1',
              tag: 'Gr 7',
              description: 'Three seventh-grade placement tracks, up to Algebra 1.',
            },
            {
              title: 'Pre-Algebra / Algebra 1 / Geometry',
              tag: 'Gr 8',
              description: 'Three eighth-grade placement tracks, up to Geometry.',
            },
          ],
        },
        {
          name: 'Science',
          courses: [
            { title: 'Exploratory Science', tag: 'Gr 5', description: 'The fifth-grade science course.' },
            { title: 'Physical Science', tag: 'Gr 6', description: 'The sixth-grade science course.' },
            { title: 'Life Science', tag: 'Gr 7', description: 'The seventh-grade science course.' },
            { title: 'Earth Science', tag: 'Gr 8', description: 'The eighth-grade science course.' },
          ],
        },
        {
          name: 'Social Studies',
          courses: [
            {
              title: 'Early Explorers to Westward Expansion in U.S. History',
              tag: 'Gr 5',
              description: 'The fifth-grade social studies course.',
            },
            { title: 'Ancient Civilizations', tag: 'Gr 6', description: 'The sixth-grade social studies course.' },
            {
              title: 'Modern World Civilizations',
              tag: 'Gr 7',
              description: 'The seventh-grade social studies course.',
            },
            { title: 'American Civilizations', tag: 'Gr 8', description: 'The eighth-grade social studies course.' },
          ],
        },
        {
          name: 'World Languages',
          courses: [
            {
              title: 'Exploratory Wheel',
              tag: 'Gr 5',
              description: 'A rotation through the school’s three language options.',
            },
            {
              title: 'Introduction (French, Latin, or Spanish)',
              tag: 'Gr 6',
              description: 'Students choose one of French, Latin, or Spanish to begin.',
            },
            { title: 'Level 1A', tag: 'Gr 7', description: 'The first half of Level 1 in the chosen language.' },
            { title: 'Level 1B', tag: 'Gr 8', description: 'The second half of Level 1 in the chosen language.' },
          ],
        },
        {
          name: 'Electives',
          courses: [
            {
              title: 'Fine Arts electives',
              tag: 'Gr 5–8',
              description:
                'Grade 5: Music (Band, Choir or Orchestra) and Visual Art · Grade 6: ACT 2, Art, Band, Choir, Orchestra, and Theatre · Grades 7–8: ACT 2, Art, Band, Choir, Creative Media, Digital Music, Exploratory Art, Guitar, MidKnight Knews, Orchestra, Stagecraft, and Ukulele.',
            },
            {
              title: 'Innovation electives',
              tag: 'Gr 5–8',
              description:
                'Grade 5 Knights Skills; Grade 6 Coding, Creative Media, Design Lab, RoboKnights; Grades 7–8 add 3D Solid Modeling and Innovation.',
            },
            {
              title: 'Personal Skills electives',
              tag: 'Gr 5–8',
              description:
                'Grade 5: Global Knights, Leadership, and Study Skills · Grade 6: Public Speaking and Study Skills · Grades 7–8: Game Changers, Kingdom Council (grade 8), Multicultural Studies, Speech & Debate, Study Hall, and The 24/7 Project.',
            },
            {
              title: 'Language Arts & Life Fitness',
              tag: 'Gr 5–8',
              description:
                'Both run as described strands across all four grades, without per-grade course titles published.',
            },
          ],
        },
      ],
    },
    {
      title: 'Upper School Courses',
      grades: 'Grades 9 – 12',
      teaser:
        '143 course entries across 11 departments — 21 AP courses on the guide’s AP list, 35+ honors, and 4 required units of Biblical Studies. Shown here as 129 entries: the French, Latin and Spanish sequences and Yearbook share a row each. The list shows 22 AP titles because the guide also describes AP Spanish Literature.',
      source: "Charlotte Christian US Course Curriculum Guide '26–27",
      sourceUrl:
        'https://www.charlottechristian.com/fs/resource-manager/view/e07cd151-2d20-44e0-a7db-f0b6d50ba314',
      departments: [
        {
          name: 'Biblical Studies',
          courses: [
            {
              title: 'Old Testament Survey',
              tag: 'Gr 9',
              description:
                'Covers the historical flow of the Old Testament, acquainting students with the background, content, and message of each book.',
            },
            {
              title: 'New Testament Survey',
              tag: 'Gr 10',
              description:
                'An overview of the New Testament books covering the validity of Scripture, geography of Bible lands, and the life of Messiah Jesus.',
            },
            {
              title: 'Christian Theology',
              tag: 'Gr 11',
              description:
                'Surveys the essential doctrines of the Christian faith using both systematic and historical theology to answer "What is a Christian?"',
            },
            {
              title: 'World Religions',
              tag: 'Gr 11',
              description:
                'Trains students to analyze and evaluate the truth claims of other faith systems, examining ancient, Eastern, Judaic, and Islamic religions plus cults.',
            },
            {
              title: 'Apologetics and Cultural Engagement',
              tag: 'Gr 12',
              description:
                'Equips students to articulate and live out their Christian faith, with first semester on apologetics and second on cultural engagement.',
            },
          ],
        },
        {
          name: 'English',
          courses: [
            {
              title: 'English 9',
              tag: 'Gr 9',
              description:
                'Introduces high-school-level critical thinking, reading comprehension, research, and writing through a Survey of Genres.',
            },
            {
              title: 'English 9 Honors',
              tag: 'Honors',
              description:
                'Differs from English 9 in intensity, pace, and depth, with more reading, independent work, and complex writing assignments.',
            },
            {
              title: 'English 10',
              tag: 'Gr 10',
              description:
                'A Survey of American Literature built on the questions "what does it mean to be an American" and "what does freedom mean," from a biblical perspective.',
            },
            {
              title: 'English 10 Honors',
              tag: 'Honors',
              description:
                'Differs from English 10 in intensity, pace, and depth, demanding mastery of abstract concepts.',
            },
            {
              title: 'English 11',
              tag: 'Gr 11',
              description:
                'A Survey of World Literature that reads literature of Latin America, Africa, and Asia around the question "What does it mean to be an engaged global citizen?"',
            },
            {
              title: 'English 11 Honors',
              tag: 'Honors',
              description:
                'Differs from English 11 in pace and depth with focused intensity on fine-tuning already strong writing skills.',
            },
            {
              title: 'English 12',
              tag: 'Gr 12',
              description:
                'A Survey of European Literature and Legacy examining adulthood, choices, and consequences from Greek and Roman classics through modern Europe and the colonial legacy.',
            },
            {
              title: 'English 12 Honors',
              tag: 'Honors',
              description:
                'Differs from English 12 in pace and depth with focused intensity on refining strong writing skills.',
            },
            {
              title: 'Advanced Placement English Language and Composition',
              tag: 'AP',
              description:
                'An intensive course teaching students to read purposefully for complexity and nuance and write persuasively for varied audiences.',
            },
            {
              title: 'Advanced Placement English Literature and Composition',
              tag: 'AP',
              description:
                'Focuses on reading, analyzing, and writing about imaginative literature — fiction, poetry, and drama — from various periods.',
            },
            {
              title: 'Introduction to Public Speaking',
              tag: 'Semester',
              description:
                'Equips students with practical techniques to control the fear of public speaking, fulfilling the speech graduation requirement.',
            },
            {
              title: "Children's Literature and Film Study",
              tag: 'Semester',
              description:
                'A general survey of children’s literature from early childhood books to young adult novels, pairing texts with their film versions.',
            },
            {
              title: 'Creative Writing',
              tag: 'Semester',
              description:
                'A workshop course in genres such as poetry, short story, humor and satire, personal essay, memoir, and creative nonfiction.',
            },
            {
              title: 'Sci-Fi and Fantasy: Literature and Film through a Biblical Lens',
              tag: 'Gr 10–12',
              description:
                'Explores classic science fiction and fantasy — Lewis, Tolkien, Rowling — examining themes, symbolism, and allegory from a Christian worldview.',
            },
            {
              title: 'Dystopian Literature and Film through a Biblical Lens',
              tag: 'Gr 10–12',
              description:
                'Examines Orwell, Huxley, and Collins through a Christian lens to analyze what happens when societies reject God to build a "perfect" world.',
            },
            {
              title: 'Poetry Workshop, Honors',
              tag: 'Honors',
              description:
                'A demanding course in both writing and critically analyzing poetry, covering rhythm, imagery, metaphor, and structure.',
            },
          ],
        },
        {
          name: 'Mathematics',
          courses: [
            {
              title: 'Algebra I',
              tag: 'Year',
              description:
                'Reviews pre-algebra skills and introduces integers, functions and graphs, equations and inequalities, linear and quadratic functions, and polynomials.',
            },
            {
              title: 'Geometry',
              tag: 'Year',
              description:
                'A thorough introduction to classical Euclidean geometry emphasizing deductive reasoning via lines, angles, triangles, circles, polygons, and solids.',
            },
            {
              title: 'Geometry Honors',
              tag: 'Honors',
              description:
                'Covers Euclidean geometry with a more formal, proof-centered approach and at a faster pace.',
            },
            {
              title: 'Algebra II',
              tag: 'Year',
              description:
                'Study of the real number system emphasizing functions and their properties, including matrices, polynomial, exponential, and rational functions.',
            },
            {
              title: 'Algebra II & Trigonometry',
              tag: 'Year',
              description:
                'Covers the Algebra II function content plus probability and a deeper understanding of trigonometric concepts.',
            },
            {
              title: 'Algebra II & Trigonometry Honors',
              tag: 'Honors',
              description:
                'A fast-paced course taking a deep look at the real number system, functions, probability, and trigonometry in detail.',
            },
            {
              title: 'Pre-Calculus',
              tag: 'Year',
              description:
                'Further development of modeling and applying linear, polynomial, exponential, trigonometric, power, and logarithmic functions plus sequences and series.',
            },
            {
              title: 'Pre-Calculus Honors',
              tag: 'Honors',
              description:
                'For students who enjoy mathematics without the depth or stress of an AP course, adding analytic trigonometry, vectors, and an introduction to limits.',
            },
            {
              title: 'Advanced Placement Pre-Calculus',
              tag: 'AP',
              description:
                'Covers the topics of a freshman college algebra course: functions in depth · analytic trigonometry · vectors · parametric and polar equations · analytic geometry · discrete math · students must take the AP exam in May.',
            },
            {
              title: 'Advanced Placement Calculus AB',
              tag: 'AP',
              description:
                'A college-level course following a first-semester college calculus curriculum covering limits, derivatives, and integrals; single-blocked.',
            },
            {
              title: 'Advanced Placement Calculus BC',
              tag: 'AP',
              description:
                'Follows first- and second-semester college calculus, adding sequences, infinite series, and parametric, vector, and polar functions; double-blocked.',
            },
            {
              title: 'Probability, Statistics and Finite Mathematics',
              tag: 'Year',
              description:
                'Develops statistics — collecting, organizing, analyzing, and interpreting data — plus an elementary introduction to probability.',
            },
            {
              title: 'Probability, Statistics and Finite Mathematics Honors',
              tag: 'Honors',
              description:
                'A fast-paced treatment of statistics and probability including distributions, statistical estimation and testing, and linear regression.',
            },
            {
              title: 'Advanced Placement Statistics',
              tag: 'AP',
              description:
                'Examines and simulates probability distributions to predict and estimate future events, analyzing relationships via correlation and regression.',
            },
            {
              title: 'Calculus III',
              tag: 'Post-AP',
              description:
                'Follows AP Calculus with multivariable functions, vector-valued functions, curvature, double and triple integrals, and differential equations.',
            },
          ],
        },
        {
          name: 'Science',
          courses: [
            {
              title: 'Biology',
              tag: 'Year',
              description:
                'Integrates class work with laboratory experience covering molecular life, cell structure and function, metabolism, genetics, and classification.',
            },
            {
              title: 'Biology Honors',
              tag: 'Honors',
              description:
                'For students with exceptional math and science skills, covering Biology topics with increased breadth and depth.',
            },
            {
              title: 'Chemistry',
              tag: 'Year',
              description:
                'Explores the composition, structure, properties, and transformation of matter through atomic theory, stoichiometry, bonding, and equilibrium.',
            },
            {
              title: 'Chemistry Honors',
              tag: 'Honors',
              description:
                'For students with exceptional aptitude in math and science, covering topics with increased breadth, depth, and lab time.',
            },
            {
              title: 'Physics',
              tag: 'Year',
              description:
                'A general overview of Newtonian mechanics plus electricity, magnetism, light, and sound, with heavy emphasis on hands-on laboratory work.',
            },
            {
              title: 'Physics Honors',
              tag: 'Honors',
              description:
                'Investigates matter from subatomic particles to galaxies, training students to solve problems scientifically through classical mechanics and E&M.',
            },
            {
              title: 'Advanced Placement Physics I',
              tag: 'AP',
              description:
                'Covers mechanics and fluids using an algebra-based approach, equivalent to the first semester of an introductory college physics course for non-science majors.',
            },
            {
              title: 'Advanced Placement Biology',
              tag: 'AP',
              description:
                'Focuses on college-level biological principles and methodology, investigating cell structure and function, genetics, and ecology in depth.',
            },
            {
              title: 'Advanced Placement Chemistry',
              tag: 'AP',
              description:
                'The equivalent of a general college chemistry course, investigating topics in depth and at a brisk pace.',
            },
            {
              title: 'Advanced Placement Environmental Science',
              tag: 'AP',
              description:
                'A college-level course that combines subjects to study ecosystems, human population dynamics, resource use, pollution, and climate change.',
            },
            {
              title: 'Environmental Science Honors',
              tag: 'Honors',
              description:
                'A hands-on elective that combines subjects to study how the parts of the natural world connect, identifying environmental problems and evaluating solutions.',
            },
            {
              title: 'Astronomy',
              tag: 'Gr 11–12',
              description:
                'Explores the cosmos including constellations, the solar system, radiation and matter, black holes, galaxies, and dark matter.',
            },
            {
              title: 'Anatomy/Physiology',
              tag: 'Year',
              description:
                'A survey of the structure, function, and interactive dynamics of the human body, with case studies and required dissections.',
            },
            {
              title: 'Forensic Science I',
              tag: 'Gr 11–12',
              description:
                'Applies basic biological, chemical, and physical science principles to crime scene investigation, from the crime scene to the courtroom.',
            },
            {
              title: 'Forensic Science II Honors',
              tag: 'Honors',
              description:
                'Applies advanced science principles to crime scenes, focusing on laws and evaluation of evidence through extensive lab work.',
            },
          ],
        },
        {
          name: 'Social Studies',
          courses: [
            {
              title: 'World History I: Ancient Civilizations',
              tag: 'Gr 9',
              description:
                'Studies geography, world religions, and major developments from early civilizations through the mid 1300–1400s.',
            },
            {
              title: 'World History I Honors: Ancient Civilizations',
              tag: 'Honors',
              description:
                'Differs in intensity and depth, with primary-source analysis, document-based questions, and more writing to prepare for AP World History.',
            },
            {
              title: 'World History II: The World and the West',
              tag: 'Year',
              description:
                'Surveys the period from about 1200 onward, exploring the political, religious, social, and ideological forces that shaped the modern world.',
            },
            {
              title: 'World History II Honors: The World and the West',
              tag: 'Honors',
              description:
                'Adds select honors-level topics, depth, and writing skills preparing students for future AP social studies courses.',
            },
            {
              title: 'Advanced Placement World History: Modern',
              tag: 'AP',
              description:
                'A college-level survey of major civilizations, events, religions, and ideologies from about 1200 through the end of the twentieth century.',
            },
            {
              title: 'United States History',
              tag: 'Year',
              description:
                'Surveys American history from Native American settlements to the end of the twentieth century against the backdrop of world and current events.',
            },
            {
              title: 'United States History Honors',
              tag: 'Honors',
              description:
                'Differs in intensity and depth, emphasizing examination of primary sources and writing assignments.',
            },
            {
              title: 'Advanced Placement United States History',
              tag: 'AP',
              description:
                'Studies cultural, economic, political, and social developments shaping the U.S. from about 1491 to the present.',
            },
            {
              title: 'American Government',
              tag: 'Semester',
              description:
                'Gives a broad-based understanding of the institutions and purposes of American government, the political process, and civil liberties.',
            },
            {
              title: 'American Government Honors',
              tag: 'Honors',
              description:
                'Covers American government in greater depth and requires a semester research paper on the inner workings of government.',
            },
            {
              title: 'Economics',
              tag: 'Semester',
              description:
                'Gives a broad-based understanding of the free-market economic system including macroeconomic and microeconomic elements.',
            },
            {
              title: 'Economics Honors',
              tag: 'Honors',
              description:
                'Covers economics in greater depth and requires a semester research paper demonstrating deeper analysis of economic theory.',
            },
            {
              title: 'Advanced Placement United States Government & Politics',
              tag: 'AP',
              description:
                'Gives a critical perspective on economics, politics, and government through general concepts and case studies of American political reality.',
            },
            {
              title: 'Psychology',
              tag: 'Semester',
              description:
                'An appreciation of the science of psychology across self, body, mind, environment, and mental health, integrating a Christian perspective.',
            },
            {
              title: 'Advanced Placement Psychology',
              tag: 'AP',
              description:
                'Studies the historical development and contemporary discipline of psychology across biology, cognition, and social functioning.',
            },
            {
              title: 'Sociology',
              tag: 'Semester',
              description:
                'Familiarizes students with various cultures and the problems resulting from people living in groups, covering deviance, family, and poverty.',
            },
            {
              title: 'Sports Psychology',
              tag: 'Semester',
              description:
                'An overview of psychological theories and research relating to sport and exercise participation at both individual and group levels.',
            },
          ],
        },
        {
          name: 'World Languages',
          courses: [
            {
              title: 'French I – IV Honors',
              tag: 'Year',
              description:
                'The French sequence emphasizing the five National World Language Standards from a biblical perspective; French III students take the AAPPL proficiency test.',
            },
            {
              title: 'Advanced Placement French Language and Culture',
              tag: 'AP',
              description: 'College-level French language and culture.',
            },
            {
              title: 'Latin I',
              tag: 'Year',
              description:
                'Introduces the language of the ancient Romans through texts on daily life, family, mythology, and travel.',
            },
            {
              title: 'Latin II – III Honors',
              tag: 'Year',
              description: 'The intermediate Latin sequence at standard and honors levels.',
            },
            {
              title: 'Latin IV Honors',
              tag: 'Honors',
              description: 'Reads Vulgate, Martial, Eutropius, Catullus, Ovid, and Caesar.',
            },
            {
              title: 'Advanced Placement Latin',
              tag: 'AP',
              description: 'Reads selections from Vergil’s Aeneid, Pliny the Younger’s Letters, and other classical, medieval, and Renaissance works.',
            },
            {
              title: 'Spanish I – IV Honors',
              tag: 'Year',
              description: 'The Spanish sequence building all four language skills across standard and honors levels.',
            },
            {
              title: 'Advanced Placement Spanish Language and Culture',
              tag: 'AP',
              description: 'Explores the six AP curriculum themes.',
            },
            {
              title: 'Advanced Placement Spanish Literature',
              tag: 'AP',
              description:
                'A survey of Peninsular and Latin American literature, taught as an independent study course.',
            },
          ],
        },
        {
          name: 'Technology & Innovation',
          courses: [
            {
              title: 'Computer Science I',
              tag: 'Semester',
              description:
                'Introduces foundational computer science concepts, digital representations of data, and programming and app design using Swift.',
            },
            {
              title: 'Computer Science II Honors',
              tag: 'Honors',
              description:
                'Teaches students to be app developers using iOS development tools, industry best practices, and design, prototype, and test of an original app.',
            },
            {
              title: 'Advanced Placement Computer Science',
              tag: 'AP',
              description:
                'Introduces computer science through programming, emphasizing object-oriented programming and design using Java, data structures, and algorithms.',
            },
            {
              title: 'Architectural Design',
              tag: 'Semester',
              description:
                'Introduces the fundamentals of Google SketchUp and AutoCAD with a focus on residential architecture.',
            },
            {
              title: 'Data Analysis',
              tag: 'Semester',
              description:
                'Uses Google Sheets, Excel, and Numbers to solve real-world problems while learning statistics, combinatorics, binary logic, and graph theory.',
            },
            {
              title: 'Digital Design & Animation I',
              tag: 'Semester',
              description:
                'A project-based dive into Adobe Photoshop and Animate for basic to intermediate graphic media and animation principles.',
            },
            {
              title: 'Digital Design & Animation II Honors',
              tag: 'Honors',
              description:
                'Builds on Digital Design I to write, illustrate, and animate a children’s book, and applies web design and augmented reality.',
            },
            {
              title: 'Engineering I',
              tag: 'Semester',
              description:
                'A hands-on, project-based course applying the engineering design process using 3D modeling software and 3D printers.',
            },
            {
              title: 'Engineering II Honors',
              tag: 'Honors',
              description:
                'Delves deeply into the engineering design process covering mechanisms, strength of materials and structures, automation, and kinematics.',
            },
            {
              title: 'iKNIGHTS',
              tag: 'Semester',
              description:
                'A student-run help desk support program in which students lead technology support, troubleshooting, and tech integration.',
            },
            {
              title: 'Robotics',
              tag: 'Semester',
              description:
                'Develops fundamentals of circuit and signal design, microcontroller programming, sensors, and autonomous operation using Boe-Bot and VEX v5.',
            },
          ],
        },
        {
          name: 'Fine Arts',
          courses: [
            {
              title: 'Art I',
              tag: 'Semester',
              description:
                'An introduction to visual art concepts across drawing, painting, graphic design, and ceramics.',
            },
            {
              title: 'Art II',
              tag: 'Year',
              description:
                'Creative development of artistic skills with 2D and 3D creations plus contextual art history.',
            },
            {
              title: 'Art III Honors',
              tag: 'Honors',
              description:
                'An advanced studio precursor to AP, building a portfolio across drawing, painting, collage, 3D, printmaking, and digital.',
            },
            {
              title: 'Advanced Placement Art and Design',
              tag: 'AP',
              description:
                'A portfolio in 2D art, 3D art, or drawing per College Board guidelines, with work beginning in summer; for eligible juniors and seniors.',
            },
            {
              title: 'Advanced Placement Art History',
              tag: 'AP',
              description: 'Art across the globe from prehistory to the present; open enrollment.',
            },
            {
              title: '3D Art and Design',
              tag: 'Semester',
              description:
                'Three-dimensional forms in a range of materials, including clay, plaster, wire, metal, wood, textiles, architectural models, and found objects.',
            },
            {
              title: 'Oil Painting',
              tag: 'Gr 10–12',
              description: 'Apprentice-model production of large works for real-life patrons.',
            },
            {
              title: 'Advanced Placement Music Theory',
              tag: 'AP',
              description:
                'Listed on the guide’s AP roster; the school publishes no course description for it.',
            },
            {
              title: 'Orchestra Honors',
              tag: 'Honors',
              description: 'A performance-based ensemble for concerts, chapels, and community events.',
            },
            {
              title: 'Wind Ensemble Honors',
              tag: 'Honors',
              description: 'The Upper School wind ensemble.',
            },
            {
              title: 'Chamber Ensemble Honors',
              tag: 'Zero Hour',
              description:
                'Chamber repertoire for strings, woodwinds, and brass, meeting at 7 a.m. twice weekly.',
            },
            {
              title: 'Jazz Band Honors',
              tag: 'Audition',
              description: 'Swing, Latin, rock, and funk with focus on improvisation.',
            },
            {
              title: 'Choir Honors',
              tag: 'Audition',
              description: 'The Zero Hour choral ensemble for experienced singers.',
            },
            {
              title: 'Choir',
              tag: 'Semester',
              description: 'An open-enrollment course developing music literacy and ensemble singing.',
            },
            {
              title: 'Introduction to Guitar',
              tag: 'Semester',
              description:
                'Chords, strumming, finger-style technique, and notation across classical, contemporary Christian, popular, and folk styles.',
            },
            {
              title: 'Vocal Workshop',
              tag: 'Semester',
              description:
                'Explores pop, jazz, folk, musical theatre, and art song with healthy vocal technique; satisfies fine arts or speech.',
            },
            {
              title: 'UKnight Worship Honors',
              tag: 'Audition',
              description: 'Leads worship in chapels with musician and production tracks.',
            },
            {
              title: 'Acting Studio (ACT I) Honors',
              tag: 'Audition',
              description:
                'An honors-level acting team with acting and production tracks competing in one-act competition.',
            },
            {
              title: 'Technical Theatre',
              tag: 'Semester',
              description:
                'Scenic design, set construction, properties, lighting, audio engineering, costume and make-up, stage management, and dramaturgy.',
            },
            {
              title: 'Dance',
              tag: 'Pass/fail',
              description:
                'A variety of dance genres from around the world, counting toward either PE or fine arts.',
            },
            {
              title: 'Digital Sound Design',
              tag: 'Semester',
              description: 'Recording and editing audio and video with Logic Pro X and Premiere Pro.',
            },
            {
              title: 'Digital Music I',
              tag: 'Semester',
              description: 'Creating beats and music in GarageBand using loops, MIDI, and music theory.',
            },
            {
              title: 'Digital Music II Honors',
              tag: 'Honors',
              description: 'Song recording, mixing, arranging, and composition in Logic Pro X.',
            },
            {
              title: 'Digital Photography',
              tag: 'Semester',
              description:
                'Camera operation, exposure, and visual composition; students supply their own DSLR.',
            },
            {
              title: 'Introduction to Film Production',
              tag: 'Semester',
              description: 'Writing, planning, shooting, and editing video using Celtx and Adobe Premiere.',
            },
            {
              title: 'Film Studies',
              tag: 'Semester',
              description: 'The making, history, and language of film and how films communicate worldview.',
            },
            {
              title: 'Broadcasting Honors (Knights Knews)',
              tag: 'Honors',
              description:
                'Produces a weekly news magazine airing to all upper school students and posted on YouTube.',
            },
          ],
        },
        {
          name: 'Personal Development',
          courses: [
            {
              title: 'Business I',
              tag: 'Semester',
              description:
                'Finance, marketing, entrepreneurship, management, economics, leadership, and human resources.',
            },
            {
              title: 'Business II',
              tag: 'Gr 11–12',
              description: 'Deeper business fundamentals plus personal finance.',
            },
            {
              title: 'Cross Cultural Communication',
              tag: 'Semester',
              description:
                'The communication process and a working knowledge of culture for meaningful global engagement.',
            },
            {
              title: 'Sports Sponsorship and NIL',
              tag: 'Gr 10–12',
              description:
                'Sponsorship in sport including the rules and laws surrounding name, image, and likeness.',
            },
            {
              title: 'Junior Seminar',
              tag: 'Required',
              description:
                'College fit, money and time management, relationships, and the basics of college admission including an application essay and activities résumé.',
            },
            {
              title: 'Logic and Debate',
              tag: 'Gr 10–12',
              description:
                'Truth, logic, and argumentation, formal and informal fallacies, and sound syllogisms; fulfills the speech requirement.',
            },
            {
              title: 'Personal Finance and Biblical Stewardship',
              tag: 'Semester',
              description:
                'Biblical principles of stewardship applied to spending, saving, credit, and debt.',
            },
            {
              title: 'Winterim',
              tag: 'Required',
              description:
                'One week in second semester of nontraditional enrichment courses, mission and service trips, and career shadowing (juniors and seniors only).',
            },
          ],
        },
        {
          name: 'PE & Life Skills',
          courses: [
            {
              title: 'Lifetime Fitness',
              tag: 'Required',
              description:
                'Aerobic exercise, movement training, nutrition, mental health, and strength training, required in Grade 9.',
            },
            {
              title: 'Athletic Conditioning',
              tag: 'Repeatable',
              description: 'Athletic strength and conditioning, pass/fail and repeatable to 1 credit.',
            },
            {
              title: 'Refereeing: Basketball I — Male',
              tag: 'Fall',
              description:
                'NFHS rules, game management, handling conflict, and 2-person crew mechanics preparing students for certification.',
            },
            {
              title: 'Refereeing: Basketball I — Female',
              tag: 'Fall',
              description:
                'NFHS rules, game management, handling conflict, and 2-person crew mechanics preparing students for certification.',
            },
            {
              title: 'Refereeing: Basketball II',
              tag: 'Spring',
              description: 'Advances to 3-person crew mechanics; runs on an alternate-year rotation.',
            },
          ],
        },
        {
          name: 'Journalism & Media',
          courses: [
            {
              title: 'Yearbook / Yearbook Honors',
              tag: 'Gr 10–12',
              description:
                'Produces the JK-12 yearbook, with honors credit available to juniors and seniors in their second or third year.',
            },
          ],
        },
      ],
    },
  ],
}

/* ── Covenant Day School ────────────────────────────────────────────────────
   THREE divisions. Covenant Day publishes curriculum for every division — the
   High School as named, level-qualified courses; JK-5 and 6-8 as per-grade
   subject areas with competency prose, plus genuinely named Specials, honors
   tracks and electives.

   Why an earlier pass shipped High School only: the academics pages are
   Finalsite, and each curriculum tile is a POST whose body is absent from the
   page HTML — it loads on click from
   /fs/elements/<element_id>?is_popup=true&post_id=<post_id>&show_post=true.
   A plain fetch of /academics/lower-school returns tile TITLES and zero course
   text, which reads exactly like a school that publishes nothing. That is a
   retrieval failure, not a confirmed absence; all 21 tile payloads are now
   captured verbatim in source-material/course-offerings/covenant-day/.

   Division order is High → Middle → Lower, and is LOAD-BEARING: the locale
   overlays key on index paths (covenant-day:divisions[0]...), so Middle and
   Lower are APPENDED at [1] and [2] rather than placed in grade order. Carmel
   Christian ships the same way. High School is reconciled against the
   /academics/high-school department tiles (86 entries); where the current
   2026-27 Profile matrix (Aug 2026) carries a course the academics page omits,
   the course is kept and says so (Psychology Honors, Theatre Tech, Intercultural
   Practicum: 89 in all). CP Statistics is on neither and was removed (plan
   consistency4, COV-T4). Descriptions condense the school's own
   catalog language, never invented prose. */
const COVENANT_DAY: CourseOfferings = {
  guideYear: '2026-27',
  divisions: [
    {
      title: 'High School Courses',
      grades: 'GRADES 9 – 12',
      teaser:
        '89 course entries across 9 departments: 86 on the academics page and three more in the 2026–27 profile. They include 17 Advanced Placement courses, a named Bible course for each of the four years, and a Restoration & Sustainability department, which is rare.',
      source:
        'Covenant Day High School academics page (department tiles), reconciled against the 2026-2027 High School Profile course matrix',
      sourceUrl: 'https://www.covenantday.org/academics/high-school',
      departments: [
        {
          name: 'English',
          courses: [
            { title: 'Language & Literature', tag: 'CP', description: 'The entry course of the four-year English sequence.' },
            { title: 'Language & Literature Honors', tag: 'Honors', description: 'The honors track of the entry course.' },
            { title: 'American Literature', tag: 'CP', description: 'The American-literature year of the sequence.' },
            { title: 'American Literature Honors', tag: 'Honors', description: 'Honors American literature.' },
            { title: 'Composition & Literature', tag: 'CP', description: 'Composition-focused year of the sequence.' },
            { title: 'Composition & Literature Honors', tag: 'Honors', description: 'Honors composition and literature.' },
            { title: 'British Literature', tag: 'CP', description: 'The British-literature capstone of the CP track.' },
            { title: 'Literature & Philosophy Honors', tag: 'Honors', description: 'The honors capstone — available for dual enrollment with Covenant College.' },
            { title: 'AP English Language & Composition', tag: 'AP', description: 'College-level rhetoric and argument; the exam is required.' },
            { title: 'AP English Literature & Composition', tag: 'AP', description: 'College-level literary analysis; the exam is required.' },
          ],
        },
        {
          name: 'Mathematics',
          courses: [
            { title: 'Algebra 1', tag: 'CP', description: 'The entry course of the math sequence.' },
            { title: 'Geometry', tag: 'CP', description: 'Euclidean geometry in the CP track.' },
            { title: 'Geometry Honors', tag: 'Honors', description: 'The honors geometry year.' },
            { title: 'Algebra 2', tag: 'CP', description: 'Second-year algebra.' },
            { title: 'Algebra 2 Honors', tag: 'Honors', description: 'Honors second-year algebra.' },
            { title: 'Liberal Arts Math', tag: 'CP', description: 'A college-preparatory math course.' },
            { title: 'Pre-Calculus', tag: 'CP', description: 'Functions and trigonometry before calculus.' },
            { title: 'Pre-Calculus Honors', tag: 'Honors', description: 'The honors pre-calculus year.' },
            { title: 'Calculus Honors', tag: 'Honors', description: 'Honors calculus — available for dual enrollment with Covenant College.' },
            { title: 'Statistics Honors', tag: 'Honors', description: 'Honors statistics — available for dual enrollment with Covenant College.' },
            { title: 'AP Calculus AB', tag: 'AP', description: 'College-level differential and integral calculus.' },
            { title: 'AP Calculus BC', tag: 'AP', description: 'The faster calculus track, through series; the school notes this offering may be impacted by student enrollment.' },
            { title: 'AP Statistics', tag: 'AP', description: 'College-level statistics.' },
          ],
        },
        {
          name: 'Science',
          courses: [
            { title: 'Biology', tag: 'CP', description: 'The entry lab science.' },
            { title: 'Biology Honors', tag: 'Honors', description: 'Honors biology.' },
            { title: 'Chemistry', tag: 'CP', description: 'Second lab science of the sequence.' },
            { title: 'Chemistry Honors', tag: 'Honors', description: 'Honors chemistry.' },
            { title: 'Anatomy & Physiology Honors', tag: 'Honors', description: 'Honors anatomy and physiology.' },
            { title: 'Health', tag: 'CP', description: 'The half-unit health requirement.' },
            { title: 'Sports & Exercise Science', tag: 'CP', description: 'Applied exercise science.' },
            { title: 'Sports & Exercise Science Honors', tag: 'Honors', description: 'The honors track of exercise science.' },
            { title: 'AP Biology', tag: 'AP', description: 'College-level biology.' },
            { title: 'AP Chemistry', tag: 'AP', description: 'College-level chemistry.' },
            { title: 'AP Environmental Science', tag: 'AP', description: 'College-level environmental science.' },
            { title: 'AP Physics', tag: 'AP', description: 'College-level physics.' },
          ],
        },
        {
          name: 'Social Studies',
          courses: [
            { title: 'World History', tag: 'CP', description: 'The entry history course.' },
            { title: 'World History Honors', tag: 'Honors', description: 'Honors world history.' },
            { title: 'U.S. History', tag: 'CP', description: 'The American-history year.' },
            { title: 'U.S. History Honors', tag: 'Honors', description: 'Honors U.S. history.' },
            { title: 'Government and Economics', tag: 'CP', description: 'The civics-and-economics capstone.' },
            { title: 'Government and Economics Honors', tag: 'Honors', description: 'The honors capstone.' },
            { title: 'Psychology Honors', tag: 'Honors', description: 'Honors psychology. It is listed in the 2026–27 profile, not on the academics page.' },
            { title: 'AP U.S. History', tag: 'AP', description: 'College-level American history.' },
            { title: 'AP U.S. Government & Politics', tag: 'AP', description: 'College-level U.S. government and politics.' },
            { title: 'AP European History', tag: 'AP', description: 'College-level European history.' },
            { title: 'AP Psychology', tag: 'AP', description: 'College-level psychology.' },
          ],
        },
        {
          name: 'Bible',
          courses: [
            { title: 'Old Testament Survey', tag: '9th Grade', description: 'The freshman Bible course; students are enrolled in a Bible course every year, and 3.5 units are required to graduate.' },
            { title: 'New Testament Survey', tag: '10th Grade', description: 'The sophomore Bible course, surveying the New Testament.' },
            { title: 'Christian Doctrine', tag: '11th Grade', description: 'The junior Bible course, working through Christian doctrine systematically.' },
            { title: 'Engaging the Culture - An Introduction to Apologetics and Worldviews', tag: '12th Grade', description: 'The senior Bible capstone in apologetics and competing worldviews.' },
          ],
        },
        {
          name: 'World Language',
          courses: [
            { title: 'Spanish 1', tag: 'CP', description: 'First-year Spanish.' },
            { title: 'Spanish 2', tag: 'CP', description: 'Second-year Spanish.' },
            { title: 'Spanish 3 Honors', tag: 'Honors', description: 'Third-year Spanish at honors level.' },
            { title: 'Spanish 4 Honors', tag: 'Honors', description: 'Fourth-year Spanish at honors level.' },
            { title: 'AP Spanish Language', tag: 'AP', description: 'College-level Spanish language.' },
            { title: 'French 1', tag: 'CP', description: 'First-year French.' },
            { title: 'French 2', tag: 'CP', description: 'Second-year French.' },
            { title: 'French 3 Honors', tag: 'Honors', description: 'Third-year French at honors level.' },
            { title: 'French 4 Honors', tag: 'Honors', description: 'Fourth-year French at honors level.' },
            { title: 'AP French', tag: 'AP', description: 'College-level French; the school notes this offering may be impacted by student enrollment.' },
            { title: 'Latin 2', tag: 'CP', description: 'Second-year Latin (the sequence starts in middle school).' },
            { title: 'Latin 3 Honors', tag: 'Honors', description: 'Third-year Latin at honors level.' },
            { title: 'Latin 4 Honors', tag: 'Honors', description: 'Fourth-year Latin at honors level.' },
            { title: 'AP Latin: Caesar and Vergil', tag: 'AP', description: 'College-level Latin, on the Caesar and Vergil syllabus.' },
          ],
        },
        {
          name: 'Fine Arts',
          courses: [
            { title: 'Choir', tag: 'CP', description: 'The high school choral ensemble as a credit course.' },
            { title: 'Choir Honors', tag: 'Honors', description: 'The honors choral track.' },
            { title: 'Symphonic Band', tag: 'CP', description: 'The concert band as a credit course.' },
            { title: 'Symphonic Band Honors', tag: 'Honors', description: 'The honors band track.' },
            // B (plan consistency4, COV-T9): the theater page says "Theater I-II"; this catalog and the profile list one Theatre course.
            { title: 'Theatre', tag: 'CP', description: 'The theatre performance course.' },
            { title: 'Theatre Tech', tag: 'CP', description: 'Technical theatre — sets, lighting, production. It is listed in the 2026–27 profile, not on the academics page.' },
            { title: 'Auditioned Theatre Honors', tag: 'Honors', description: 'The audition-entry honors company, with Performance or Technical tracks.' },
            { title: 'Worship Leadership', tag: 'CP', description: 'Credit-bearing worship-arts leadership.' },
            { title: 'Intro to Art', tag: 'CP', description: 'The entry visual-arts course.' },
            { title: 'Art 2D/3D', tag: 'CP', description: 'Second-level studio art in 2D and 3D tracks.' },
            { title: 'Ceramics', tag: 'CP', description: 'Studio ceramics.' },
            { title: 'Digital Photography', tag: 'CP', description: 'Digital photography.' },
            { title: 'Graphic Design', tag: 'CP', description: 'Design coursework.' },
            { title: 'Yearbook', tag: 'CP', description: 'Producing the school yearbook.' },
            { title: 'Yearbook Honors', tag: 'Honors', description: 'Producing the school yearbook at the honors level.' },
            { title: 'Studio Art Honors', tag: 'Honors', description: 'The pre-AP studio year.' },
            { title: 'AP Studio Art', tag: 'AP', description: 'The AP portfolio year, shown at the Art Talk exhibit.' },
          ],
        },
        {
          name: 'Restoration & Sustainability',
          courses: [
            { title: 'Augustine Literacy Project', tag: 'CP', description: 'A college-preparatory course in the Restoration & Sustainability department.' },
            { title: 'ContainIt', tag: 'CP', description: 'The department’s ContainIt course; the school’s ContainIt team transforms used shipping containers into livable space.' },
            { title: 'Intercultural Practicum', tag: 'CP', description: 'Applied cross-cultural engagement. It is listed in the 2026–27 profile, not on the academics page.' },
            { title: 'Intro to Engineering', tag: 'CP', description: 'The department’s engineering entry.' },
            { title: 'Restore525', tag: 'CP', description: 'The department’s service program as a credit course.' },
          ],
        },
        {
          name: 'Other',
          courses: [
            { title: 'Individual Research Project', tag: 'CP', description: 'A self-directed research course taken for credit.' },
            { title: 'Strength & Fitness Training', tag: 'CP', description: 'The Webb Fitness Center course; a PE credit is also earnable via two school sport seasons.' },
            { title: 'Student Assistant', tag: 'CP', description: 'A credit-bearing assistantship supporting a department or office.' },
          ],
        },
      ],
    },
    {
      title: 'Middle School Courses',
      grades: 'GRADES 6 – 8',
      teaser:
        'Seven subject areas per grade plus four named honors courses and a seven-course elective slate — Latin from 6th grade, Applied English in 6th and 7th.',
      source: 'Covenant Day Middle School Curriculum (academics page)',
      sourceUrl: 'https://www.covenantday.org/academics/middle-school',
      notPublished:
        'Covenant Day publishes per-grade subject areas and competencies for grades 6–8 rather than a full course catalog. The honors tracks and electives below are the school’s own named courses. The other rows are short summaries of what the school publishes for each grade and subject.',
      departments: [
        {
          name: '6th Grade',
          courses: [
            {
              title: 'Language Arts',
              tag: 'Gr 6',
              description:
                'Reading deeply through synthesis and analysis of fiction and nonfiction; all students get extra Applied English time to build thesis statements as the foundation for strong essays.',
            },
            {
              title: 'Math',
              tag: 'Gr 6',
              description:
                'Reviews arithmetic and number sense — decimal and fraction operations — before ratios and percentages, integers, variables, equations and inequalities, 2D and 3D geometry, and statistics.',
            },
            {
              title: 'Bible',
              tag: 'Gr 6',
              description:
                'An Old Testament survey, building on events and themes in scripture to deepen understanding of what the Bible teaches about God, humanity and self.',
            },
            {
              title: 'Science',
              tag: 'Gr 6',
              description:
                'Life Science — cells, heredity, DNA, viruses, bacteria, protists and fungi, animals, human body systems, plants and dissection, with lab experiments and projects.',
            },
            {
              title: 'Social Studies',
              tag: 'Gr 6',
              description:
                'US History Part 1 — the history and geography of the United States from the Jamestown Colony to the Civil War.',
            },
            {
              title: 'World Languages',
              tag: 'Gr 6',
              description:
                'Greek Mythology as the entry to Latin study in middle school; Spanish is offered as an elective.',
            },
            {
              title: 'Physical Education',
              tag: 'Gr 6',
              description:
                'Game skills and strategies with personal fitness goals, emphasizing life sports and healthy living.',
            },
          ],
        },
        {
          name: '7th Grade',
          courses: [
            {
              title: 'Language Arts',
              tag: 'Gr 7',
              description:
                'Persuasive, informative, narrative and research-based writing alongside complex texts, more advanced grammar, and Greek and Latin roots; all students get extra Applied English time.',
            },
            {
              title: 'English Honors',
              tag: 'Honors',
              description:
                'Deeper literary analysis within a biblical worldview — multi-paragraph argumentative essays with thesis, textual evidence and commentary, plus expository writing and accelerated language conventions.',
            },
            {
              title: 'Math',
              tag: 'Gr 7',
              description:
                'Ratios and proportional relationships, unit conversions, integers across all operations, order of operations and expressions, equations and inequalities, geometry, statistics and probability.',
            },
            {
              title: 'Math Honors (Pre-Algebra)',
              tag: 'Honors',
              description:
                'Introduces algebra through equations and inequalities, exponent rules, linear relations and functions, radicals, angle relationships, angles and polygons, and unit conversions.',
            },
            {
              title: 'Bible',
              tag: 'Gr 7',
              description:
                'The Gospels, woven together to show the life of Christ and his fulfillment of Scripture, alongside how to study the Bible and build a habit of personal devotions.',
            },
            {
              title: 'Science',
              tag: 'Gr 7',
              description:
                'Earth science — geology, oceanography, meteorology and astronomy, with lab experiments and projects.',
            },
            {
              title: 'Social Studies',
              tag: 'Gr 7',
              description:
                'The Reconstruction Era to the present day through a biblical lens, built on primary documents written by historical figures.',
            },
            {
              title: 'Latin IA',
              tag: 'Gr 7',
              description:
                'Continues the middle school Latin sequence that begins in 6th grade; Spanish is offered as an elective.',
            },
            {
              title: 'Physical Education',
              tag: 'Gr 7',
              description:
                'Game skills and strategies with personal fitness goals; students in grades 7–8 may also compete on Covenant Day athletic teams.',
            },
          ],
        },
        {
          name: '8th Grade',
          courses: [
            {
              title: 'Language Arts',
              tag: 'Gr 8',
              description:
                'Informative, narrative and research writing culminating in a research paper, with complex texts, advanced grammar, and cross-discipline research assignments.',
            },
            {
              title: 'English Honors',
              tag: 'Honors',
              description:
                'In-depth literary analysis across major literary themes, history and culture, with formal and informal responses, analytical essays and creative pieces, while students build syntax awareness and vocabulary.',
            },
            {
              title: 'Math',
              tag: 'Gr 8',
              description:
                'Introduces algebra through equations and inequalities, exponent rules, linear relations and functions, radicals, angle relationships, angles and polygons, and unit conversions.',
            },
            {
              title: 'Math Honors (Algebra)',
              tag: 'Honors',
              description:
                'The real number system, expressions, linear and quadratic equations and their graphs, inequalities, systems of equations, polynomials, relations, functions, radical expressions and equations, and rational expressions.',
            },
            {
              title: 'Bible',
              tag: 'Gr 8',
              description:
                'Acts and the Pauline Epistles, with practical application and learning to share one’s faith.',
            },
            {
              title: 'Science',
              tag: 'Gr 8',
              description:
                'Physical science — motion and forces, energy and waves (sound, light and electricity), magnetism and chemistry, with lab experiments and projects.',
            },
            {
              title: 'Social Studies',
              tag: 'Gr 8',
              description:
                'World History Part 1 — Mesopotamia, Ancient Egypt, Ancient Greece and Rome through the Middle Ages, including major world religions and how they relate to Christianity.',
            },
            {
              title: 'Latin IB',
              tag: 'Gr 8',
              description:
                'Completes the middle school Latin sequence; Spanish is offered as an elective.',
            },
            {
              title: 'Physical Education',
              tag: 'Gr 8',
              description:
                'Game skills and strategies with personal fitness goals; students may also compete on Covenant Day athletic teams.',
            },
          ],
        },
        {
          name: 'Electives',
          courses: [
            { title: 'CREATE', tag: 'Gr 6–8', description: 'One of seven electives; students choose two each year.' },
            { title: 'Art', tag: 'Gr 6–8', description: 'One of seven electives; students choose two each year.' },
            { title: 'Band', tag: 'Gr 6–8', description: 'One of seven electives; students choose two each year.' },
            { title: 'Spanish', tag: 'Gr 6–8', description: 'Offered as an elective alongside the required Latin sequence.' },
            { title: 'Drama', tag: 'Gr 6–8', description: 'One of seven electives; students choose two each year.' },
            { title: 'Choir', tag: 'Gr 6–8', description: 'One of seven electives; students choose two each year.' },
            { title: 'Broadcast Journalism', tag: 'Gr 6–8', description: 'One of seven electives; students choose two each year.' },
          ],
        },
      ],
    },
    {
      title: 'Lower School Courses',
      grades: 'JUNIOR KINDERGARTEN – GRADE 5',
      teaser:
        'Five subject areas described for each of seven grades, plus six named Specials. These include CREATE Junior, Spanish, and recorder in 4th grade before band instruments in 5th.',
      source: 'Covenant Day Lower School Curriculum (academics page)',
      sourceUrl: 'https://www.covenantday.org/academics/lower-school',
      notPublished:
        'Covenant Day publishes per-grade subject areas and competencies for JK–5 rather than a named-course catalog. The Specials below are the school’s own named courses. The other rows are short summaries of what the school publishes for each grade and subject.',
      departments: [
        {
          name: 'Junior Kindergarten',
          courses: [
            {
              title: 'Language Arts',
              tag: 'JK',
              description:
                'Phonics through directionality, letter sounds, at least 10 digraphs, CVC sound blending and 5 common exception words; retelling and predicting in comprehension; and forming most lowercase and capital letters.',
            },
            {
              title: 'Math',
              tag: 'JK',
              description:
                'Positional relationships and 2D shapes · comparing length, weight and capacity · counting to 20 and backward from 10 · number bonds to 5 and doubles to 10 · subitizing (knowing how many are in a small group without counting) to 5 · repeating patterns, sorting, and comparing quantities to 10.',
            },
            {
              title: 'Bible',
              tag: 'JK',
              description:
                'God’s love through short memorized Scripture passages and key Bible characters, with weekly chapel and lower school Missions Week.',
            },
            {
              title: 'Science and Social Studies',
              tag: 'JK',
              description:
                'Exploring the natural world — body parts, seasons, life cycles, plant growth and changing states of matter — alongside significant historical figures, past/present/future, other countries, and community helpers.',
            },
            {
              title: 'Art',
              tag: 'JK',
              description:
                'Imaginative role-play and performing for an audience, with nursery rhymes and songs alongside a range of materials, tools and art techniques.',
            },
          ],
        },
        {
          name: 'Kindergarten',
          courses: [
            {
              title: 'Language Arts',
              tag: 'K',
              description:
                'Phonological awareness, short vowel words and sight-word recognition; story retelling, listening comprehension and verbal reasoning; handwriting, sentence structure and writing stories.',
            },
            {
              title: 'Math',
              tag: 'K',
              description:
                'Math talks with manipulatives — counting and skip counting to 100, number recognition and formation 0–20, place value to 20, geometry, patterns, sorting, measurement, combinations of 10, graphing, estimating and calendar.',
            },
            {
              title: 'Bible',
              tag: 'K',
              description:
                'Friendship with God and others through group projects, activity centers and classroom community, with weekly chapel, Missions Week, memorized Scripture and Bible characters.',
            },
            {
              title: 'Science',
              tag: 'K',
              description:
                'God’s strength in the oceans, creative patterns through the seasons, and animal life cycles.',
            },
            {
              title: 'Social Studies',
              tag: 'K',
              description:
                'Explorers, pilgrims and Native Americans, famous artists and holidays, and world cultures and traditions as a way into empathy for others.',
            },
          ],
        },
        {
          name: 'First Grade',
          courses: [
            {
              title: 'Language Arts',
              tag: 'Gr 1',
              description:
                'Phonics and spelling through decoding and fluency · grammar covering parts of speech, capitalization and sentence types · comprehension from retelling to cause/effect and fact/opinion · personal narrative, opinion and informational writing.',
            },
            {
              title: 'Math',
              tag: 'Gr 1',
              description:
                'Place value to 100 and numbers to 120 · number bonds · addition and subtraction to 100 · ordinal numbers · 2D and 3D shapes · mental math · customary length and weight · picture and bar graphs · money · calendar and time.',
            },
            {
              title: 'Bible',
              tag: 'Gr 1',
              description:
                'Abraham, Isaac and Jacob, Joseph, Moses, Israel and the Promised Land · then Judges and Ruth, Samuel and Saul, David and Solomon · the divided kingdom, exile and return · Psalms and Proverbs.',
            },
            {
              title: 'Science',
              tag: 'Gr 1',
              description: 'Seasonal patterns, plants, light and sound waves, animal behaviors and habitats.',
            },
            {
              title: 'Social Studies',
              tag: 'Gr 1',
              description:
                'Safety, laws and responsible citizenship, with units on home, school and community, map skills, and past, present and future events.',
            },
          ],
        },
        {
          name: 'Second Grade',
          courses: [
            {
              title: 'Language Arts',
              tag: 'Gr 2',
              description:
                'Decoding and encoding short, long-vowel and multi-syllabic words · grammar through contractions and sentence types · comprehension including sequencing and verbal reasoning · expanded narrative and informational writing in print and cursive.',
            },
            {
              title: 'Math',
              tag: 'Gr 2',
              description:
                'Fact families to 20 · mental math and estimation · place value to 1,000 · 2- and 3-digit addition and subtraction · an introduction to fractions, multiplication and division · time · money · customary and metric measurement · bar-model problem solving.',
            },
            {
              title: 'Bible',
              tag: 'Gr 2',
              description:
                'An Old Testament review via the Jesse Tree and the intertestamental period (the years between the Old Testament and the New Testament) · then the New Testament: Jesus’ birth, ministry, miracles, parables, crucifixion and resurrection · closing with the early church and Paul’s journeys.',
            },
            {
              title: 'Science',
              tag: 'Gr 2',
              description:
                'The human body, life cycles, insects, oceanography, animal behaviors and interactions with matter.',
            },
            {
              title: 'Social Studies',
              tag: 'Gr 2',
              description:
                'Immigration, geography’s influence on communities, community helpers and resources, globes and map skills, holidays and world culture, plus how officials are elected and how history shapes a community’s heritage.',
            },
          ],
        },
        {
          name: 'Third Grade',
          courses: [
            {
              title: 'Language Arts',
              tag: 'Gr 3',
              description:
                'Spelling patterns, rules and syllable division · grammar across synonyms, antonyms, homonyms, prepositions and irregular verbs · comprehension through inference and author’s purpose · simple, compound and four sentence types in composition.',
            },
            {
              title: 'Math',
              tag: 'Gr 3',
              description:
                'Place value to 10,000, rounding, mental math and estimation · addition and subtraction to 10,000 · bar models for word problems · multiplication facts 0–12 · 1- and 2-digit multiplication and division · fractions and decimals · angles and lines · area and perimeter · measurement conversions.',
            },
            {
              title: 'Bible',
              tag: 'Gr 3',
              description:
                'Creation, the fall, Noah, the Tower of Babel, Abraham, Isaac, Jacob and Joseph · the Exodus, the ten commandments, the wilderness and the Promised Land · closing with a book study of Ephesians.',
            },
            {
              title: 'Science',
              tag: 'Gr 3',
              description: 'Forces and magnetism, the earth and the activity on it, plants, animals and fossils.',
            },
            {
              title: 'Social Studies',
              tag: 'Gr 3',
              description:
                'How events, individuals and ideas have shaped communities — especially Charlotte, NC — plus major landforms and their impact on people, industry and the economy, and the 13 American colonies.',
            },
          ],
        },
        {
          name: 'Fourth Grade',
          courses: [
            {
              title: 'Language Arts',
              tag: 'Gr 4',
              description:
                'Word analysis and fluency · vocabulary built with glossaries, dictionaries and thesauruses · morphology (word parts) and spelling rules · sentence parts and subject-verb agreement · comprehension through inference and the author’s viewpoint · writing for different purposes and audiences.',
            },
            {
              title: 'Math',
              tag: 'Gr 4',
              description:
                'Multi-digit operations · common multiples and factors · mean, median, mode and range · adding and subtracting fractions · decimals across all four operations · customary and metric measurement · perimeter and area · lines and angles · quadrilaterals, congruence and symmetry · multi-step bar models.',
            },
            {
              title: 'Bible',
              tag: 'Gr 4',
              description:
                'Philippians, Judges, Joshua, Kings Saul, David and Solomon, Ruth, Samuel, the divided kingdom, the feast of trumpets, the day of atonement, and the fruit of the spirit.',
            },
            {
              title: 'Science',
              tag: 'Gr 4',
              description:
                'Energy, speed and moving objects, waves, the earth’s features, natural hazards, and structures and functions.',
            },
            {
              title: 'Social Studies',
              tag: 'Gr 4',
              description:
                'North Carolina — its regions, history and government, and the environmental and technological factors shaping the state’s growth.',
            },
          ],
        },
        {
          name: 'Fifth Grade',
          courses: [
            {
              title: 'Language Arts',
              tag: 'Gr 5',
              description:
                'Parts of speech · analogies · subjects and predicates · prepositional phrases and clauses · comprehension across fiction, fantasy, biography, historical fiction, non-fiction and poetry · descriptive, narrative, expository and persuasive writing · literary analysis.',
            },
            {
              title: 'Math',
              tag: 'Gr 5',
              description:
                'Place value to 10,000,000 · mental math and estimation · multi-digit multiplication and division · fractions · bar-graph problem-solving models · algebraic thinking · area and perimeter · ratios · decimals and percents · graphs · probability · types of angles.',
            },
            {
              title: 'Bible',
              tag: 'Gr 5',
              description:
                '1 Peter, Old Testament covenants, Judah’s return, the writers of the Gospels, Rosh Hashanah, Yom Kippur, Hannukah, Passover, and Jesus’ birth, ministry, parables, death and resurrection.',
            },
            {
              title: 'Science',
              tag: 'Gr 5',
              description:
                'Chemical and physical property change, gravity, energy, photosynthesis and plant decomposition, and earth systems.',
            },
            {
              title: 'Social Studies',
              tag: 'Gr 5',
              description:
                'World and state geography, ancient Mesopotamia, Greece and Rome, Vikings, Medieval Europe, the Renaissance and Reformation, the Age of Exploration, and the Mayas, Incas and Aztecs.',
            },
          ],
        },
        {
          name: 'Specials',
          courses: [
            {
              title: 'Art',
              tag: 'JK–Gr 5',
              description:
                'Skill, craftsmanship, beauty, clarity, balance and other timeless elements practiced through painting, sketching, ceramics, printmaking, landscapes, portraits and many other projects, shown at the annual spring Art Walk.',
            },
            {
              title: 'Music',
              tag: 'JK–Gr 5',
              description:
                'Vocal, instrumental and percussion music by classical and modern composers · 4th grade learns recorder and 5th grade band instruments · a children’s choir for 4th and 5th graders (the music page says grades 3–5) · private piano, vocal and guitar lessons are available.',
            },
            {
              title: 'CREATE Junior',
              tag: 'JK–Gr 5',
              description:
                'Integrates technology and critical thinking with each grade’s content areas through science, technology, math and engineering — the precursor to the Middle School’s CREATE.',
            },
            {
              title: 'Spanish',
              tag: 'JK–Gr 5',
              description:
                'Teaches the language alongside the culture, studying the holidays, geography and traditions of Spanish communities.',
            },
            {
              title: 'Physical Education',
              tag: 'JK–Gr 5',
              description:
                'Weekly athletic skills and endurance work built on developmentally appropriate lessons, with the Turkey Trot and Field Day as highlights.',
            },
            {
              title: 'Library',
              tag: 'JK–Gr 5',
              description:
                'Finding books and developing research skills in print and online, with the Readers Are Leaders program encouraging reading for pleasure with a purpose.',
            },
          ],
        },
      ],
    },
  ],
}

/* ── Davidson Day School ────────────────────────────────────────────────────
   2026-2027 Upper School Course Catalog (~75 courses, 9 departments, 26 AP
   courses; 66 on the 2026-27 offerings grid). Davidson Day is NOT an IB World
   School — verified across all 71 catalog pages and the school profile — so no
   IB tags appear here. It is also the only school in this project that
   publishes no Lower School curriculum at all, which the cards state plainly. */
const DAVIDSON_DAY: CourseOfferings = {
  guideYear: '2026-27',
  divisions: [
    {
      title: 'Lower School Courses',
      grades: 'Age 2 – Grade 4',
      teaser:
        'Davidson Day describes Early Childhood and Lower School in general terms and does not publish a course or subject list.',
      source: 'Davidson Day Lower School & Early Childhood pages',
      sourceUrl: 'https://www.davidsonday.org/academics/lower-school',
      notPublished:
        'Davidson Day publishes no course lists, subject lists, or named curriculum programs for Early Childhood or Lower School. The Lower School runs an 8:1 student-to-faculty ratio.',
      departments: [
        {
          name: 'What is published',
          courses: [
            {
              title: 'Early Childhood Program',
              tag: 'Age 2 – JK',
              description:
                'Early Preschool (2s/3s), Preschool (3s/4s), and Junior Kindergarten (4s/5s) work on cognitive skills, language development, fine and gross motor skills, planning and focus skills, and emotional and social well-being.',
            },
          ],
        },
      ],
    },
    {
      title: 'Middle School Courses',
      grades: 'Grades 5 – 8',
      teaser:
        '10 named math courses plus Study Skills — the only Middle School courses Davidson Day publishes, via the Upper School catalog’s progression chart.',
      source: "Davidson Day Upper School Course Catalog '26–27, math progression (p.28)",
      sourceUrl: 'https://issuu.com/davidsondayschool/docs/2026-2027_upper_school_course_catalog',
      notPublished:
        'Davidson Day publishes no Middle School course catalog or curriculum guide. The math courses below come from the Upper School catalog’s progression chart; the rest of the Middle School page describes the program in general terms.',
      departments: [
        {
          name: 'Mathematics',
          courses: [
            {
              title: '5th Grade Math',
              tag: 'Gr 5',
              description: 'The entry point of the standard middle-school math sequence.',
            },
            {
              title: 'Accelerated Math 1',
              tag: 'Gr 5–6',
              description: 'The accelerated entry track, taken in Grade 5 or 6.',
            },
            { title: 'Math 1', tag: 'Gr 6', description: 'The standard sixth-grade course following 5th Grade Math.' },
            {
              title: 'Accelerated Math 2',
              tag: 'Gr 6–7',
              description: 'The accelerated course following Accelerated Math 1.',
            },
            {
              title: 'Accelerated Math 2/3',
              tag: 'Gr 6',
              description: 'A compressed combined course on the fastest track.',
            },
            { title: 'Math 2', tag: 'Gr 7', description: 'The standard seventh-grade course following Math 1.' },
            {
              title: 'Accelerated Math 3',
              tag: 'Gr 7–8',
              description: 'The accelerated course leading to Algebra 1 or Honors Algebra 1.',
            },
            { title: 'Math 3', tag: 'Gr 8', description: 'The standard eighth-grade course leading to Algebra 1.' },
            {
              title: 'Honors Algebra 1',
              tag: 'Honors',
              description: 'Upper-School-credit algebra taken as early as Grade 7 on the fastest track.',
            },
            {
              title: 'Honors Geometry',
              tag: 'Honors',
              description: 'Upper-School-credit geometry available in Grade 8.',
            },
          ],
        },
        {
          name: 'Other published detail',
          courses: [
            {
              title: 'Study Skills',
              tag: 'Gr 5–8',
              description:
                'Every Middle School student takes a study-skills course each year. The school describes it as four years of building the tools for success.',
            },
            {
              title: 'Upper School course access',
              tag: 'Gr 7–8',
              description:
                'Middle School students may take Upper School world language and mathematics courses; those credits count toward graduation but are excluded from Upper School GPA.',
            },
          ],
        },
      ],
    },
    {
      title: 'Upper School Courses',
      grades: 'Grades 9 – 12',
      teaser:
        '86 catalogued courses across 9 departments — 26 AP courses, post-AP Calculus III, and three Diploma Distinction tracks. Shown here as 87 entries, adding the AFAR International Research fieldwork program.',
      source: "Davidson Day Upper School Course Catalog '26–27",
      sourceUrl: 'https://issuu.com/davidsondayschool/docs/2026-2027_upper_school_course_catalog',
      departments: [
        {
          name: 'English',
          courses: [
            {
              title: 'English I',
              tag: 'Gr 9',
              description:
                'A survey of literary genres built on The Crucible, Romeo and Juliet, and Of Mice and Men, with sustained academic-writing practice.',
            },
            {
              title: 'English I Honors',
              tag: 'Honors',
              description:
                'The English I sequence at an accelerated, more intensive pace, entered by recommendation of eighth-grade teachers.',
            },
            {
              title: 'English II',
              tag: 'Gr 10',
              description:
                'Study of Beowulf, Othello, and Animal Farm alongside short-story and poetry units, emphasizing deeper meaning and implication in texts.',
            },
            {
              title: 'English II Honors',
              tag: 'Honors',
              description:
                'Reads fiction and nonfiction such as A Long Way Gone, Much Ado About Nothing, and Predictably Irrational, extending English II skills through guided, step-by-step responses and added writing.',
            },
            {
              title: 'English III Honors',
              tag: 'Honors',
              description:
                'A literature-based course reading novels such as 1984, The Stranger, The Great Gatsby, and Frankenstein, building literary analysis and argument construction.',
            },
            {
              title: 'English IV Honors',
              tag: 'Honors',
              description:
                'First semester explores the literary voice of the American South; second semester is a seminar on Shakespeare’s comedies.',
            },
            {
              title: 'AP English Language and Composition',
              tag: 'AP',
              description:
                'A writing- and reading-intensive study of rhetoric in which students learn to analyze and construct effective arguments.',
            },
            {
              title: 'AP English Literature and Composition',
              tag: 'AP',
              description:
                'Composition and literary analysis across genres, examining representative British and American novels and plays from the sixteenth century on.',
            },
            {
              title: 'Creative Writing Honors',
              tag: 'Honors',
              description:
                'An honors elective workshop in poetry, life writing, and fiction, culminating in portfolios and a self-designed final project. The 2026–27 profile marks it not offered this year.',
            },
            {
              title: 'Introduction to Yearbook',
              tag: 'Elective',
              description:
                'Students produce the Revolution yearbook while learning journalistic writing, photography, interviewing, and ad sales.',
            },
            {
              title: 'Yearbook Honors',
              tag: 'Honors',
              description:
                'Advanced yearbook students take leadership roles in theme, layout, staff training, and business campaigns.',
            },
          ],
        },
        {
          name: 'Mathematics',
          courses: [
            {
              title: 'Algebra I',
              tag: 'Gr 9–12',
              description:
                'Introduces the fundamental concepts of algebra and their multiple representations, including linear and quadratic equations and polynomials.',
            },
            {
              title: 'Algebra I Honors',
              tag: 'Honors',
              description:
                'The Algebra I curriculum at an accelerated pace, entered from Accelerated Math 3 or Honors Prealgebra.',
            },
            {
              title: 'Geometry',
              tag: 'Gr 9–12',
              description:
                'Classical Euclidean geometry — congruence, similarity, solid and analytic geometry, and right-triangle trigonometry — with emphasis on proof.',
            },
            {
              title: 'Geometry Honors',
              tag: 'Honors',
              description:
                'Geometry covered at a faster pace and greater depth, requiring Honors Algebra I and departmental approval.',
            },
            {
              title: 'Algebra II',
              tag: 'Gr 10–12',
              description:
                'Polynomial functions in depth plus rational and square-root functions, complex numbers, and logarithmic and exponential models, with graphing-calculator work integral.',
            },
            {
              title: 'Algebra II/Trigonometry Honors',
              tag: 'Honors',
              description:
                'The Algebra II curriculum with trigonometric functions added, requiring Geometry Honors and summer work.',
            },
            {
              title: 'Precalculus',
              tag: 'Gr 11–12',
              description:
                'Combines trigonometry, geometry, and algebra concepts needed for calculus, strengthening understanding of algebraic and transcendental functions.',
            },
            {
              title: 'AP Precalculus',
              tag: 'AP',
              description:
                'College Board–aligned study of polynomial, rational, exponential, logarithmic, and trigonometric functions emphasizing modeling.',
            },
            {
              title: 'Honors Calculus',
              tag: 'Honors',
              description:
                'An advanced course covering limits, continuity, derivatives, the Fundamental Theorems, and integration techniques.',
            },
            {
              title: 'AP Calculus AB',
              tag: 'AP',
              description:
                'A college-level introduction to differential and integral calculus applied to change, motion, and accumulation.',
            },
            {
              title: 'AP Calculus BC',
              tag: 'AP',
              description: 'Extends Calculus AB with parametric, polar, and vector functions plus sequences and series.',
            },
            {
              title: 'Calculus III Honors: Multivariable Calculus and Linear Algebra',
              tag: 'Post-AP',
              description:
                'Semester courses extending calculus into higher dimensions plus linear algebra topics; weighted 1.0 like an AP.',
            },
            {
              title: 'AP Statistics',
              tag: 'AP',
              description:
                'Major concepts and tools for collecting, analyzing, and drawing conclusions from data, spanning sampling, probability, and inference.',
            },
          ],
        },
        {
          name: 'History & Social Sciences',
          courses: [
            {
              title: 'Civics and Deliberative Democracy',
              tag: 'Gr 9',
              description:
                'A foundational humanities course rooted in constitutional principles, using research, position papers, and structured debate.',
            },
            {
              title: 'Civics Honors',
              tag: 'Honors',
              description:
                'The Civics course with harder analysis, primary-source interpretation, and AP-style writing prompts to prepare for AP World History.',
            },
            {
              title: 'World History Honors',
              tag: 'Gr 10',
              description: 'Meets the sophomore World History requirement, which AP World History (Modern) also meets; the school publishes no description of this Honors course.',
            },
            {
              title: 'AP World History (Modern)',
              tag: 'AP',
              description:
                'A college-level survey from roughly 1200 CE forward, covering global integration, industrialization, colonialism, and ideological conflict.',
            },
            {
              title: 'U.S. History Honors',
              tag: 'Honors',
              description:
                'Surveys United States history from the peopling of North America to the present through diverse viewpoints and primary-source argumentation.',
            },
            {
              title: 'AP U.S. History',
              tag: 'AP',
              description:
                'A college-level survey with substantially greater reading — primary documents, cartoons, maps, data sets — pushing students to work like historians.',
            },
            {
              title: 'AP European History',
              tag: 'AP',
              description:
                'Investigates significant European events and processes from about 1450 to the present.',
            },
            {
              title: 'AP Microeconomics',
              tag: 'AP',
              description:
                'Principles of economics applied to individual producers and consumers; offered 2026-2027 on an alternate-year rotation.',
            },
            {
              title: 'AP Macroeconomics',
              tag: 'AP',
              description:
                'Principles of economics applied to the economic system as a whole; offered 2027-2028 on an alternate-year rotation.',
            },
            {
              title: 'AP Psychology',
              tag: 'AP',
              description:
                'The systematic, scientific study of human behavior and thought — learning, motivation, memory, neuroanatomy — with experimental design work.',
            },
            {
              title: 'AP U.S. Government and Politics',
              tag: 'AP',
              description:
                'Cultivates understanding of U.S. government through data and text analysis of constitutionalism, liberty and order, and civic participation.',
            },
            {
              title: 'Anthropology Honors',
              tag: 'Honors',
              description:
                'A systematic overview of anthropology’s four subfields — cultural, physical, archaeology, and linguistics.',
            },
          ],
        },
        {
          name: 'Science',
          courses: [
            {
              title: 'Conceptual Physics',
              tag: 'Gr 9',
              description:
                'Waves, sound, and light, then mechanics and electric circuits, with mathematical models limited to Algebra I concepts.',
            },
            {
              title: 'Physics Honors',
              tag: 'Honors',
              description: 'The same physics sequence adding Geometry-level mathematical modeling.',
            },
            {
              title: 'AP Physics 1',
              tag: 'AP',
              description:
                'Algebra-based introductory college physics covering kinematics, dynamics, energy, momentum, torque, gravitation, and fluids.',
            },
            {
              title: 'AP Physics 2',
              tag: 'AP',
              description:
                'Algebra-based second-semester college physics covering fluids, thermodynamics, electricity and magnetism, optics, and modern physics.',
            },
            {
              title: 'Chemistry',
              tag: 'Gr 10',
              description:
                'Fundamental principles of chemistry — matter, atomic structure, reactions, stoichiometry, bonding, kinetics and equilibrium — with quantitative labs.',
            },
            {
              title: 'Chemistry Honors',
              tag: 'Honors',
              description:
                'Chemistry with strong emphasis on critical thinking, independent lab investigation, and writing.',
            },
            {
              title: 'AP Chemistry',
              tag: 'AP',
              description:
                'A college-level chemistry foundation covering atomic structure, intermolecular forces, kinetics, thermodynamics, and equilibrium.',
            },
            {
              title: 'Biology',
              tag: 'Gr 11',
              description:
                'Major principles of modern biology — organization of life, cell structure and division, DNA, genetics, evolution, and ecology.',
            },
            {
              title: 'Biology Honors',
              tag: 'Honors',
              description:
                'Biology in greater depth and at a harder level, adding inquiry learning with current research data and independent experiment design.',
            },
            {
              title: 'AP Biology',
              tag: 'AP',
              description:
                'College-level biology organized around molecules and cells, individual organisms, and populations, with significant independent work.',
            },
            {
              title: 'AP Environmental Science',
              tag: 'AP',
              description:
                'Inquiry-based study of the natural world organized around energy transfer, earth-system interactions, species interactions, and sustainability.',
            },
            {
              title: 'Human Anatomy and Physiology Honors',
              tag: 'Honors',
              description:
                'A comprehensive study of human body structure and function via medical case studies, microscopy, and dissection.',
            },
          ],
        },
        {
          name: 'World Languages',
          courses: [
            {
              title: 'French I',
              tag: 'Gr 9–12',
              description:
                'Beginning French developing the four skill areas in culturally appropriate contexts, with emphasis on interpretive skills before production.',
            },
            {
              title: 'French II',
              tag: 'Year',
              description:
                'Builds French vocabulary around family, education, food, travel, and daily routines using authentic resources.',
            },
            {
              title: 'French III Honors',
              tag: 'Honors',
              description:
                'Applies interpersonal, presentational, and interpretive skills through authentic texts, songs, and videos.',
            },
            {
              title: 'French IV Honors',
              tag: 'Honors',
              description:
                'Works almost exclusively from authentic resources toward full communication in French, extending into the African Francophone world.',
            },
            {
              title: 'French V Honors',
              tag: 'Honors',
              description:
                'Typically taken as preparation for AP French Language and Culture, taught on a two-year rotation with the AP course.',
            },
            {
              title: 'AP French Language and Culture',
              tag: 'AP',
              description:
                'The culminating French course organized around six themes and taught almost exclusively in French.',
            },
            {
              title: 'Spanish I',
              tag: 'Gr 9–12',
              description:
                'Introductory Spanish covering thematic and grammatical units, moving toward novice-level production with authentic songs and video.',
            },
            {
              title: 'Spanish II',
              tag: 'Year',
              description:
                'Expands vocabulary through units on education, family, daily life, travel, and traditions across twelve Spanish-speaking countries.',
            },
            {
              title: 'Spanish III Honors',
              tag: 'Honors',
              description:
                'Sharpens all four skills through units on travel, relationships, beauty, and health while adding advanced grammar.',
            },
            {
              title: 'Spanish IV Honors',
              tag: 'Honors',
              description:
                'In-depth cultural study using authentic resources and academic vocabulary, emphasizing conversation and complex written expression.',
            },
            {
              title: 'Spanish V Honors: Cultural Topics',
              tag: 'Honors',
              description:
                'Explores in-depth cultural themes through authentic fiction, film, and documentaries, taught almost exclusively in Spanish.',
            },
            {
              title: 'AP Spanish Language and Culture',
              tag: 'AP',
              description:
                'Explores culture in contemporary and historical contexts, developing awareness of cultural products, practices, and perspectives.',
            },
            {
              title: 'AP Spanish Literature and Culture',
              tag: 'AP',
              description:
                'One of the school’s AP courses, but not offered this year (2026–27 profile). The school does not publish a description of it.',
            },
          ],
        },
        {
          name: 'Participation in the Arts',
          courses: [
            {
              title: 'Photography I',
              tag: 'Year',
              description:
                'Fundamentals of photography and the camera — composition, light, the exposure triangle, and Adobe Lightroom — culminating in a portfolio.',
            },
            {
              title: 'Photography II',
              tag: 'Year',
              description:
                'Continues photographic technique and post-production while developing individual point of view.',
            },
            {
              title: 'Photography III',
              tag: 'Year',
              description:
                'For serious student photographers mastering the digital SLR, advanced editing, and personal style, producing their own websites.',
            },
            {
              title: 'Studio I',
              tag: 'Year',
              description:
                'Introduces foundational concepts and skills across two- and three-dimensional artmaking, including observational drawing and ceramics.',
            },
            {
              title: 'Studio II Honors',
              tag: 'Honors',
              description:
                'Builds on Studio I with longer-term projects, regular critique, and written artist reflections as preparation for AP Studio Art.',
            },
            {
              title: 'Portfolio',
              tag: 'Gr 11–12',
              description:
                'Upperclassmen develop an individualized year-long project plan with the instructor in a medium or subject of their choice.',
            },
            {
              title: 'AP Studio Art',
              tag: 'AP',
              description:
                'Students develop a portfolio of works representing a sustained investigation into a common visual theme for College Board judges.',
            },
            {
              title: 'Performance Ensemble',
              tag: 'Audition',
              description:
                'A select company of actors researching, rehearsing, and performing challenging theatre, also appearing in school productions.',
            },
            {
              title: 'Contemporary Ensemble',
              tag: 'No audition',
              description:
                'Davidson Day’s "School of Rock" — students learn and perform contemporary pop and rock music with parts adjusted to each player’s level.',
            },
            {
              title: 'Modern Music',
              tag: 'Year',
              description:
                'A blend of history, musicology, and popular culture covering the last hundred years, with original composition in GarageBand. The 2026–27 profile marks it not offered this year.',
            },
            {
              title: 'Film Studies & Production',
              tag: 'Year',
              description:
                'Teaches film appreciation — history, genre, elements, cultural impact — alongside entry-level digital video editing and production.',
            },
          ],
        },
        {
          name: 'Technology & Computer Science',
          courses: [
            {
              title: 'Introduction to Computer Coding',
              tag: 'Independent',
              description:
                'Foundational Python programming covering variables, conditionals, loops, functions, and basic data structures with a faculty mentor.',
            },
            {
              title: 'AP Computer Science Principles',
              tag: 'AP',
              description:
                'Foundational computer-science ideas — computational thinking, algorithms, data, the internet, and the ethics of technology.',
            },
            {
              title: 'AP Computer Science A',
              tag: 'AP',
              description:
                'College-level object-oriented programming in Java covering classes, control structures, methods, arrays, and recursion.',
            },
          ],
        },
        {
          name: 'Physical Education',
          courses: [
            {
              title: 'Weight Training',
              tag: 'Year',
              description:
                'Supervised muscular, cardiovascular, agility, and endurance training with emphasis on safe technique and lifelong fitness habits.',
            },
            {
              title: 'Intro to Sports Medicine',
              tag: 'Year',
              description:
                'Fundamentals of sports medicine and its careers, covering anatomy, injuries, evaluation, and taping across two semesters.',
            },
          ],
        },
        {
          name: 'Electives & Distinctions',
          courses: [
            {
              title: 'Financial Literacy Honors',
              tag: 'Honors',
              description:
                'Introduces how businesses operate and compete, financial and equities markets, and practical personal finance, with a Wharton competition.',
            },
            {
              title: 'AP Business w/ Personal Finance',
              tag: 'AP',
              description:
                'A comprehensive introduction to business principles and personal finance through case studies, research projects, and applied simulations.',
            },
            {
              title: 'Honors Social Entrepreneurship',
              tag: 'Honors',
              description:
                'Applies business principles to social, environmental, and community challenges through project-based learning with local organizations.',
            },
            {
              title: 'AP with WE Service',
              tag: 'AP',
              description:
                'Combines college-level academic study with sustained field-based service learning alongside local nonprofit partners.',
            },
            {
              title: "Middle School TA",
              tag: 'Gr 10–12',
              description:
                'Upper School students serve as instructional partners in middle-school classrooms and lead mini-lessons, with monthly seminars on teaching.',
            },
            {
              title: 'Research Methods Honors',
              tag: 'Gr 11',
              description:
                'A foundational Diploma Distinctions course teaching scholarly research through biweekly seminars, culminating in a formal Capstone abstract.',
            },
            {
              title: 'Capstone Research Honors',
              tag: 'Gr 12',
              description:
                'The senior-year component of the Diploma Distinctions program supporting the Senior Capstone Research Project.',
            },
            {
              title: 'AFAR International Research',
              description:
                'Accredited, expert-led archaeological fieldwork abroad at Maya, medieval Spanish, and Roman Portuguese sites.',
            },
            {
              title: 'Forensics & Zoology Honors',
              tag: 'Honors',
              description:
                'A core option for the STEMM Distinction, but not offered this year (2026–27 profile). The school does not publish a description of it.',
            },
            {
              title: 'Independent Study',
              tag: 'Pass/Fail',
              description:
                'A student-designed course of study with a faculty supervisor, requiring an approved abstract and syllabus; excluded from GPA.',
            },
          ],
        },
      ],
    },
  ],
}

/* ── Carmel Christian School ────────────────────────────────────────────────
   High School: the 2027-28 Course Description Guide, one entry per level (a
   subject offered at Pathways, Standard, Honors or AP is a separate entry for
   each). Middle School: the 2026-27 guide, one row per class on its p. 2 grid.
   Lower School: the 2026-27 guide, one row per subject, since it describes
   subjects by grade rather than titled courses. All three are Calaméo
   flipbooks with no text layer, read on screen page by page; the descriptions
   are our short summaries of them. */
const CARMEL_CHRISTIAN: CourseOfferings = {
  // Follows the High School guide.
  guideYear: '2027-28',
  divisions: [
    {
      title: 'High School Courses',
      grades: 'GRADES 9 – 12',
      // Rebuilt 2026-11-22 (plan consistency5, step 5b) from the 2026-27 guide; moved to the 2027-28
      // guide 2026-12-19 (plan carmelrefresh, user decision), read page by page in Chrome and saved in
      // the research record. One entry per level. Math 1 and Math 4 are counted as Standard plus the
      // bulleted Pathways level, like the guide's other paired courses: the count's only judgment.
      // Descriptions are our short summaries of the guide's text (plan carmelcourses, 2027-01-02). The guide
      // lists Pathways on its p. 4 grid and describes it nowhere, so those rows say only that it is offered.
      teaser:
        '90 course entries (67 distinct titles) across 9 departments — including 16 Advanced Placement courses — from the school’s 2027-28 Course Description Guide.',
      source: 'Carmel Christian 2027-2028 High School Course Description Guide',
      sourceUrl: 'https://www.calameo.com/read/0032036193f3204704d93',
      departments: [
        {
          name: 'Bible',
          courses: [
            // Grade per course: the 2026-27 High School Graduation Requirements PDF (Freshman to Senior Year under "Bible (4)").
            { title: 'Biblical Foundations', tag: 'Gr 9', description: 'The nature and authority of Scripture, the Bible as one story, and the principles of Christian living.' },
            { title: 'Apologetics', tag: 'Gr 10', description: 'How to explain and support the Christian faith, and how it answers questions raised in modern society.' },
            { title: 'Introduction to Worldviews', tag: 'Gr 11', description: 'The Christian worldview beside five others: secularism, Marxism, postmodernism, new spirituality and Islam.' },
            { title: 'Understanding the Culture', tag: 'Gr 12', description: 'The final Bible course, on applying a Christian worldview to current issues and everyday conversations.' },
          ],
        },
        {
          name: 'English',
          courses: [
            { title: 'Genres and Themes', tag: 'Pathways', description: 'Genres and Themes at the Pathways level, offered beside the standard and honors levels.' },
            { title: 'Genres and Themes', tag: 'Standard', description: 'Short stories, novels, poetry and drama, with writing, presentations, grammar and vocabulary.' },
            { title: 'Genres and Themes', tag: 'Honors', description: 'The Genres and Themes course in greater depth, with more independent reading and more complex writing.' },
            { title: 'American Literature', tag: 'Pathways', description: 'American Literature at the Pathways level, offered beside the standard and honors levels.' },
            { title: 'American Literature', tag: 'Standard', description: 'Prose and poetry by American writers from the major periods, read in the context of each writer’s life and times.' },
            { title: 'American Literature', tag: 'Honors', description: 'The American Literature course in greater depth, with more independent reading and more advanced concepts.' },
            { title: 'British Literature', tag: 'Pathways', description: 'British Literature at the Pathways level, offered beside the standard and honors levels.' },
            { title: 'British Literature', tag: 'Standard', description: 'British writing from the Anglo-Saxon period to the early 20th century, with the history behind each work and several kinds of writing.' },
            { title: 'British Literature', tag: 'Honors', description: 'The British Literature course in greater depth, with more independent reading and more complex writing.' },
            { title: 'World Literature', tag: 'Pathways', description: 'World Literature at the Pathways level, offered beside the standard and honors levels.' },
            { title: 'World Literature', tag: 'Standard', description: 'Major works from many cultures and genres, with regular writing and class discussion at the center.' },
            { title: 'World Literature', tag: 'Honors', description: 'The World Literature course in greater depth, with more independent reading, complex writing and abstract ideas.' },
            { title: 'AP English Language & Composition', tag: 'AP', description: 'How writers use purpose, audience and style, studied through prose from many periods, with frequent timed essays.' },
            { title: 'AP English Literature & Composition', tag: 'AP', description: 'Close reading of major works by writers such as Shakespeare and Ibsen, with discussion and timed essays at a fast pace.' },
          ],
        },
        {
          name: 'Mathematics',
          courses: [
            { title: 'Math 1', tag: 'Pathways', description: 'Math 1 at the Pathways level, offered beside the standard level.' },
            { title: 'Math 1', tag: 'Standard', description: 'Algebra, geometry and functions, with linear, quadratic and exponential relationships.' },
            { title: 'Math 2', tag: 'Pathways', description: 'Math 2 at the Pathways level, offered beside the standard and honors levels.' },
            { title: 'Math 2', tag: 'Standard', description: 'Quadratic functions and equations, geometry with proofs, and probability, building on Math 1.' },
            { title: 'Math 2', tag: 'Honors', description: 'The Math 2 topics in more depth and at a faster pace, with more independent problem solving.' },
            { title: 'Math 3', tag: 'Pathways', description: 'Math 3 at the Pathways level, offered beside the standard and honors levels.' },
            { title: 'Math 3', tag: 'Standard', description: 'Polynomial and rational expressions, logarithms, trigonometry, geometry and statistics in one combined course.' },
            { title: 'Math 3', tag: 'Honors', description: 'A faster course on the Math 3 topics, with added advanced content such as proofs.' },
            { title: 'Math 4', tag: 'Pathways', description: 'Math 4 at the Pathways level, offered beside the standard level.' },
            { title: 'Math 4', tag: 'Standard', description: 'Advanced algebra, functions, trigonometry and statistics, to prepare for first-year college math.' },
            { title: 'Probability & Statistics', tag: 'Standard', description: 'Exploring data, planning a study, probability, and drawing conclusions from data.' },
            { title: 'Probability & Statistics', tag: 'Honors', description: 'A college-level look at the same topics, in which students plan, run and analyze a study of their own.' },
            { title: 'AP Precalculus', tag: 'AP', description: 'Functions and math models that prepare students for calculus, including trigonometry, logarithms, vectors, matrices and limits.' },
            { title: 'AP Calculus AB', tag: 'AP', description: 'Limits, derivatives and definite integrals, with problems worked in graphs, numbers, equations and words.' },
            { title: 'AP Statistics', tag: 'AP', description: 'A one-semester college course’s worth of statistics: exploring data, sampling, experiments and drawing conclusions.' },
          ],
        },
        {
          name: 'Science',
          courses: [
            { title: 'Biology', tag: 'Standard', description: 'A lab course on cells, genetics, ecology, plants and animals.' },
            { title: 'Biology', tag: 'Honors', description: 'The Biology topics in more depth, with students finding, analyzing and presenting current research.' },
            { title: 'Chemistry', tag: 'Standard', description: 'What matter is made of and how it behaves, from subatomic particles to bonding and reactions, with lab skills.' },
            { title: 'Chemistry', tag: 'Honors', description: 'The Chemistry topics in more depth, with a project each quarter.' },
            { title: 'Forensics', tag: 'Standard', description: 'How science helps solve crimes, through labs and case studies. Offered in alternating years, after Biology and Chemistry.' },
            { title: 'Human Anatomy & Physiology', tag: 'Standard', description: 'The body’s systems and how they work together, with experiments and dissections; taken after Biology and Chemistry.' },
            { title: 'Human Anatomy & Physiology', tag: 'Honors', description: 'The body’s systems at a deeper level, with more labs, dissections and student presentations; taken after Biology and Chemistry.' },
            { title: 'Conceptual Physics', tag: 'Standard', description: 'The ideas behind motion, forces, energy, waves and electricity, taught through activities rather than heavy math.' },
            { title: 'Honors Physics', tag: 'Honors', description: 'Motion, force and energy, using equations and lab experiments; prepares students for college engineering and science.' },
            { title: 'Intro to Engineering', tag: 'Standard', description: 'The design process, teamwork and 3D modeling, ending in 3D-printed prototypes. Offered in alternating years.' },
            { title: 'Honors Engineering II', tag: 'Honors', description: 'Mechanical, electrical and architectural projects, such as cranes and drawbridges, built with 3D printers and laser cutters.' },
            { title: 'AP Biology', tag: 'AP', description: 'College-level biology with much independent work, covering evolution, energy transfer and how living things are built and regulated.' },
            { title: 'AP Environmental Science', tag: 'AP', description: 'How the natural world is connected, and the causes, risks and possible fixes of environmental problems.' },
          ],
        },
        {
          name: 'Social Studies',
          courses: [
            { title: 'World History', tag: 'Standard', description: 'The events, ideas and movements that shaped past and present civilizations, and how they connect to world issues today.' },
            { title: 'World History', tag: 'Honors', description: 'The World History topics in more depth, with primary sources and argument writing.' },
            { title: 'US Government & Economics', tag: 'Standard', description: 'One semester on how federal, state and local government works, and one on personal, national and world economics.' },
            { title: 'US Government & Economics', tag: 'Honors', description: 'The Government and Economics topics in more depth, with more analysis and group work.' },
            { title: 'US History', tag: 'Standard', description: 'A survey of American history from the Colonial Period to today, using textbooks, primary sources and current events.' },
            { title: 'US History', tag: 'Honors', description: 'The US History topics with more reading and deeper analysis.' },
            { title: 'AP World History: Modern', tag: 'AP', description: 'World events and trends from about 1200 to today, studied through original documents and historical arguments.' },
            { title: 'AP US Government & Politics', tag: 'AP', description: 'An introductory college course on US government, weighing documents, data and political arguments.' },
            { title: 'AP US History', tag: 'AP', description: 'An introductory college course on US history, focused on causes, effects and judging evidence.' },
            { title: 'Cultural Geography', tag: 'Standard', description: 'How cultures grow and change, and how people and the places they live shape one another.' },
            { title: 'AP Human Geography', tag: 'AP', description: 'How people interact with the earth and each other, through culture, farming, politics and the economy.' },
            { title: 'AP Psychology', tag: 'AP', description: 'The study of behavior and mental processes, including learning, development, disorders and social psychology.' },
            { title: 'Personal Finance', tag: 'Standard', description: 'Budgeting, saving, credit, student loans, investing, taxes, insurance and avoiding fraud.' },
            { title: 'Personal Finance', tag: 'Honors', description: 'The Personal Finance topics with case studies, independent research and a closer look at trade-offs.' },
          ],
        },
        {
          name: 'World Languages',
          courses: [
            { title: 'Spanish I', tag: 'Gr 9–12', description: 'Basic grammar, common vocabulary and simple conversation, with the culture and geography of Spanish-speaking countries.' },
            { title: 'Spanish II', tag: 'Standard', description: 'Listening, speaking, reading and writing, including how to talk about the past; taught mostly in Spanish.' },
            { title: 'Spanish II', tag: 'Honors', description: 'The Spanish II topics to a higher level, taught almost entirely in Spanish.' },
            { title: 'Honors Spanish III', tag: 'Honors', description: 'Sharing opinions, wishes and future plans, in a class taught almost entirely in Spanish.' },
            { title: 'AP Spanish', tag: 'AP', description: 'Spanish language and culture, with conversation, reading, listening and presenting in real-life situations.' },
            { title: 'World Language (Online)', tag: 'Gr 9–12', description: 'A virtual program, for a fee, in languages other than Spanish, including French, German, Latin, Mandarin and American Sign Language.' },
          ],
        },
        {
          name: 'Health & Fitness',
          courses: [
            { title: 'Health and Physical Education', tag: 'Gr 9–12', description: 'Nutrition, mental and emotional health and healthy choices, with fitness training, sports and games.' },
            { title: 'Team Sports and Weight Training (Men)', tag: 'Gr 9–12', description: 'Team sports plus free weights and weight machines, with a focus on safety and proper form.' },
            { title: 'Team Sports and Athletic Conditioning (Women)', tag: 'Gr 9–12', description: 'Team sports plus aerobic, strength and endurance training.' },
          ],
        },
        {
          name: 'Arts',
          courses: [
            { title: 'Art I', tag: 'Gr 9–12', description: 'Drawing and composition in many materials, from pencil and pastels to paint, printmaking and digital art.' },
            { title: 'Art II', tag: 'Gr 9–12', description: 'More materials and techniques, with weekly sketchbooks, artist statements and class critiques; taken after Art I, with portfolio approval.' },
            { title: 'Honors Art III', tag: 'Honors', description: 'Advanced drawing and journal work, art competitions and planning an art show; taken after Art II.' },
            { title: 'Honors Art IV', tag: 'Honors', description: 'Advanced work in each student’s own interests, building a portfolio for college art programs.' },
            { title: 'Arts Appreciation: Wired for Wonder', tag: 'Gr 9–12', description: 'Experiencing music, art, theater, dance, film and worship, with the background to enjoy them outside class.' },
            { title: 'AP 2-D Art & Design', tag: 'AP', description: 'A College Board portfolio of 15 digital images and 5 finished works, submitted as the final exam.' },
            { title: 'Symphonic Band', tag: 'Gr 9–12', description: 'Building instrumental skills and performing as a group; attendance at rehearsals and performances is required.' },
            { title: 'Ignite Praise Band', tag: 'Gr 9–12', description: 'Singers and instrumentalists who lead worship for their classmates. Audition required.' },
            { title: 'Theatrical Studies', tag: 'Gr 9–12', description: 'Theater history, acting, playwriting, design and production.' },
            { title: 'Honors Acting Studio', tag: 'Honors', description: 'Advanced acting for students preparing for college programs, with main stage shows, competitions and festivals. Audition required.' },
            { title: 'Digital Photography I', tag: 'Gr 9–12', description: 'Learning to use a DSLR camera and building a portfolio. Students need access to a Canon DSLR or mirrorless camera.' },
            { title: 'Yearbook', tag: 'Gr 9–12', description: 'Writing, photojournalism and page design for a yearbook covering all three divisions. Application required.' },
          ],
        },
        {
          name: 'Electives',
          courses: [
            { title: 'AP Seminar', tag: 'AP', description: 'Exploring real-world topics from several viewpoints, with research, essays and presentations; the first AP Capstone course.' },
            { title: 'AP Research', tag: 'AP', description: 'A year-long study on a topic the student picks, ending in a 4,000–5,000 word paper and an oral defense.' },
            { title: 'Entrepreneurship and Marketing', tag: 'Business', description: 'Turning an idea into a business, from branding and marketing to finance, ending with a pitch competition.' },
            { title: 'Honors Business Capstone', tag: 'Business', description: 'Investment research and portfolio management, with students acting as managers of the Cougar Investment Fund.' },
            { title: 'Educational Internship', tag: 'Gr 9–12', description: 'For students who want to become teachers: helping a school teacher in class and working with small groups. Application required.' },
            { title: 'Public Speaking and Debate', tag: 'Gr 9–12', description: 'Practice with many kinds of talks, interviews and research-based debates.' },
            { title: 'Computer Science & AI', tag: 'Gr 9–12', description: 'An introduction to programming, data, the Internet, cybersecurity and how artificial intelligence works.' },
            { title: 'World Missions: History, Culture, and Future Impact', tag: 'Gr 9–12', description: 'The history and practice of Christian missions around the world, with talks from current missionaries.' },
            { title: 'Honors Christian Thought', tag: 'Honors', description: 'Tools and topics for studying Scripture and questions of Christian faith and life. An elective that goes beyond the core Bible class and does not replace it.' },
          ],
        },
      ],
    },
    {
      title: 'Middle School Courses',
      grades: 'GRADES 6 – 8',
      // Moved from the 2024-25 guide 2027-01-02 (plan carmelcourses, user decision). Required classes and
      // electives now come from one guide: one row per class on its p. 2 grid, and the electives on
      // pp. 11-16, which match the school's "Electives - Middle School" page (uREC_ID=587932).
      // Foundational Spanish is an elective, counted once, under Spanish. The grid prints "Spanish 7",
      // "Spanish 8" and "World Studies 1 / 2"; the titles here are the class pages' own.
      teaser:
        '54 classes and electives from the 2026–27 Middle School guide. Math and language arts each come at three levels: grade level, honors and Advanced Studies.',
      source: 'Carmel Christian 2026-27 Middle School Course Description Guide',
      sourceUrl: 'https://www.calameo.com/read/003203619afed2d83d614',
      departments: [
        {
          name: 'Bible',
          courses: [
            { title: 'Sixth Grade Bible', tag: 'Gr 6', description: 'God’s larger story, picking up where 5th grade ends, and how to apply biblical truth and Christlike character to daily life.' },
            { title: 'Seventh Grade Bible', tag: 'Gr 7', description: 'The life of Christ, including how Old Testament prophecies connect to Jesus.' },
            { title: 'Eighth Grade Bible', tag: 'Gr 8', description: 'Connecting Bible knowledge to daily life, using worldview, ethics, history and theology to look at current issues.' },
          ],
        },
        {
          name: 'Language Arts',
          courses: [
            { title: '6th Grade ELA', tag: 'Gr 6', description: 'Fiction, nonfiction and poetry, with class discussion, writing, grammar and vocabulary.' },
            { title: 'Honors 6th Grade ELA', tag: 'Honors · Gr 6', description: 'The 6th grade work at a faster pace, with deeper analysis, extra texts and more independent work.' },
            { title: 'Advanced Studies 6th Grade ELA', tag: 'Advanced · Gr 6', description: 'A faster, enriched course for students with very high academic ability, chosen by the school, with a wide range of texts, writing and grammar.' },
            { title: '7th Grade ELA', tag: 'Gr 7', description: 'Fiction, nonfiction and poetry, with more literary analysis, plus speaking, writing, grammar and vocabulary.' },
            { title: 'Honors 7th Grade ELA', tag: 'Honors · Gr 7', description: 'The 7th grade work at a faster pace, with deeper analysis, extra texts and more independent work.' },
            { title: 'Advanced Studies 7th Grade ELA', tag: 'Advanced · Gr 7', description: 'A faster, enriched course for students with very high academic ability, chosen by the school, with close reading, discussion, speaking and writing.' },
            { title: '8th Grade ELA', tag: 'Gr 8', description: 'Analytical reading of fiction, nonfiction and poetry, with grammar, vocabulary and an MLA research paper.' },
            { title: 'Honors 8th Grade ELA', tag: 'Honors · Gr 8', description: 'The 8th grade work at a faster pace, with deeper analysis, extra texts and more independent work.' },
            { title: 'Advanced Studies 8th Grade', tag: 'Advanced · Gr 8', description: 'A faster, enriched language arts course for students with very high academic ability, chosen by the school, with close reading, discussion and writing.' },
          ],
        },
        {
          name: 'Math',
          courses: [
            { title: '6th Grade Math', tag: 'Gr 6', description: 'Ratios and rates, dividing fractions, negative numbers, expressions and equations, and an introduction to statistics.' },
            { title: 'Honors 6th/7th Grade Math', tag: 'Honors · Gr 6', description: 'Grade-level math at a faster pace, applied to more kinds of problems, including real-world ones.' },
            { title: 'Advanced Studies 7th Grade Math', tag: 'Advanced · Gr 6', description: '7th grade math for 6th graders with very high academic ability, chosen by the school. The focus is on understanding over memorizing.' },
            { title: '7th Grade Math', tag: 'Gr 7', description: 'Proportions, percents, integers, expressions and equations, plus statistics, probability, area, surface area and volume.' },
            { title: 'Honors 7th/8th Grade Math', tag: 'Honors · Gr 7', description: 'Grade-level math at a faster pace, applied to more kinds of problems, including real-world ones.' },
            { title: 'Advanced Studies Math 1', tag: 'Advanced · Gr 7', description: 'High-school-level Math 1 for 7th graders with very high academic ability, chosen by the school. It puts them on a path to AP Calculus and AP Statistics.' },
            { title: '8th Grade Math', tag: 'Gr 8', description: 'Algebra and geometry applied to real situations, with systems of equations, functions, graphing, statistics and probability.' },
            { title: 'Honors Math 1', tag: 'Honors · Gr 8', description: 'A high-school-level course in algebra, functions, geometry, statistics and probability, for 8th graders who meet the requirements.' },
            { title: 'Advanced Studies Math 2', tag: 'Advanced · Gr 8', description: 'The step after Math 1, for 8th graders with very high academic ability, chosen by the school. A faster course that prepares them for upper-level math.' },
          ],
        },
        {
          name: 'Spanish',
          courses: [
            { title: 'Foundational Spanish', tag: 'Gr 6', description: 'A one-semester elective in common Spanish vocabulary and grammar, with an introduction to culture.' },
            { title: 'Spanish 1-A', tag: 'Gr 7', description: 'The first half of a high-school-level Spanish I course, from describing yourself to sharing likes and feelings.' },
            { title: 'Spanish I-B', tag: 'Gr 8', description: 'The second half of Spanish I. After both halves and placement tests, students can earn high school credit on entering 9th grade and start in Spanish II.' },
          ],
        },
        {
          name: 'Science',
          courses: [
            { title: 'Earth Science', tag: 'Gr 6', description: 'The history and makeup of the earth, from both old-earth and young-earth views, plus the oceans, atmosphere and space.' },
            { title: 'Life Science', tag: 'Gr 7', description: 'Cells, microscopic organisms, ecosystems and the human body, with experiments and class discussion.' },
            { title: 'Physical Science', tag: 'Gr 8', description: 'Chemistry and physics basics, including matter, motion, energy, atoms, the periodic table and waves, with experiments and projects.' },
          ],
        },
        {
          name: 'Social Studies',
          courses: [
            { title: 'World Studies I: Development of Civilizations', tag: 'Gr 6', description: 'The rise and fall of civilizations, including Mesopotamia, Egypt, Israel, India, China and Greece.' },
            { title: 'World Studies II: Modern Era', tag: 'Gr 7', description: 'The economies, governments, cultures, history and geography of nations on each continent.' },
            { title: 'North Carolina and American History', tag: 'Gr 8', description: 'American history with a focus on North Carolina, and how and why key events happened.' },
          ],
        },
        {
          name: '6th Grade',
          courses: [
            { title: 'Cougar Community Time', tag: 'Gr 6', description: 'A required, year-long class on staying organized, servant leadership, empathy, first impressions and being a good citizen online and off.' },
          ],
        },
        {
          name: 'Physical Activity Electives',
          courses: [
            { title: 'Physical Education', tag: 'Gr 6–8', description: 'Movement skills, fitness, a range of sports and being a good teammate. A PE uniform is required.' },
          ],
        },
        {
          name: 'Arts Electives',
          courses: [
            { title: 'Art Foundations', tag: 'Gr 6', description: 'A semester of drawing, painting, clay, printmaking and design, with an introduction to art history.' },
            { title: 'Middle School Art', tag: 'Gr 7–8', description: 'A semester of higher-level drawing, painting, printmaking and concept art, with some art history.' },
            { title: 'Middle School Band', tag: 'Gr 6–8', description: 'A year of woodwind, brass or percussion, with Christmas and spring concerts. No audition; beginners are fitted for an instrument before the year.' },
            { title: 'Ignite the Sound', tag: 'Gr 6', description: 'A semester for students who play guitar, bass, piano or drums, learning to play together in worship. No audition.' },
            { title: 'Ignite Praise Band', tag: 'Gr 7–8', description: 'A year-long praise band of singers and instrumentalists who lead worship in chapel. Audition required.' },
            { title: 'Carmel Christian Choir', tag: 'Gr 6–8', description: 'A year of singing for beginners and experienced singers, with Christmas and spring concerts. No audition.' },
            { title: 'Beginning Theatre', tag: 'Gr 6', description: 'A semester of acting, improvisation, voice and theater history, with performances and projects. No audition.' },
            { title: 'Theatre Arts', tag: 'Gr 7–8', description: 'A semester of acting, improvisation, stage basics and theater history for older students. No audition.' },
            { title: 'Musical Theatre', tag: 'Gr 6–8', description: 'A semester of acting, singing and dance, with scenes, solos and group numbers, plus the history of musical theater from classic Broadway to today. No audition.' },
            { title: 'Studio Theatre', tag: 'Gr 7–8', description: 'A year-long advanced acting course that prepares students for main stage shows, competitions and festivals. No audition; work outside class is required.' },
          ],
        },
        {
          name: 'Core Content Electives',
          courses: [
            { title: 'News and Media Production', tag: 'Gr 6', description: 'A semester of filming, interviewing and editing, making weekly announcements and features for the school.' },
            { title: 'Learning CAD through Tinkercad', tag: 'Gr 6', description: 'A semester of basic computer-aided design, from simple coins and chess pieces to 3D vehicles tested in simulations.' },
            { title: 'STEM - Computer Science for Innovators and Thinkers', tag: 'Gr 6', description: 'A semester of programming for the physical world, such as coding a small device, a wearable or interactive art.' },
            { title: 'STEM - Exploring Design Technology', tag: 'Gr 7–8', description: 'A semester of team engineering projects that use basic circuits, programming and 3D design.' },
            { title: 'Coding', tag: 'Gr 6–8', description: 'A semester of block-based coding, making animations, games, digital art and music.' },
            { title: 'Christian Leadership', tag: 'Gr 6–7', description: 'A semester on a Christ-centered view of leadership. Students apply, with teacher recommendations.' },
            { title: 'Young Men - Bible Study', tag: 'Gr 8', description: 'A semester of weekly Scripture, discussion and prayer for eighth-grade boys, including those new to the Bible.' },
            { title: 'Young Ladies - Bible Study', tag: 'Gr 8', description: 'A semester of weekly Scripture, discussion and prayer for eighth-grade girls, including those new to the Bible.' },
            { title: 'Newspaper', tag: 'Gr 7–8', description: 'A semester of news writing, interviewing, photography, editing and layout for the middle school paper, The Cougar Connection.' },
            { title: 'STEM - Science of Technology', tag: 'Gr 7', description: 'A semester on how everyday technology works, with projects on materials, nanotechnology (building at a tiny scale) and sustainable energy.' },
            { title: 'STEM - Medical Detectives', tag: 'Gr 8', description: 'A semester of lab work solving medical mysteries, from vital signs and the nervous system to disease outbreaks.' },
            { title: 'Study Hall', tag: 'Gr 6–8', description: 'Time to work on homework independently and practice test-taking strategies.' },
          ],
        },
      ],
    },
    {
      title: 'Lower School Courses',
      grades: 'KINDERGARTEN – GRADE 5',
      teaser:
        'Five core subjects described per grade and six Special Areas for all grades, from the 2026-27 Elementary Course Description Guide. The guide describes structured literacy (Orton-Gillingham) and a hands-on STEM lab from Kindergarten.',
      source: 'Carmel Christian 2026-27 Elementary School Course Description Guide',
      sourceUrl: 'https://www.calameo.com/read/003203619741f2e73179f',
      notPublished:
        'The elementary guide describes each subject by grade (for example, "Math" for each grade) rather than as separately titled courses, which is normal for K–5. Each row below sums up the guide’s text for one subject, from Kindergarten to Grade 5.',
      departments: [
        {
          name: 'Core Curriculum',
          courses: [
            { title: 'Bible', tag: 'K–Gr 5', description: 'Who God is through Creation and the Old and New Testaments, Bible-study skills and Christian living, with weekly scripture memorization and chapel reinforcing a biblical worldview across every subject.' },
            { title: 'Math', tag: 'K–Gr 5', description: 'Foundational number sense in Kindergarten building through Grade 5 fraction operations, volume, measurement, decimals, geometry and coordinate planes — visual models, hands-on activities and word-problem reasoning throughout.' },
            { title: 'Language Arts', tag: 'K–Gr 5', description: 'A multisensory literacy block rooted in the Science of Reading, with Orton-Gillingham phonics and these strands: phonemic awareness · phonics and morphology · decoding · reading (Accelerated Reader from Grade 1) · grammar (Analytical Grammar by Grade 5) · composition and handwriting.' },
            { title: 'Science', tag: 'K–Gr 5', description: 'Inquiry-based, hands-on study of God’s creation across life, physical and earth/space science, advancing by grade through water and climate, motion and matter, energy and environments, and living systems.' },
            { title: 'Social Studies', tag: 'K–Gr 5', description: 'Civics, culture, economics, geography and history from a biblical worldview, progressing from community themes through US history, North Carolina history (Grade 4) and early American history to the 1880s (Grade 5).' },
          ],
        },
        {
          name: 'Special Areas (All Grades)',
          courses: [
            { title: 'Art', tag: 'K–Gr 5', description: 'Foundational construction skills — painting, drawing, cutting, collage — with the elements of art, art vocabulary and self-assessment, framing creativity as an expression of God’s design.' },
            { title: 'Spanish', tag: 'K–Gr 5', description: 'Language development through songs, games, literature, art and technology across the three modes of communication — interpretive, interpersonal and presentational.' },
            { title: 'Media / Technology', tag: 'K–Gr 5', description: 'Digital resources, Google Classroom and Chrome, and basic keyboarding and coding, taught with the Media Specialist and Technology Specialist.' },
            { title: 'Music', tag: 'K–Gr 5', description: 'Music literacy, response and relevance as a form of worship — the elements of music and basic skills on hand drums, kazoos and boomwhackers, with links to other subjects.' },
            { title: 'Physical Education', tag: 'K–Gr 5', description: 'Spatial awareness, games, fitness challenges, fine- and large-motor development, teamwork and the foundations of personal and social responsibility.' },
            { title: 'STEM', tag: 'K–Gr 5', description: 'The STEM Lab — engineering builds, Dash-robot coding, codable Lego kits and 3D-printer designs, often tied directly to the classroom science curriculum.' },
          ],
        },
      ],
    },
  ],
}

/* ── Hickory Grove Christian School ──────────────────────────────────────────
   2026-2027 guide year, from the school's own 92-page Course Selection Catalog.
   THIS SUPERSEDES the earlier conclusion that HGCS's course list was
   SPA-blocked and unextractable — that pass looked at /academics/guidance/courses
   (a Finalsite SPA that genuinely returns an empty body). The real page is
   /academics/high-school/college-and-career-planning/courses, which embeds a
   Heyzine page-flip viewer backed by a plain PDF whose text layer extracts
   cleanly. Do not re-derive the old gap. (Reusable channel: when a catalog sits
   behind a flipbook viewer — Heyzine, Calaméo, Issuu — look for the backing PDF
   before recording a not-published gap.)

   112 courses across 12 departments. The catalog's own "Advanced Placement"
   section is NOT a tab: its 17 AP courses are filed into their home departments
   the way Covenant Day and Providence Day file theirs, so AP Biology appears
   under Science rather than twice. The catalog's "Comprehensive List of
   Electives" is likewise not a tab — it is a cross-cutting index that re-lists
   courses already filed under their departments. Its 9 elective-ONLY courses,
   plus AP Seminar, AP Research and AP Psychology (which the catalog files under
   Advanced Placement alone), make up the Electives department here.

   Count note: the catalog yields 177 course records and 117 distinct title
   STRINGS, but five of those are spelling variants of a course already listed
   under its department (`Ceramics` / `Ceramics I`, `Concert Band I-IV` /
   `Concert Band (I-IV)`, `Health Science` / `Health Sciences`, `Art IV - Honors`
   / `Art IV`, `Musical Theatre III & IV` / `Musical Theater III & IV`). 112 is
   the count of real courses. Titles are verbatim from the catalog, including its
   own inconsistent Theatre/Theater spellings; descriptions condense the
   catalog's own prose and invent nothing.

   Middle School (added 2026-11-04) comes from the 2026-2027 Middle School Course
   Selection Catalog (17 pp.), published at /ms-courses as a Heyzine flipbook and
   transcribed in source-material/course-offerings/hickory-grove-christian/. It is
   APPENDED at divisions[1], after Upper School, because the locale overlays key on
   index paths (the Covenant Day / Carmel Christian precedent) — inserting it at [0]
   would orphan every shipped Upper School translation. Its core-course headings are
   grade-only, so those titles read "6th Grade English" etc.; Bible courses carry
   their published titles. 41 courses: 16 core and 25 enrichment, the enrichment
   split into the catalog's own four categories. "Innovation Lab" is one course
   across grades 6–8. Still no Lower School card: HGCS publishes no named course list
   for TK–5, and a division with zero items ships no card at all.

   Re-verified 2026-11-04: the Upper School PDF behind /course-selection-guide is the
   same 92-page file (last modified 2026-04-22) as the transcription; only the page
   URL changed in the site rebuild. */
const HICKORY_GROVE_CHRISTIAN: CourseOfferings = {
  guideYear: '2026-2027',
  divisions: [
    {
      title: 'Upper School Courses',
      grades: 'Grades 9 – 12',
      teaser:
        '112 courses across 12 departments. They include 17 Advanced Placement courses, among them the full AP Capstone track. A four-year Bible sequence is taught at CP (college prep) and Honors levels. An aquaponics internship runs on the school’s own working system.',
      source: 'HGCS 2026-2027 Course Selection Catalog (92 pp.)',
      sourceUrl:
        'https://hgchristian.org/course-selection-guide',
      departments: [
        {
          name: 'Bible',
          courses: [
            { title: 'Old Testament Survey - College Preparatory', tag: 'CP', description: 'The ninth-grade entry course, surveying the whole Bible as one story through the themes that trace God’s redemptive plan.' },
            { title: 'Old Testament Survey - Honors', tag: 'Honors', description: 'The same survey with an in-depth look at the covenants of Scripture; offered for dual enrollment through Judson College.' },
            { title: 'New Testament Survey - College Preparatory', tag: 'CP', description: 'An introduction to the New Testament books, world and life of Christ, taught alongside the hermeneutical skills to interpret and apply them.' },
            { title: 'New Testament Survey - Honors', tag: 'Honors', description: 'The honors New Testament year, also offered for dual enrollment through Judson College.' },
            { title: 'Christian Apologetics - College Preparatory', tag: 'CP', description: 'The logical, philosophical, historical and scientific evidences for the Christian faith, and how to respond to contemporary ethical questions from a biblical perspective.' },
            { title: 'Apologetics - Honors', tag: 'Honors', description: 'The honors track, adding three projects — service with a Christian organization, apologetics practice with a non-Christian, and independent research.' },
            { title: 'Introduction to Philosophy - Honors', tag: 'Honors', description: 'Metaphysics, epistemology and axiology through the major philosophers, building toward worldview discernment; offered for dual enrollment through Judson College.' },
            { title: 'Introduction to Ethics - Honors', tag: 'Honors', description: 'Classical ethical thought from Plato to Aquinas, developed into a biblically grounded framework for contemporary questions; offered for dual enrollment through Judson College.' },
            { title: 'Systematic Theology', tag: 'Gr 12', description: 'The doctrines essential to orthodox Christian faith, and how worldviews shape belief.' },
            { title: 'Systematic Theology - Honors', tag: 'Honors', description: 'The honors senior theology course, adding analysis of theologians through history; offered for dual enrollment through Judson College.' },
            { title: 'Introduction to Bible', tag: 'Gr 9–12', description: 'A general introduction to the Bible’s authorship, structure and storyline, recommended for students new to Christian schooling or to HGCS, with enrollment by administrative recommendation.' },
          ],
        },
        {
          name: 'English',
          courses: [
            { title: 'English I - College Preparatory', tag: 'CP', description: 'The ninth-grade course in reading comprehension, literary analysis and expository writing, with MLA instruction and a PSAT/SAT vocabulary program.' },
            { title: 'English I - Honors', tag: 'Honors', description: 'The honors ninth-grade course, adding quarterly independent reading assignments and projects.' },
            { title: 'English II - College Preparatory', tag: 'CP', description: 'World literature focused on one geographic region, with literary archetypes and continued vocabulary and grammar work.' },
            { title: 'English II - Honors', tag: 'Honors', description: 'The honors sophomore year, expecting quarterly independent reading and writing projects.' },
            { title: 'English III - College Preparatory', tag: 'CP', description: 'A survey of American texts and ideas, with analytical, argumentative, informative and narrative writing plus MLA research.' },
            { title: 'English III - Honors', tag: 'Honors', description: 'The honors American-literature year, requiring more independent analysis than the standard course.' },
            { title: 'English IV - College Preparatory', tag: 'CP', description: 'College-level freshman writing alongside novels, plays and poems, introducing the literary theories students meet in college.' },
            { title: 'English IV - Honors', tag: 'Honors', description: 'The honors senior year, focused on personal narrative and argumentation to prepare for college writing.' },
            { title: 'Advanced Placement English Language and Composition', tag: 'AP', description: 'Rhetorical analysis across mostly nonfiction genres, the equivalent of a semester of college English.' },
            { title: 'Advanced Placement English Literature and Composition', tag: 'AP', description: 'In-depth literary analysis of fiction, poetry, drama and full-length novels, with an extensive summer reading assignment.' },
          ],
        },
        {
          name: 'Math',
          courses: [
            { title: 'Algebra I', tag: 'Gr 9', description: 'The in-depth study of variables, expressions and equations that prepares students for upper-level high school mathematics.' },
            { title: 'Geometry - College Preparatory', tag: 'CP', description: 'Plane and solid Euclidean geometry with inductive and deductive reasoning, including an Algebra I review.' },
            { title: 'Geometry - Honors', tag: 'Honors', description: 'The honors geometry course; eighth-graders must pass a proficiency exam and score at grade level on the Terra Nova to enter.' },
            { title: 'Algebra II - College Preparatory', tag: 'CP', description: 'Problem-solving methods across applications — fractional equations, lines and slope, systems, polynomials, radicals, quadratics, sequences, series and probability.' },
            { title: 'Algebra II - Honors', tag: 'Honors', description: 'The honors track, introducing functions as preparation for Precalculus and Calculus at a fast pace.' },
            { title: 'Advanced Functions & Trigonometry', tag: 'Gr 11–12', description: 'Further skill development for Precalculus or college mathematics; deliberately not a path directly into Calculus.' },
            { title: 'Precalculus - Honors', tag: 'Honors', description: 'Detailed analysis of functions and a unit-circle approach to trigonometry, with a heavy and essential homework load.' },
            { title: 'Calculus  - Honors', tag: 'Honors', description: 'Differential and integral calculus building the foundation for AP Calculus, and a prerequisite for it.' },
            { title: 'Advanced Placement Calculus AB', tag: 'AP', description: 'College-level limits, differentiation and integration; double-blocked with Honors Calculus, with the AP exam required.' },
            { title: 'Advanced Placement Calculus BC', tag: 'AP', description: 'Series, power series, Taylor polynomials and parametric, vector and polar calculus as new topics, with limits, differentiation and integration reviewed; offered second semester only.' },
            { title: 'Advanced Placement Statistics', tag: 'AP', description: 'Collecting, analyzing and drawing conclusions from data — exploration, probability and random variables, inference, binomial and geometric distributions, estimations, chi-square procedures and regression.' },
          ],
        },
        {
          name: 'Science',
          courses: [
            { title: 'Biology - College Preparatory', tag: 'CP', description: 'The introductory life-science course, from biochemistry and cellular physiology through genetics, Creation, evolution and ecology.' },
            { title: 'Biology - Honors', tag: 'Honors', description: 'The honors ninth-grade biology course, moving faster and adding research writing and analysis.' },
            { title: 'Biology II - Honors', tag: 'Honors', description: 'Major biological themes including organic chemistry, cellular energetics, photosynthesis, cellular reproduction and DNA — the prerequisite that makes a student eligible for AP Biology.' },
            { title: 'Principles of Chemistry and Physics - College Preparatory', tag: 'CP', description: 'The introductory core science split between physics and chemistry; replaces College Preparatory Chemistry.' },
            { title: 'Chemistry - Honors', tag: 'Honors', description: 'Applications rather than memorization — atomic structure, the periodic table, reactions, gas laws and solutions, with extensive lab work.' },
            { title: 'Chemistry II - Honors', tag: 'Honors', description: 'Covers the first half of the AP Chemistry curriculum; students who do well may enroll in AP Chemistry the same spring.' },
            { title: 'Anatomy and Physiology I - Honors', tag: 'Honors', description: 'An in-depth study of the body’s major systems and their disorders, with labs and dissections.' },
            { title: 'Anatomy & Physiology II - Honors', tag: 'Honors', description: 'The remaining body systems — digestive, excretory, special senses, endocrine, lymphatic and reproductive — concluding with a fetal pig dissection.' },
            { title: 'Human Anatomy & Wellness', tag: 'Gr 10–12', description: 'Body systems paired with the principles of wellness — nutrition, physical activity, sleep and stress management.' },
            { title: 'Health Sciences', tag: 'Gr 10–12', description: 'For students interested in the medical field: healthcare careers, medical terminology, CPR certification, first aid and hands-on labs.' },
            { title: 'Earth Science', tag: 'Gr 11–12', description: 'A lab-based course centered on weather and climate, investigating topics such as the atmosphere, severe storms, plate tectonics and space exploration.' },
            { title: 'Horticulture', tag: 'Gr 10–12', description: 'Renewable and nonrenewable energy, food sustainability and water distribution, with hands-on work in the campus aquaponics facility.' },
            { title: 'Aquaponics Internship', tag: 'Gr 11–12', description: 'Hands-on work in a functioning aquaponics system — water quality, fish care and crop production — integrating biology, chemistry and engineering.' },
            { title: 'Advanced Placement Biology', tag: 'AP', description: 'College-level biology, double-blocked with Honors Biology II to accommodate the mandated College Board labs.' },
            { title: 'Advanced Placement Chemistry', tag: 'AP', description: 'College-level chemistry with required summer review exercises; double-blocked with Honors Chemistry II.' },
            { title: 'Advanced Placement Environmental Science', tag: 'AP', description: 'The scientific principles behind environmental problems and the alternatives for resolving them, across multiple labs.' },
          ],
        },
        {
          name: 'Social Studies',
          courses: [
            { title: 'World History - College Preparatory', tag: 'CP', description: 'The required ninth-grade survey from the Neolithic Revolution through the twentieth century, read through biblical principles.' },
            { title: 'World History - Honors', tag: 'Honors', description: 'The honors world-history year, at a higher academic level with more independent work.' },
            { title: 'U.S. History I - College Preparatory', tag: 'CP', description: 'Required American history from exploration through Reconstruction, examining political, social, economic and cultural issues.' },
            { title: 'U.S. History I - Honors', tag: 'Honors', description: 'The honors course, running from exploration through the Progressive Era with an emphasis on critical and analytical thinking.' },
            { title: 'U.S. History II - College Preparatory', tag: 'CP', description: 'Required American history from World War I to the present.' },
            { title: 'U.S. History II - Honors', tag: 'Honors', description: 'The honors second American-history year, going deeper on the same period.' },
            { title: 'Government/Economics - College Preparatory', tag: 'CP', description: 'The required senior civics course — the Constitution and three branches — paired with microeconomics from biblical principles.' },
            { title: 'Government/Economics - Honors', tag: 'Honors', description: 'The honors senior civics-and-economics course, with more depth and analytical work.' },
            { title: 'Advanced Placement United States History', tag: 'AP', description: 'A college-level survey from the colonial period to the present, built on document-based and free-response essay writing.' },
            { title: 'Advanced Placement Government and Politics', tag: 'AP', description: 'College-level American national government — its development, political beliefs and behaviors, parties, interest groups, the media, institutions, public policy, civil liberties and civil rights · recommended for seniors only.' },
            { title: 'Advanced Placement Human Geography and Environment', tag: 'AP', description: 'Population, cultural patterns, political organization of space, land use and economic development, themed on globalization versus cultural diversity.' },
          ],
        },
        {
          name: 'Foreign Language',
          courses: [
            { title: 'Spanish I', tag: 'Gr 9–11', description: 'A comprehension-first entry course: most class time is spent listening to and reading Spanish, with minimal explicit grammar.' },
            { title: 'Spanish II', tag: 'Gr 10–12', description: 'More grammar than level I, but still built on maximum exposure to the language through authentic texts.' },
            { title: 'Spanish III - Honors', tag: 'Honors', description: 'An accelerated year of new tenses and vocabulary across all three modes of communication, themed toward the AP exam.' },
            { title: 'Spanish IV - Honors', tag: 'Honors', description: 'Continued study through novels and authentic cultural resources, expressing feelings, emotions and personal opinions.' },
            { title: 'Advanced Placement Spanish Language and Culture', tag: 'AP', description: 'Taught almost exclusively in Spanish, exploring cultural products, practices and perspectives; the AP exam is required.' },
            { title: 'American Sign Language I', tag: 'Gr 9–12', description: 'Basic conversational ASL through finger-spelling, vocabulary and grammatical structure, with cultural awareness of the D/deaf community.' },
            { title: 'American Sign Language II', tag: 'Gr 9–12', description: 'Intermediate conversational ASL, developing expressive and receptive language skills.' },
          ],
        },
        {
          name: 'Visual Arts',
          courses: [
            { title: 'Art I', tag: 'Gr 9–12', description: 'The fundamentals of art and essential skills in drawing, painting and image-making, plus how to discuss and evaluate artwork.' },
            { title: 'Art II', tag: 'Gr 10–12', description: 'Applying Art I skills to complete compositions using the principles of design, and introducing new media.' },
            { title: 'Art III', tag: 'Gr 11–12', description: 'Preparation for the AP portfolio, culminating in a sustained investigation series on the student’s own artistic interests.' },
            { title: 'Art IV', tag: 'Gr 12', description: 'Built around a personal portfolio; the school prefers it be completed in the fall with AP 2D in the spring.' },
            { title: 'Art Appreciation', tag: 'Gr 9–12', description: 'Awareness and appreciation of art through study, discussion, written critique and creation — no prior art background assumed.' },
            { title: 'Ceramics I', tag: 'Gr 10–12', description: 'The fundamentals of 3D art and handbuilding with clay — pinch, slab and coil construction, plus decorative techniques and glazing.' },
            { title: 'Ceramics II', tag: 'Gr 11–12', description: 'Project-based work building on handbuilding technique, and may include an introduction to wheel throwing.' },
            { title: 'Fiber Crafts I', tag: 'Gr 9–12', description: 'Needle crafts — crochet and cross stitch — alongside hand sewing, machine sewing and quilting, taught project by project.' },
            { title: 'Fiber Crafts II', tag: 'Gr 10–12', description: 'More advanced crocheting and quilting, including a small quilt inspired by a study of the women of the Bible.' },
            { title: 'Advanced Placement 2D Studio Art', tag: 'AP', description: 'A 15-piece sustained investigation driven by an essential question, plus five selected works and a written artist’s statement.' },
          ],
        },
        {
          name: 'Performing Arts',
          courses: [
            { title: 'Choir/Ensemble I & II', tag: 'Gr 9–12', description: 'An introduction to choral singing in two to four parts, with two to three performances a semester counting toward the grade.' },
            { title: 'Choir/Ensemble III & IV', tag: 'Gr 10–12', description: 'Advanced choral technique and leadership, with duet and solo performance and participation in every choral performance.' },
            { title: 'Concert Band (I-IV)', tag: 'Gr 9–12', description: 'Concert band repertoire with formal music theory and history, and auditions for NCBA All-District, All-State and the Solo & Ensemble Festival · entry is by middle school band or audition.' },
            { title: 'Theatre I & II', tag: 'Gr 9–12', description: 'Theatre history and acting technique, with audition skills, confidence and stage presence, and critical response to performance.' },
            { title: 'Theatre III & IV', tag: 'Gr 10–12', description: 'Deeper theatre history, Shakespearean and advanced acting, playwriting and student directing; Theatre IV may include a theatre-for-missions project.' },
            { title: 'Musical Theatre I & II', tag: 'Gr 9–12', description: 'An introduction rotating through jazz, tap, singing and acting, with end-of-semester performance opportunities by audition.' },
            { title: 'Musical Theater III & IV', tag: 'Gr 11–12', description: 'Intermediate and advanced tap alongside advancing acting and singing, with solo work and individual advanced projects.' },
            { title: 'Introduction to Public Speaking', tag: 'Gr 9–12', description: 'Individual, duo and small-group speech preparation plus formal debate, building research, logic and communication skills.' },
          ],
        },
        {
          name: 'Student Media',
          courses: [
            { title: 'Introduction to Photography and Design', tag: 'Gr 9–12', description: 'Camera functions, composition and lighting alongside graphic-design fundamentals — layout, color theory and typography.' },
            { title: 'Yearbook I', tag: 'Gr 9–12', description: 'Staff of the student-produced TK–12 yearbook, Exodus — photography, journalism, spread design and deadline production.' },
            { title: 'Yearbook II', tag: 'Gr 9–12', description: 'Advanced design, feature writing and photography, with students beginning to specialize in one of those areas.' },
            { title: 'Yearbook III - Honors', tag: 'Honors', description: 'An editor-and-leader role over the yearbook staff — content development, design consistency, mentoring and project management.' },
            { title: 'Digital Media', tag: 'Gr 10–12', description: 'Video production and broadcast journalism anchored by the weekly school broadcast, rotating through filming, editing, on-camera and segment writing.' },
            { title: 'Digital Media II', tag: 'Gr 11–12', description: 'A chance to serve as lead editor or producer of the weekly broadcast, plus podcast production, documentary features and promotional campaigns.' },
            { title: 'Communications Internship', tag: 'Gr 11–12', description: 'An application-based capstone working alongside the Director of Media & Communications on real school-wide content and live events.' },
          ],
        },
        {
          name: 'Technology',
          courses: [
            { title: 'Coding', tag: 'Gr 9–12', description: 'Building interactive web pages from scratch in HTML5, CSS3 and JavaScript, including accessibility, performance and debugging.' },
            { title: 'Tech Production and Photoshop', tag: 'Gr 9–12', description: 'Project-based Photoshop alongside chapel production — camera operation, lighting, imaging controls and video editing.' },
            { title: 'Advanced Placement Computer Science A', tag: 'AP', description: 'Object-oriented programming, algorithm development and data structures, equivalent to a first-semester college course.' },
          ],
        },
        {
          name: 'Physical Education',
          courses: [
            { title: 'Lifetime Fitness/Health', tag: 'Gr 9–10', description: 'The graduation-requirement course — health topics from nutrition to mental health, paired with daily aerobic, flexibility and strength work.' },
            { title: 'Team Sports', tag: 'Gr 9–12', description: 'Intermediate skill in selected team sports, with leadership development and athletics as a platform to share the Gospel.' },
            { title: 'Strength Training/Conditioning', tag: 'Gr 10–12', description: 'Weight training for major muscle groups plus conditioning routines; varsity athletes get priority for class spots.' },
            { title: 'In-Season Weight Training', tag: 'Gr 9–12', description: 'Lifting during a student’s designated sport season to gain strength, size and speed · it may be repeated, but only one credit counts toward graduation.' },
            { title: 'Speed and Agility Training, Beginning/Intermediate', tag: 'Gr 9–12', description: 'Targeted work on foot speed, leg turnover, sprint endurance and competitive balance for athletes.' },
            { title: 'Flexibility Training', tag: 'Gr 9–12', description: 'Students design their own flexibility program across static, isometric and dynamic stretching, with yoga and Pilates elements.' },
          ],
        },
        {
          name: 'Electives',
          courses: [
            { title: 'Advanced Placement Seminar', tag: 'AP', description: 'The first AP Capstone course, entered by application — cross-curricular inquiry, synthesis from multiple sources, and written and oral argument.' },
            { title: 'Advanced Placement Research', tag: 'AP', description: 'The second AP Capstone course, entered by application after AP Seminar — a year-long investigation culminating in a 4,000–5,000-word paper and oral defense.' },
            { title: 'Advanced Placement Psychology', tag: 'AP', description: 'The systematic, scientific study of behavior and mental processes across the major subfields of psychology.' },
            { title: 'Psychology', tag: 'Gr 9–12', description: 'A survey of the major principles of psychology, including human development, learning and memory, personality, stress, and abnormal behavior and treatment.' },
            { title: 'Personal Finance and Accounting', tag: 'Gr 10–12', description: 'A graduation requirement covering income, budgeting, credit, saving and investing, insurance and taxes.' },
            { title: 'Creative Writing', tag: 'Gr 9–12', description: 'Expressive writing across poetry, short stories, plays and comic strips, with strategies for getting past writer’s block.' },
            { title: 'Critical Thinking and Reasoning through Current Affairs', tag: 'Gr 9–12', description: 'Analysis of the political, economic, social and cultural issues shaping the United States and the world, through a biblical perspective.' },
            { title: 'Biblical Manhood', tag: 'Gr 10–12', description: 'The biblical understanding of masculinity and the role of men in family, church and society, open to young men.' },
            { title: 'Biblical Womanhood', tag: 'Gr 10–12', description: 'The biblical understanding of femininity and the role of women in family, church and society, open to young women.' },
            { title: 'SOAR', tag: 'Gr 9–12', description: 'Critical thinking, organization, time management, communication and career exploration — ideal for students transitioning into high school or wanting to strengthen their high school journey.' },
            { title: 'Student Intern', tag: 'Gr 9–12', description: 'A graded, application-based internship serving others through direct observation, hands-on work and reflection.' },
            { title: 'Work Release', tag: 'Gr 12', description: 'For seniors with a 3.0 GPA and an employer letter who leave school early for work · not available during the season of any sport the student plays that has after-school practices.' },
          ],
        },
      ],
    },
    {
      title: 'Middle School Courses',
      grades: 'Grades 6 – 8',
      teaser:
        '41 courses across 9 departments. They include a Summit Ministries worldview sequence in Bible and Algebra 1 for qualifying 8th-grade honors students. A quarterly enrichment rotation runs from sign language and coding to a 5K running course.',
      source: 'HGCS Middle School 2026-2027 Course Selection Catalog (17 pp.)',
      sourceUrl: 'https://hgchristian.org/ms-courses',
      departments: [
        {
          name: 'Bible',
          courses: [
            { title: 'Building on the Rock', tag: 'Gr 6', description: 'Summit Ministries’ Christian Worldview course, helping students interpret knowledge and build foundational beliefs and values from a biblical perspective.' },
            { title: 'Walking in Truth', tag: 'Gr 7', description: 'Summit Ministries’ Competing Worldviews course, comparing the key tenets of Christianity with Islam, naturalism and new spirituality.' },
            { title: 'Light Bearers', tag: 'Gr 8', description: 'Summit Ministries’ Christianity in Action course on living out a Christian worldview in a post-Christian culture and standing firm against humanistic ideas.' },
          ],
        },
        {
          name: 'English',
          courses: [
            { title: '6th Grade English', tag: 'Gr 6', description: 'Writing, literature, vocabulary and grammar, with reading comprehension across genres and a writing focus on narrative and descriptive work.' },
            { title: '7th Grade English', tag: 'Gr 7', description: 'Continued reading comprehension through literary analysis, with the writing focus moving to informative writing and literary analysis.' },
            { title: '8th Grade English', tag: 'Gr 8', description: 'Critical reading through synthesis and evaluation of genres, with persuasive and argumentative writing and research writing skills.' },
          ],
        },
        {
          name: 'History',
          courses: [
            { title: '6th Grade History', tag: 'Gr 6', description: 'The early civilizations of Ancient Egypt, the Near East, India, China, Greece and Rome, and their influence on the modern world.' },
            { title: '7th Grade History', tag: 'Gr 7', description: 'History and geography from the fall of the Roman Empire through the Age of Exploration, with emphasis on cultures and religions.' },
            { title: '8th Grade History', tag: 'Gr 8', description: 'American history from the first Americans through industrialism, including a class trip to Washington, DC each October.' },
          ],
        },
        {
          name: 'Math',
          courses: [
            { title: '6th Grade Math', tag: 'Gr 6', description: 'Reveal Math Course 1: fraction and decimal division, negative numbers, ratios and rates, expressions and equations, area, surface area and volume, and statistical reasoning.' },
            { title: '7th Grade Math', tag: 'Gr 7', description: 'Reveal Math Course 2: proportional relationships, rational numbers, scale drawings and geometric constructions, area, surface area and volume, and inferences from samples.' },
            { title: '8th Grade Math', tag: 'Gr 8', description: 'Reveal Math Course 3: linear equations in one or two variables, functions, and the Pythagorean Theorem applied to similarity and congruence.' },
            { title: '8th Grade - Algebra 1', tag: 'Honors', description: 'Offered to qualifying 8th Grade Honors students — equations, expressions, order of operations, properties, positive and negative numbers, inequalities, proportions, polynomials, factoring, graphing and radicals, with nightly homework.' },
          ],
        },
        {
          name: 'Science',
          courses: [
            { title: '6th Grade Science', tag: 'Gr 6', description: 'Life science — cells, heredity, creation vs. evolution, vertebrates and invertebrates, viruses, one-celled organisms and plants.' },
            { title: '7th Grade Science', tag: 'Gr 7', description: 'Physical science with a large focus on the scientific method and student-designed investigations, from energy and force to chemical reactions and magnetism.' },
            { title: '8th Grade Science', tag: 'Gr 8', description: 'Earth science focused on how the design of the earth supports life — its surface, atmosphere, space and water — through labs and projects.' },
          ],
        },
        {
          name: 'Life Skills',
          courses: [
            { title: 'Physical Education', tag: 'Gr 6', description: 'Individual and team sports built on the components of fitness, from football and soccer to volleyball and jump rope, with rules and skills tested.' },
            { title: 'Agility', tag: 'Gr 7–8', description: 'Agility drills, fitness challenges and obstacle courses to build coordination, balance, speed and confidence, for all fitness levels.' },
            { title: 'She Runs With Purpose', tag: 'Gr 7–8', description: 'For girls: a short biblical lesson each class, then walking and running that builds toward completing a 5K at the end of the nine weeks.' },
            { title: 'He Runs With Purpose', tag: 'Gr 7–8', description: 'For boys: a short biblical lesson each class, then walking and running that builds toward completing a 5K at the end of the nine weeks.' },
            { title: 'Healthy Habits', tag: 'Gr 7–8', description: 'Nutrition and wellness — balanced meals, hydration, energy and food choices, framed around how God designed the body.' },
            { title: 'Intro to American Sign Language', tag: 'Gr 7–8', description: 'The basics of ASL as a visual language, and a foundation for students who may take ASL as a high school foreign language.' },
            { title: 'Intro to Spanish', tag: 'Gr 7–8', description: 'Spanish culture and conversation, with simple grammar and verb conjugations and a heavy emphasis on vocabulary.' },
          ],
        },
        {
          name: 'Art',
          courses: [
            { title: 'Bible Sketch', tag: 'Gr 6', description: 'Bible study paired with sketching and watercolor, illustrating the themes of Creation, Fall, Redemption and Restoration.' },
            { title: 'Beginner Band (Year-Long)', tag: 'Gr 6', description: 'The fundamentals of instrumental music — technique, music reading, rhythm and tone — with no prior experience required.' },
            { title: 'Band (Year-Long)', tag: 'Gr 7–8', description: 'Continued instrumental instruction in technique, music reading, rhythm, tone and ensemble performance.' },
            { title: 'Sewing', tag: 'Gr 7–8', description: 'Hand sewing — buttons, seam repair and hemming — plus safe sewing-machine operation and simple construction, for beginners.' },
            { title: 'Praise Team', tag: 'Gr 7–8', description: 'A performance course for students who sing or play, building vocal, instrumental and worship-leadership skills through rehearsals and performances.' },
            { title: 'Choir', tag: 'Gr 7–8', description: 'Group singing, music reading and part-singing, with solo opportunities and a concert at the end of the course.' },
            { title: 'Drama', tag: 'Gr 7–8', description: 'Improvisation, pantomime, acting and theatre tech roles, ending with the staging of a one-act play.' },
            { title: 'Musical Theatre', tag: 'Gr 7–8', description: 'An introduction rotating dance, singing and acting, with a performance of one or two songs at the end.' },
            { title: 'Dance', tag: 'Gr 7–8', description: 'Basic technique across several forms, built mostly on modern dance and its use in worship, for beginners and experienced dancers alike.' },
          ],
        },
        {
          name: 'STEM/Tech',
          courses: [
            { title: 'Innovation Lab', tag: 'Gr 6–8', description: 'Hands-on STEM design challenges, experiments and collaborative projects that investigate real-world problems.' },
            { title: 'Intro to Digital Media', tag: 'Gr 7–8', description: 'Beginning graphic design in Adobe Photoshop — selections, layers, photo editing and vector graphics.' },
            { title: 'Coding', tag: 'Gr 7–8', description: 'An introduction to HTML, CSS and basic JavaScript that serves as the foundation for the high school coding program.' },
            { title: 'Graphic Design', tag: 'Gr 7–8', description: 'Visual design principles applied to a real project: designing a logo for a chosen or invented company.' },
          ],
        },
        {
          name: 'Faith & Leadership',
          courses: [
            { title: 'Navigating Middle School with Character and Faith', tag: 'Gr 6', description: 'A non-graded nine-unit course on the move to middle school — conflict, peer pressure, identity, honesty, failure and friendship through biblical truth.' },
            { title: 'Becoming a Young Man of God', tag: 'Gr 7–8', description: 'For middle school boys: activities, discussion and scripture on identity, masculinity and self-confidence.' },
            { title: 'Becoming a Young Woman of God', tag: 'Gr 7–8', description: 'For middle school girls: games and activities on setting boundaries, handling disappointment and growing spiritually away from media pressure.' },
            { title: 'Students on Mission', tag: 'Gr 7–8', description: 'What God is doing around the world through missionaries and local leaders, and how students might serve the Charlotte community.' },
            { title: 'Christian Leadership', tag: 'Gr 8', description: 'For selected 8th graders only: a one-semester course in servant leadership, with a year-long commitment to serve as campus leaders.' },
          ],
        },
      ],
    },
  ],
}

/* ── Gaston Day School ──────────────────────────────────────────────────────
   2025-26 Academic Profile PDF — the school's fullest published enumeration of
   its curriculum, printed as a subject table with H / DE / AP markers. There is
   no separate course-catalog PDF with descriptions and prerequisites, so Upper
   School descriptions below are condensed from the profile's own requirement
   language and the Upper School page rather than from a catalog.

   TEN AP courses, counted from the profile's own table (Private School Review
   says 9 and omits Chemistry, which the profile marks "(H)(AP)").

   The Lower School division is OMITTED entirely: Gaston Day publishes neither
   named courses nor subject areas for PS-4, only a description of how language
   arts, mathematics and integrated fine arts are structured. Per the standing
   no-empty-cards rule a division with zero named items gets no card, and the
   scope note rides on the Middle School teaser instead. */
const GASTON_DAY: CourseOfferings = {
  guideYear: '2025-26',
  divisions: [
    {
      title: 'Middle School Courses',
      grades: 'Grades 5 – 8',
      teaser:
        'Five subject strands by grade, plus required LEAD courses and arts electives. (The Early/Lower School, PS–4, publishes no named courses or per-grade subject list.)',
      source: 'gastonday.org — Middle School',
      sourceUrl: 'https://www.gastonday.org/middle-school/',
      notPublished:
        'Gaston Day publishes Middle School curriculum as subject strands for each grade, not as separate courses with their own descriptions. The rows below are those strands, as the school states them.',
      departments: [
        {
          name: 'Core',
          courses: [
            {
              title: 'English',
              tag: 'Gr 5–8',
              description: 'Literature, grammar and written composition across all four Middle School years.',
            },
            {
              title: 'Science',
              tag: 'Gr 5–8',
              description: 'Earth and Space Science in 5th, Life Science in 6th, Earth Systems in 7th and Physical Science in 8th.',
            },
            {
              title: 'Mathematics',
              tag: 'Gr 5–8',
              description: 'Grade-level mathematics with honors options, including Honors Algebra I available in 7th and 8th grade.',
            },
            {
              title: 'Social Studies',
              tag: 'Gr 5–8',
              description: 'Human Geography in 5th and 6th, U.S. History in 7th and World History I in 8th.',
            },
            {
              title: 'World Languages',
              tag: 'Gr 5–8',
              description: 'Language acquisition in 5th and 6th, then Conversational Spanish and Spanish I in 7th and 8th.',
            },
          ],
        },
        {
          name: 'Electives & LEAD',
          courses: [
            {
              title: 'LEAD',
              tag: 'Required',
              description: 'Required courses that, along with advisory, teach digital citizenship.',
            },
            {
              title: 'Art',
              tag: 'Elective',
              description: 'One of four fine-arts electives Middle School students choose between.',
            },
            {
              title: 'Drama',
              tag: 'Elective',
              description: 'Continues the drama classes that begin as early as second grade in the Lower School.',
            },
            {
              title: 'Chorus',
              tag: 'Elective',
              description: 'The Middle School Chorus, one of four fine-arts electives Middle School students choose between.',
            },
            {
              title: 'Band',
              tag: 'Elective',
              description: 'Feeds the MS Instrumental Ensemble — woodwinds, brass, percussion, piano and guitar.',
            },
          ],
        },
      ],
    },
    {
      title: 'Upper School Courses',
      grades: 'Grades 9 – 12',
      teaser:
        '46 named courses across eight departments, including 10 AP courses and one dual-enrollment course taught by Gaston Day faculty.',
      // Two 2025-26 editions are live. November is the one College Counseling links;
      // September (…/2025/09/New-GDS-Profile-25-26.pdf) prints British Literature.
      source: 'gastonday.org — Academic Profile 2025-2026, November 2025 edition (curriculum table)',
      sourceUrl:
        'https://www.gastonday.org/wp-content/uploads/2025/11/25-26-GDS-Profile-1.pdf',
      departments: [
        {
          name: 'English',
          courses: [
            { title: 'English 9', tag: 'Honors', description: 'First of the four required years of English.' },
            { title: 'English 10', tag: 'Honors', description: 'Second-year English, offered at the Honors level.' },
            { title: 'American Literature', tag: 'Honors', description: 'Upper-level survey offered at the Honors level.' },
            { title: 'European Literature (British Literature in the September edition)', tag: 'Honors', description: 'Upper-level survey at the Honors level. The November 2025 profile calls it European Literature. The September 2025 edition calls it British Literature.' },
            { title: 'English Literature & Composition', tag: 'AP', description: 'College-level literary analysis; all AP students must sit the exam.' },
            { title: 'English Language & Composition', tag: 'AP', description: 'College-level rhetoric and composition; all AP students must sit the exam.' },
          ],
        },
        {
          name: 'Mathematics',
          courses: [
            { title: 'Algebra I', tag: 'Honors', description: 'Required for graduation; also available in Middle School at the Honors level.' },
            { title: 'Geometry', tag: 'Honors', description: 'Required for graduation, offered at the Honors level.' },
            { title: 'Algebra II', tag: 'Honors', description: 'Required for graduation, offered at the Honors level.' },
            { title: 'PreCalculus', tag: 'Honors', description: 'Bridge course into the calculus sequence.' },
            { title: 'Advanced Functions and Models', description: 'One of the Upper School mathematics courses in the school\'s curriculum table.' },
            { title: 'Calculus', tag: 'Honors', description: 'Honors calculus, offered alongside the two AP calculus courses.' },
            { title: 'Statistics', tag: 'Honors', description: 'Honors statistics as a fourth-year mathematics option.' },
            { title: 'Calculus AB', tag: 'AP', description: 'An AP calculus course; all AP students must sit the exam.' },
            { title: 'Calculus BC', tag: 'AP', description: 'One of two AP calculus courses, alongside Calculus AB.' },
          ],
        },
        {
          name: 'Science',
          courses: [
            { title: 'Biology', tag: 'Honors / AP', description: 'Required lab science, offered at both Honors and AP level.' },
            { title: 'Chemistry', tag: 'Honors / AP', description: 'Required lab science, offered at both Honors and AP level.' },
            { title: 'Environmental Science', tag: 'Honors', description: 'A third-year lab science option at the Honors level.' },
            { title: 'Physics', tag: 'Honors', description: 'Honors physics; Physics II is offered at the AP level.' },
            { title: 'Physics II', tag: 'AP', description: 'The one AP physics course in the Upper School curriculum.' },
          ],
        },
        {
          name: 'Social Studies',
          courses: [
            { title: 'World History', tag: 'Honors', description: 'Required for graduation, offered at the Honors level.' },
            { title: 'US History', tag: 'Honors / AP', description: 'Required for graduation, offered at both Honors and AP level.' },
            { title: 'Government and Economics', tag: 'Honors / AP', description: 'Required for graduation, offered at both Honors and AP level.' },
          ],
        },
        {
          name: 'World Language',
          courses: [
            // B (plan consistency4, GD-T16): the Upper School page says "either French or
            // Spanish"; both profile editions' course tables print Spanish only. No winner picked.
            { title: 'Spanish I, II, III', description: 'The Upper School page requires completion through Level III in Spanish or French to graduate. International students for whom English is a second language are exempt. The profile’s course table lists only Spanish.' },
            { title: 'Spanish IV', tag: 'Honors', description: 'The final course in the Spanish sequence, beyond the graduation requirement.' },
          ],
        },
        {
          name: 'Fine Arts',
          courses: [
            { title: 'Band', description: 'One of the fine-arts courses counting toward the two-year requirement.' },
            { title: 'Concert Choir', description: 'Vocal ensemble carrying fine-arts credit.' },
            { title: 'Drama', description: 'Theatre course; the school stages two major productions a year including a spring musical.' },
            { title: 'Visual Art I, II, III', description: 'A three-step sequence covering drawing, painting, ceramics, printmaking and portfolio development.' },
            { title: 'Visual Art IV', tag: 'Honors', description: 'The final course in the visual-arts sequence; the school\'s curriculum table lists no AP Studio Art.' },
          ],
        },
        {
          name: 'PE / Health',
          courses: [
            { title: 'Physical Education', description: 'Counts toward the one-year PE/Health graduation requirement.' },
            { title: 'Health and Wellness', description: 'Counts toward the one-year PE/Health graduation requirement.' },
          ],
        },
        {
          name: 'Electives',
          courses: [
            { title: 'AP Computer Science', tag: 'AP', description: 'The tenth AP course, supported by a makerspace with 3-D printers, laser cutters and CNC machines.' },
            { title: 'Engineering', tag: 'Honors', description: 'Honors engineering, taught alongside the makerspace facilities.' },
            { title: 'Robotics', tag: 'Honors', description: 'Honors robotics; the school also runs a VEX Robotics Club, which qualified for Technology Student Association VEX Nationals in 2023.' },
            { title: 'Intro to Business', tag: 'Honors / DE', description: 'The one dual-enrollment course taught by Gaston Day faculty; DE credit is not calculated into the GPA.' },
            { title: 'Creative Writing', tag: 'Honors', description: 'A creative-writing elective offered at the Honors level.' },
            { title: 'Speech & Debate', description: 'A general elective in speech and debate.' },
            { title: 'Psychology', description: 'Social-science elective.' },
            { title: 'Human Geography', description: 'Social-science elective; also taught in Middle School at grade level.' },
            { title: 'Human Health and Medicine', description: 'Pre-health elective.' },
            { title: 'World Views', description: 'Elective examining differing worldviews.' },
            { title: 'Music Appreciation', description: 'Arts-adjacent elective.' },
            { title: 'Cinema Studies', description: 'Arts-adjacent elective in film analysis.' },
            { title: 'Yearbook', description: 'Student publication carrying course credit.' },
            { title: 'Strength & Conditioning I, II, III', description: 'A three-level athletic-performance elective sequence.' },
          ],
        },
      ],
    },
  ],
}

/* ── Charlotte Catholic High School ─────────────────────────────────────────
   2026-2027 Curriculum Guide (96pp), counted by course HEADER: 199 entries —
   196 coded headers plus 3 CPCC dual-enrollment courses. A header carrying two
   codes (Academic Skills 508/509, AP Microeconomics & Macroeconomics 953/954)
   is ONE entry. The first extraction (195) used a single-code header regex and
   missed four entries — two two-code headers, a code on the title line, and a
   header the PDF printed with its spaces dropped — corrected 2026-11-05. CCHS is a
   9–12 school, the only one on this roster with no lower or middle school, so
   it has exactly ONE division rather than three.

   Descriptions are condensed from the guide's own catalog prose. Note the guide
   lists 12 sections but only 11 are CCHS teaching departments — Dual Enrollment
   is three CPCC courses taken asynchronously for college credit, and it is kept as its own tab here
   because that is how the guide presents it. */
const CHARLOTTE_CATHOLIC: CourseOfferings = {
  guideYear: '2026-27',
  divisions: [
    {
      title: 'Upper School Courses',
      grades: 'GRADES 9 – 12',
      teaser:
        '199 courses across 11 departments plus dual enrollment — 26 AP, 43 Honors and 18 Advanced, with Visual & Performing Arts the largest department at 39.',
      source: 'CCHS Curriculum Guide 2026-2027 (96pp)',
      sourceUrl:
        'https://resources.finalsite.net/images/v1771958102/charlottecatholicorg/ggbqwr7ecdypclivyab5/2026-2027CurriculumGuideedited.pdf',
      departments: [
        {
          name: 'English',
          courses: [
            {
              title: 'English 9',
              description:
                'A review of grammar fundamentals and the basic conventions of essay writing.',
            },
            {
              title: 'Advanced English 9',
              tag: 'Advanced',
              description:
                'An overview and fast-paced review of grammar fundamentals and the basic conventions of essay writing.',
            },
            {
              title: 'SASP English 9: The Art of Language',
              tag: 'SASP',
              description:
                'The Art of Language cultivates mastery of language as both a tool for clear thought and an expression of beauty.',
            },
            {
              title: 'SASP English 9: Great Adventure Seminar',
              tag: 'SASP',
              description:
                'The Great Adventure Seminar invites students to journey through some of the greatest works of literature, exploring timeless questions about the human person and the universal story.',
            },
            {
              title: 'English 10',
              description:
                'World Literature through novels, short stories, drama and poetry · grammar basics, practiced in writing assignments · an introduction to essays that evaluate and analyze, using secondary sources · more work on vocabulary, reading comprehension and literary terms.',
            },
            {
              title: 'Advanced English 10',
              tag: 'Advanced',
              description:
                'World Literature through novels, short stories, drama and poetry · grammar basics, practiced in writing assignments · an introduction to essays that evaluate and analyze, using secondary sources · more work on vocabulary, reading comprehension and literary terms.',
            },
            {
              title: 'Honors English 10',
              tag: 'Honors',
              description:
                'Covers many of the same topics as Advanced English 10, with a more thorough focus on World Literature and more outside reading.',
            },
            {
              title: 'SASP English 10: Quest Seminar',
              tag: 'SASP',
              description:
                'Great books based: Homer, Odyssey; Plato, Apology; Boethius, Consolation of Philosophy; Anselm, Proslogion; Huxley, Brave New World.',
            },
            {
              title: 'English 11',
              description:
                'Writing skills such as prewriting, organization, drafting and revision · documented essays using primary and, in some cases, secondary sources · concentrated practice in literary analysis · reading comprehension · continued vocabulary work · a general survey of the periods and genres of American Literature, with attention to their historical and social setting.',
            },
            {
              title: 'Honors English 11',
              tag: 'Honors',
              description:
                'Writing skills such as prewriting, organization, drafting and revision · documented essays using primary and secondary resources · concentrated practice in writing analytical essays · reading comprehension · continued vocabulary work · a general survey of the periods and genres of American Literature · required extra reading and frequent short papers.',
            },
            {
              title: 'Advanced Placement English 11: English Language and Composition',
              tag: 'AP',
              description:
                'Covers much of the material in Honors English 11, plus the principles of rhetoric and argument.',
            },
            {
              title: 'English 12',
              description:
                'A survey of British Literature · review and practice of paragraph and essay structure · grammar practiced in writing assignments · reading comprehension, summary and analysis · writing documented essays using both primary and, in some cases, secondary sources · vocabulary work.',
            },
            {
              title: 'Honors English 12',
              tag: 'Honors',
              description:
                'An in-depth study of British Literature through close reading and discussion · advanced composition leading to several documented literary analyses using primary and, in some cases, secondary sources · vocabulary development.',
            },
            {
              title: 'Advanced Placement English 12: English Literature and Composition',
              tag: 'AP',
              description:
                'All the essentials of Honors English 12, plus several sophisticated texts.',
            },
            {
              title: 'Advanced Placement English 12: English Language and Composition',
              tag: 'AP',
              description:
                'Covers much of the material in Honors English 12, plus the principles of rhetoric and argument.',
            },
            {
              title: 'Journalism',
              description:
                'Practical experience in interviewing and writing techniques (news, features, editorials, sports coverage and reviews of cultural events), photography and layout.',
            },
            {
              title: 'Yearbook',
              description:
                'Students receive instruction in layout and design, copywriting and caption writing, photo selection and cropping, and all other components involved in producing the school yearbook.',
            },
            {
              title: 'Honors Social Issues in Literature',
              tag: 'Honors',
              description:
                'Honors Social Issues in Literature focuses on texts and authors who raise up issues of race, gender, ethnicity, and socio-economics.',
            },
          ],
        },
        {
          name: 'Interdisciplinary Studies', // plain-ok: interdisciplinary
          courses: [
            {
              title: 'Academic Skills 9-10, 11-12',
              description:
                'This one-semester course is designed for students in the Academic Achievement program who have been recommended by an Academic Achievement Program Teacher or previous school.',
            },
            {
              title: 'Guided Academic Support',
              description:
                'For 10th, 11th and 12th grade Academic Achievement students with a GPA of 2.9 or below.',
            },
            {
              title: 'Assistants',
              description:
                'Assistants do tasks for the office, counselors, alumni and campus ministry · evaluation is based on willingness to learn, initiative, performance of assigned tasks and skill in the assigned area · the course may only be taken one time.',
            },
            {
              title: 'Study Hall',
              description:
                'Supervised time for students to work independently on their coursework.',
            },
            {
              title: 'Options Scholars',
              tag: 'Options',
              description:
                'Options Scholars serve as academic peer mentors for students enrolled in the Options Program, building meaningful peer relationships while learning about various intellectual and developmental disabilities.',
            },
            {
              title: 'SAT Prep',
              description:
                'Prepares students for the SAT, with instruction split into two main parts: Evidence-Based Reading & Writing and Mathematics.',
            },
            {
              title: 'Sports Ethics',
              description:
                'Explores the deeper meaning of sport from an ethical and philosophical point of view.',
            },
            {
              title: 'Honors African American Studies',
              tag: 'Honors',
              description:
                'Honors African American Studies focuses on the historical, political, economic, and social figures and movements impacting Black Americans over the past 400+ years.',
            },
            {
              title: 'Honors Latin American Influence in the United States',
              tag: 'Honors',
              description:
                'Combines several subjects to explore the Latino influence in the United States in the last century.',
            },
            {
              title: 'Personal Finance',
              description:
                'Teaches personal skills needed daily, including opening a bank account, managing a checkbook and debit card, computing personal income tax and analyzing employment taxes.',
            },
            {
              title: 'Marketing Principles',
              description:
                'This is a beginning class to help students become familiar with the world of business through a marketing perspective.',
            },
            {
              title: 'Introduction to Accounting',
              description:
                'Teaches the basic principles of the Accounting Cycle as it applies to businesses.',
            },
            {
              title: 'Advanced Placement Computer Science A',
              tag: 'AP',
              description:
                'Advanced Placement Computer Science A emphasizes object-oriented programming methodology, with a strong focus on problem solving and algorithm development.',
            },
            {
              title: 'Advanced Placement Computer Science Principles',
              tag: 'AP',
              description:
                'AP Computer Science Principles is designed to introduce students to the foundational concepts of computer science and computational thinking while exploring the impact of computing on society.',
            },
            {
              title: 'Advanced Placement Cybersecurity Kickstart',
              tag: 'AP',
              description:
                'AP Cybersecurity offers a broad introduction to the field and aligns closely with a college-level, introductory cybersecurity course.',
            },
            {
              title: 'Introduction to STEM',
              description:
                'For students who like to build and wonder how things work: a hands-on rotation through STEM fields, plus research and presentations on STEM topics, including careers that suit them.',
            },
            {
              title: 'Introduction to Engineering',
              description:
                'Introduction to Engineering is designed to develop foundational concepts and skills that will prepare students for more advanced courses in engineering.',
            },
            {
              title: 'Honors Electrical and Computing Engineering',
              tag: 'Honors',
              description:
                'Prepares students for advanced courses in electrical and computing engineering.',
            },
            {
              title: 'Honors Civil and Construction Engineering',
              tag: 'Honors',
              description:
                'Prepares students for college level courses in civil and construction engineering · design concepts such as building systems and materials, structures and loads, transportation and environmental concepts · kinds of bridges and the basics of structural analysis · designing city infrastructure and practicing city planning.',
            },
            {
              title: 'Honors Engineering Capstone',
              tag: 'Honors',
              description:
                'Honors Engineering Capstone is available for students who completed prior CCHS engineering courses and are interested in pursuing a degree in engineering fields.',
            },
          ],
        },
        {
          name: 'Mathematics',
          courses: [
            {
              title: 'Algebra I',
              description:
                'A review of operations with integers, fractions and decimals · solving equations and inequalities in one variable · an introduction to functions · linear functions · systems of linear equations and inequalities · working with polynomials · factoring polynomials · quadratic functions · showing data and summing it up in numbers.',
            },
            {
              title: 'Advanced Algebra I',
              tag: 'Advanced',
              description:
                'A brief review of operations with integers, fractions and decimals · solving equations and inequalities in one variable · an introduction to functions · linear functions · systems of linear equations and inequalities · working with polynomials · factoring polynomials · quadratic functions · showing data and summing it up in numbers.',
            },
            {
              title: 'Geometry',
              description:
                'Basic terms and symbols · congruence and similarity of polygons and circles · area and volume · parallel and perpendicular lines · transformations · an introduction to proof.',
            },
            {
              title: 'Advanced Geometry',
              tag: 'Advanced',
              description:
                'Basic terms and symbols · congruence and similarity of polygons and circles · area and volume · parallel and perpendicular lines · transformations and proofs.',
            },
            {
              title: 'Honors Geometry',
              tag: 'Honors',
              description:
                'A demanding course for students with a strong work ethic and critical-thinking skills, covering in depth: basic terms and symbols · congruence and similarity of polygons and circles · parallel and perpendicular lines · transformations and proofs.',
            },
            {
              title: 'Algebra II',
              description:
                'Linear, quadratic, exponential, logarithmic, radical, rational and trigonometric functions · complex numbers · correlation and regression.',
            },
            {
              title: 'Advanced Algebra II',
              tag: 'Advanced',
              description:
                'Linear, quadratic, exponential, logarithmic, radical, rational and trigonometric functions · complex numbers · correlation and regression · normal models · confidence intervals for proportions and means.',
            },
            {
              title: 'Honors Algebra II',
              tag: 'Honors',
              description:
                'A demanding course for students with a strong work ethic and critical-thinking skills, covering in depth: linear, quadratic and exponential functions · logarithmic, radical, rational and trigonometric functions · complex numbers · correlation and regression · normal models · confidence intervals for proportions and means.',
            },
            {
              title: 'Advanced Algebra 3/Statistics',
              tag: 'Advanced',
              description:
                'Prepares students for an Algebra, Statistics or Pre-Calculus course at the university level.',
            },
            {
              title: 'Advanced Algebra 4/Trigonometry',
              tag: 'Advanced',
              description:
                'Prepares students for an Algebra, Statistics, Pre-Calculus or Calculus course at the university level.',
            },
            {
              title: 'Functions and Modeling',
              description:
                'Further study of linear, quadratic, exponential, logarithmic and trigonometric functions.',
            },
            {
              title: 'Advanced Pre-Calculus',
              tag: 'Advanced',
              description:
                'Further development and analysis of functions, including polynomial, rational, exponential, logarithmic and trigonometric functions.',
            },
            {
              title: 'Honors Pre-Calculus',
              tag: 'Honors',
              description:
                'A demanding course for students with a strong work ethic and critical-thinking skills, covering further development and analysis of functions, such as polynomial, rational, exponential, logarithmic and trigonometric functions · probability · counting · sequences and series · conic sections · the complex number system · hypothesis tests for means and proportions.',
            },
            {
              title: 'Honors Calculus',
              tag: 'Honors',
              description:
                'Topics included in this course are limits, derivatives of both algebraic and transcendental functions, methods of integration, and applications of the derivative and integral.',
            },
            {
              title: 'Advanced Placement Statistics',
              tag: 'AP',
              description:
                'The AP Statistics course is equivalent to a one-semester, introductory, non-calculus-based college course in statistics.',
            },
            {
              title: 'Advanced Placement Calculus AB',
              tag: 'AP',
              description:
                'Advanced Placement Calculus AB is roughly equivalent to a first semester college calculus course devoted to topics in differential and integral calculus.',
            },
            {
              title: 'Advanced Placement Calculus BC',
              tag: 'AP',
              description:
                'Advanced Placement Calculus BC is roughly equivalent to both first and second semester college calculus courses · the course covers Calculus AB, extended to different types of equations, plus sequences and series · topics in differential and integral calculus include limits, derivatives, definite integrals, the Fundamental Theorem of Calculus and series · every student must take the AP Calculus BC exam.',
            },
          ],
        },
        {
          name: 'Options Program / Pathways Program',
          courses: [
            {
              title: 'Options English 9',
              tag: 'Options',
              description:
                'A life-skills English course for grade 9 students in the Options Program.',
            },
            {
              title: 'Options English 10',
              tag: 'Options',
              description:
                'A life-skills English course for grade 10 students in the Options Program.',
            },
            {
              title: 'Options English 11',
              tag: 'Options',
              description:
                'A life-skills English course for grade 11 students in the Options Program.',
            },
            {
              title: 'Options English 12',
              tag: 'Options',
              description:
                'A life-skills English course for grade 12 students in the Options Program.',
            },
            {
              title: 'Options Year 1',
              tag: 'Options',
              description:
                'For grade 9 students in the Options Program; the school’s guide gives no other description.',
            },
            {
              title: 'Options Year 2',
              tag: 'Options',
              description:
                'For grade 10 students in the Options Program; the school’s guide gives no other description.',
            },
            {
              title: 'Options Year 3',
              tag: 'Options',
              description:
                'For grade 11 students in the Options Program; the school’s guide gives no other description.',
            },
            {
              title: 'Options Year 4',
              tag: 'Options',
              description:
                'For grade 12 students in the Options Program; the school’s guide gives no other description.',
            },
            {
              title: 'Options PE',
              tag: 'Options',
              description:
                'For students in grades 9–12 in the Options Program; the school’s guide gives no other description.',
            },
            {
              title: 'Math Life 1',
              tag: 'Options',
              description:
                'A life-skills math course for grade 9 students in the Options Program.',
            },
            {
              title: 'Math Life 2',
              tag: 'Options',
              description:
                'A life-skills math course for grade 10 students in the Options Program.',
            },
            {
              title: 'Options Personal Finance',
              tag: 'Options',
              description:
                'For grade 11 students in the Options Program; the school’s guide gives no other description.',
            },
            {
              title: 'Options Financial Management',
              tag: 'Options',
              description:
                'For grade 12 students in the Options Program; the school’s guide gives no other description.',
            },
            {
              title: 'Pathway Program',
              tag: 'Options',
              description:
                'A two-year extension of the Options Program beyond the traditional high school experience · individualized teaching in life skills · workplace readiness · social communication · getting around in the community · college readiness · real-world practice such as job training, internships, guided community experiences and more academic work · the program aims to support growth toward independent living.',
            },
          ],
        },
        {
          name: 'Philosophy',
          courses: [
            {
              title: 'Introduction to Philosophy: Human Person',
              description:
                'Studies what it means to call human beings persons (beings with freedom and an inner life capable of knowing and loving).',
            },
            {
              title: 'Ethics',
              description:
                'Introduces classical philosophy’s approach to ethics through a Catholic lens.',
            },
            {
              title: 'Logic',
              description:
                'Logic builds students’ ability to think critically and apply logical reasoning across many subjects, identifying proper logical forms and exposing fallacies.',
            },
          ],
        },
        {
          name: 'Physical Education',
          courses: [
            {
              title: 'Health',
              description:
                'The Health course aims to build a whole-person understanding of health, stressing the connection between physical, mental, emotional and spiritual well-being.',
            },
            {
              title: 'Physical Education',
              description:
                'The Physical Education course is designed to promote the development of a healthy and active lifestyle through a variety of physical activities and sports.',
            },
            {
              title: 'Aerobics',
              description:
                'Focuses on simple endurance and aerobic movements to increase physical abilities.',
            },
            {
              title: 'Men’s Weightlifting',
              description:
                'Teaches proper weightlifting technique, how to target specific muscle groups and how to design and follow a lifting schedule suited to male students.',
            },
            {
              title: 'Women’s Weightlifting',
              description:
                'Teaches proper weightlifting technique, how to target specific muscle groups and how to design and follow a lifting schedule suited to female students.',
            },
            {
              title: 'Jazzercise',
              description:
                'Focuses on the elements of dance with cardio movement exercises, plus Pilates and stretching.',
            },
            {
              title: 'Team Sports: Upperclassmen PE',
              description:
                'Various team activities, with emphasis on group and individual choice and carry-over activities.',
            },
            {
              title: 'Honors Weightlifting & Wellness',
              tag: 'Honors',
              description:
                'This advanced course is designed for students who have successfully completed introductory weightlifting classes and are ready to deepen their understanding of strength training, fitness, health, and wellness.',
            },
          ],
        },
        {
          name: 'Science',
          courses: [
            {
              title: 'Biology',
              description:
                'A broad introduction to the basic principles of biology through the study of humans and their interaction with other organisms and their shared environment · cell structure and function · the structure and function of plants and animals (systems study) · reproduction · genetics · evolution · ecology · laboratory exercises, dissection and lab reports are significant factors in the grade.',
            },
            {
              title: 'Advanced Biology',
              tag: 'Advanced',
              description:
                'Introduces the in-depth study of the basic principles of biological processes.',
            },
            {
              title: 'Integrated Chemistry and Physics',
              description:
                'Integrated Chemistry and Physics explores matter, energy, and the interaction between matter and energy.',
            },
            {
              title: 'Advanced Chemistry',
              tag: 'Advanced',
              description:
                'Covers the fundamentals of chemistry, including atomic structure · writing chemical names and formulas · balancing chemical equations · solving stoichiometric problems · the behavior of gases · properties of solutions · acid-base chemistry.',
            },
            {
              title: 'Honors Chemistry',
              tag: 'Honors',
              description:
                'A demanding course for students with a strong work ethic and critical-thinking skills, covering the structure, properties and changes of matter: atomic structure · bonding · chemical names and formulas · periodic properties · chemical equations and types of reactions · stoichiometric calculations · acid-base theories · redox and equilibrium.',
            },
            {
              title: 'Oceanography',
              description:
                'Oceanography explores the geology, chemistry, physics, marine biology, and ecology of the oceans.',
            },
            {
              title: 'Environmental Science',
              description:
                'Environmental Science is offered to those students interested in studying present issues concerning the earth and its environment.',
            },
            {
              title: 'Physics',
              description:
                'This introductory physics course is designed to relate the principles of physics to the world that surrounds the students.',
            },
            {
              title: 'Honors Anatomy and Physiology',
              tag: 'Honors',
              description:
                'A demanding course for students with a strong work ethic and critical-thinking skills, covering the systems of the human body: digestive · circulatory · respiratory · locomotive (skeletal and muscular) · excretory · dissection and a research paper are required.',
            },
            {
              title: 'Honors Nutritional Science',
              tag: 'Honors',
              description:
                'An introduction to human nutrition, health and their impacts on society.',
            },
            {
              title: 'Advanced Placement Biology',
              tag: 'AP',
              description:
                'Advanced Placement Biology is designed for students who are strongly considering furthering their studies in the life sciences and/or medical fields.',
            },
            {
              title: 'Advanced Placement Chemistry',
              tag: 'AP',
              description:
                'Advanced Placement Chemistry is a second-year chemistry course, a highly intensive science elective covering the topics usually included in a first-year college level chemistry course.',
            },
            {
              title: 'Advanced Placement Environmental Science',
              tag: 'AP',
              description:
                'Covers topics usually included in a first year college course in environmental science.',
            },
            {
              title: 'Advanced Placement Physics 1: Algebra-Based',
              tag: 'AP',
              description:
                'An algebra-based, introductory college-level physics course covering these content areas: Kinematics · Forces and Translational Dynamics · Work, Energy, and Power · Linear Momentum · Torque and Rotational Dynamics · Energy and Momentum of Rotating Systems · Oscillations · Fluids · every student must take the AP Physics 1: Algebra-Based exam.',
            },
            {
              title: 'Advanced Placement Physics C: Mechanics',
              tag: 'AP',
              description:
                'A full-year, in-depth study of Newtonian mechanics: kinematics · Newton’s laws of motion · work, energy and power · systems of particles and linear momentum · circular motion and rotation · oscillations and gravitation · the course is heavily lab based, with a required lab notebook and problem solving that uses calculus · every student must take the AP Physics C: Mechanics exam.',
            },
            {
              title: 'Sports Medicine',
              description:
                'Sports Medicine is a hands-on course for students interested in athletic performance, injury prevention, health care, and human movement.',
            },
            {
              title: 'Forensic Science',
              description:
                'This semester course will familiarize students with the basic principles and uses of forensic science in the American justice system.',
            },
            {
              title: 'Biotechnology',
              description:
                'A comprehensive introduction to the scientific concepts and laboratory research techniques used in biotechnology today.',
            },
          ],
        },
        {
          name: 'Social Studies',
          courses: [
            {
              title: 'World History',
              description:
                'This is a college prep survey course in World History with a scope and sequence that includes both western and non-western cultures and societies to the present.',
            },
            {
              title: 'Advanced World History',
              tag: 'Advanced',
              description:
                'Students read actively and creatively, evaluating historical evidence from primary and secondary sources, analyzing visual materials, interpreting data, and recognizing point of view and bias.',
            },
            {
              title: 'Honors World History',
              tag: 'Honors',
              description:
                'Honors World History is the highest-level World History class at Charlotte Catholic · assignment deadlines are often given days or even weeks in advance, so students must plan their work and manage their time to succeed · the course runs from Ancient World history, focusing on religions, empires and introductory skills, through early China to the Cold War · a strong emphasis on thinking and writing skills makes the assigned reading essential · not a Eurocentric class: students learn European history and a great deal about Africa, Asia and Latin America.',
            },
            {
              title: 'SASP World History: Icon of Christian Art',
              tag: 'SASP',
              description:
                'Examines how Western and Near Eastern civilizations developed through the historical and artistic influence of Christianity.',
            },
            {
              title: 'U.S. History',
              description:
                'This survey course is a college prep level course that examines the political, economic, social, and cultural development of the United States.',
            },
            {
              title: 'Honors U.S. History',
              tag: 'Honors',
              description:
                'Covers the major topics of United States history in greater depth than college prep U.S. History, with more independent reading, source analysis and historical writing.',
            },
            {
              title: 'Advanced Placement U.S. History',
              tag: 'AP',
              description:
                'This is a college level course in which students investigate significant events, individuals, developments, and historical processes in United States history from approximately 1491 to the present.',
            },
            {
              title: 'Psychology',
              description:
                'An introduction to the scientific study of human behavior and mental processes.',
            },
            {
              title: 'Advanced Placement Psychology',
              tag: 'AP',
              description:
                'A college-level introduction to the systematic and scientific study of human behavior and mental processes.',
            },
            {
              title: 'Politics',
              description:
                'A college prep level U.S. Government class introducing the foundations, structures and processes of the American political system.',
            },
            {
              title: 'Honors Politics',
              tag: 'Honors',
              description:
                'Covers the same foundational topics as the college prep level U.S. Government course, but in greater depth, at a faster pace and with more extensive reading and writing.',
            },
            {
              title: 'Advanced Placement United States Government',
              tag: 'AP',
              description:
                'A college-level introduction to the key political concepts, ideas, institutions, policies, interactions, roles and behaviors that characterize the constitutional system and political culture of the United States.',
            },
            {
              title: 'Economics',
              description:
                'A college prep level course in the basic principles of economics, with a main focus on the American economic system.',
            },
            {
              title: 'Honors Economics',
              tag: 'Honors',
              description:
                'Builds a thorough understanding of the principles of economics that apply to how individual decision makers, including consumers and producers, behave within the larger economic system.',
            },
            {
              title: 'Advanced Placement Microeconomics',
              tag: 'AP',
              description:
                'A college-level introduction to the principles of economics that apply to the behavior of individual consumers, firms and resource owners.',
            },
            {
              title: 'Advanced Placement Microeconomics & Macroeconomics',
              tag: 'AP',
              description:
                'Covers both macroeconomics and microeconomics and is equivalent to two semester-long courses, one in macroeconomic theory and one in microeconomic theory.',
            },
            {
              title: 'Advanced Placement European History',
              tag: 'AP',
              description:
                'Covers key events, figures and developments in Europe from 1450 to the present, with practice analyzing sources and forming arguments; every student must take the AP European History exam.',
            },
          ],
        },
        {
          name: 'Theology',
          courses: [
            {
              title: 'Faith and Revelation: Knowing God through Sacred Scripture',
              description:
                'A brief orientation to philosophy and logic, then a study of how God reveals himself to people.',
            },
            {
              title: 'The Blessed Trinity and Our Christian Vocation',
              description:
                'Studies the Blessed Trinity – one God in three divine Persons: Father, Son, and Holy Spirit – the central mystery of the Christian Faith.',
            },
            {
              title: 'SASP Theology 9: Sacred Scripture',
              tag: 'SASP',
              description:
                'Sacred Scripture offers students a deep encounter with the Word of God through a traditional, liberal arts lens.',
            },
            {
              title: 'The Mystery of Redemption and Christian Discipleship',
              description:
                'Covers the meaning of redemption, Original Sin, and how the promise of salvation to the first parents is fulfilled in the life, Death, Resurrection, and Ascension of Jesus Christ.',
            },
            {
              title: 'The Church: Sacrament of Salvation',
              description:
                'Studies how the Church, established by Jesus Christ and guided by the Holy Spirit, carries on Christ’s saving work as the Sacrament of Communion and the Sacrament of Salvation.',
            },
            {
              title: 'SASP Theology 10: Wisdom of the Fathers',
              tag: 'SASP',
              description:
                'Immerses students in the works of the major Fathers of the Church and how they shaped its theology and understanding of Divine Revelation (Sacred Tradition and Sacred Scripture).',
            },
            {
              title: 'The Sacraments: Source of Our Life in Christ',
              description:
                'Studies how Jesus Christ, out of his great love for humanity, instituted the Sacraments as the ordinary means of receiving salvation and entrusted them to the Church.',
            },
            {
              title: 'Our Moral Life in Christ',
              description:
                'Through participation in this course students will learn how a well-formed conscience is essential to make moral decisions.',
            },
            {
              title: 'Catholic Apologetics',
              description:
                'Prepares students for active dialogue with non-Catholics in public life.',
            },
            {
              title: 'Vocations and the Universal Call to Holiness',
              description:
                'Explores the vocations of life that spring from Baptism, and how God calls each person to holiness on earth and to eternal life with him in heaven.',
            },
            {
              title: 'The Social Doctrine of the Catholic Church',
              description:
                'Introduces the social teachings of the Catholic Church: love and family · law and justice · war and peace · wealth and poverty · rights and duties · freedom and obligation.',
            },
            {
              title: 'History of the Church',
              description:
                'Covers the story from God’s definitive intervention into human history in the Person of his Son, through his Church, to the present day.',
            },
            {
              title: 'Honors Gospel and Film',
              tag: 'Honors',
              description:
                'Teaches students to develop a standard for analyzing what they see portrayed in movies.',
            },
            {
              title: 'Honors Ecumenical and Interreligious Studies',
              tag: 'Honors',
              description:
                'An overview of world religions, including Judaism, Christianity, Islam, Hinduism and Buddhism.',
            },
          ],
        },
        {
          name: 'Visual and Performing Arts',
          courses: [
            {
              title: 'Art I',
              description:
                'Art I is an introductory course focusing on fundamental art skills, exploring various media and tools, including painting, drawing and sculpture.',
            },
            {
              title: 'Art II',
              description:
                'Art II is an intermediate course focused on expanding on fundamental art skills learned in Art I, with an emphasis on further developing drawing techniques.',
            },
            {
              title: 'Art III',
              description:
                'Art III is a proficient course focused on developing techniques in painting and printmaking.',
            },
            {
              title: 'Honors Portfolio Prep',
              tag: 'Honors',
              description:
                'Honors Portfolio Prep is an advanced course designed to prepare students for AP Studio Art and college portfolio submissions.',
            },
            {
              title: 'Honors Art IV',
              tag: 'Honors',
              description:
                'Honors Art IV is an advanced course focusing on refining proficient art skills through experimental and advanced techniques.',
            },
            {
              title: 'AP Studio Art',
              tag: 'AP',
              description:
                'AP Studio Art is a college equivalent course in which students create a 2D Design or a Drawing portfolio to be evaluated by the College Board.',
            },
            {
              title: 'Ceramics I',
              description:
                'Ceramics I is an introductory course focusing on fundamental skills for working with clay.',
            },
            {
              title: 'Ceramics II',
              description:
                'Ceramics II is an intermediate course focusing on fundamental skills for working with the pottery wheel.',
            },
            {
              title: 'Introduction to Photography',
              description:
                'An introduction to photographic composition and the controls of a digital SLR (DSLR) camera, with a focus on available light.',
            },
            {
              title: 'Photography II',
              description:
                'Photography II is a continuation of Photography I and requires students to have a good working knowledge of DSLR camera controls and the fundamentals of composition.',
            },
            {
              title: 'Photography III',
              description:
                'Photography III is a continuation of Photography I and II and requires students to have a thorough knowledge of DSLR camera controls and the fundamentals of composition.',
            },
            {
              title: 'Digital Art and Graphic Design',
              description:
                'The foundational premise of graphic design is that the artist/designer uses words and pictures to tell a story.',
            },
            {
              title: 'Digital Art, Graphics, and Anime',
              description:
                'A visual tour of how comics and advertising graphics, including the current anime craze, evolved over the past century into a dominant force in the culture.',
            },
            {
              title: 'Freshman Men’s Chorus',
              description:
                'Offers incoming freshman men a chance to develop their singing voices through choral singing, correct breathing, sight singing and vocal production techniques.',
            },
            {
              title: 'Freshman Women’s Chorus',
              description:
                'Offers incoming freshman women a chance to develop their singing voices through choral singing, correct breathing, sight singing and vocal production techniques.',
            },
            {
              title: 'Choral Ensemble',
              description:
                'The Choral Ensemble is an intermediate level choir of students who are continuing to develop their singing voices through choral singing, correct breathing, sight singing, and vocal production techniques.',
            },
            {
              title: 'Women’s Chamber Ensemble',
              description:
                'An auditioned, proficient level choir for women with previous singing experience.',
            },
            {
              title: 'Honors Women’s Chamber Ensemble',
              tag: 'Honors',
              description:
                'An auditioned, proficient and advanced level choir for women with previous singing experience.',
            },
            {
              title: 'Men’s Chamber Ensemble',
              description:
                'An auditioned, proficient level choir for men with previous singing experience.',
            },
            {
              title: 'Honors Men’s Chamber Ensemble',
              tag: 'Honors',
              description:
                'An auditioned, proficient and advanced level choir for men with previous singing experience.',
            },
            {
              title: 'Honors Concert Choir',
              tag: 'Honors',
              description:
                'An auditioned, advanced level mixed choir for men and women with significant previous singing experience.',
            },
            {
              title: 'Costume Design and Production',
              description:
                'Lays the groundwork for hands-on experience in the world of clothing design and application, in a class the school calls award-winning.',
            },
            {
              title: 'Honors Costume Design and Production',
              tag: 'Honors',
              description:
                'Uses color theory and aesthetics to show why costumes look great, building skills that the school says can launch a career in the industry.',
            },
            {
              title: 'Theatre: Design and Tech',
              description:
                'For students interested in the craft of technical theatre: a chance to design, build, rig, and engineer all the technical elements of the school’s theatre performances.',
            },
            {
              title: 'Honors Theatre: Design and Tech',
              tag: 'Honors',
              description:
                'An advanced course in which students not only create the sets but gain the tools to work in a professional setting, applying all the concepts of design and aesthetics · students run all lighting and sound for the school and its facilities, and take extra time to set up and break down for school Masses and events · students in this course also take leadership roles in all theatrical productions.',
            },
            {
              title: 'On The Stage: Acting, Directing, Movie Making',
              description:
                'A beginning course in the craft of acting, directing, and movie making, where students learn what it takes to command an audience through performance.',
            },
            {
              title: 'Behind the Scenes: Set Design, Construction, Lighting, Sound and Costuming',
              description:
                'Covers stage craft, a vast field that the school says can lend itself to numerous other career paths.',
            },
            {
              title: 'Acting',
              description:
                'For students who want to seriously pursue all acting techniques, for the stage as well as the screen.',
            },
            {
              title: 'Honors Acting',
              tag: 'Honors',
              description:
                'Honors Acting requires students to put time, energy and commitment into fulfilling superior theater student requirements.',
            },
            {
              title: 'Honors TV, Film, and Production',
              tag: 'Honors',
              description:
                'Builds on students’ knowledge of the principles, procedures and techniques of television/web series production.',
            },
            {
              title: 'Dance I',
              description:
                'Dance I is an introductory course for incoming freshmen with little or no formal dance instruction · the course is also open to those who want to learn and possibly grow their dance knowledge and technique.',
            },
            {
              title: 'Dance II',
              description:
                'Dance II is an intermediate to advanced dance class · students with previous dance experience, outside school or through Dance I freshman year, keep improving their technique and performance skills.',
            },
            {
              title: 'Honors Dance III',
              tag: 'Honors',
              description:
                'Dance III is an honors level performance course that highlights students’ advanced technique through applying choreography · the class meets the full year · two staged recitals are required, including student-choreographed pieces · the purchase of appropriate dance shoes is required.',
            },
            {
              title: 'Concert Band',
              description:
                'Students with playing experience join through an audition and are expected to be proficient on their instrument, know basic music theory and read music fluently · emphasis on tone quality, intonation and advanced or extended techniques · students are expected to attend after-school rehearsals and performances · members are expected to be in the marching band in the fall · wind players should sign up for this course · at-home practice is required · performance events are mandatory.',
            },
            {
              title: 'Honors Wind Ensemble',
              tag: 'Honors',
              description:
                'For juniors and seniors who have completed one year of Concert Band and want honors credit for their participation in band.',
            },
            {
              title: 'Percussion',
              description:
                'For members of the symphonic band who play percussion instruments, covering the fundamentals of playing percussion and applying musicianship skills to the genre.',
            },
            {
              title: 'Honors Percussion',
              tag: 'Honors',
              description:
                'For members of the percussion group who want honors credit for their participation in band.',
            },
            {
              title: 'Introduction to Guitar',
              description:
                'A performance-based class in the fundamentals of acoustic guitar playing.',
            },
            {
              title: 'Guitar II',
              description:
                'For the intermediate-advanced guitar student · continues Guitar I with more emphasis on improving the fundamentals through sight reading, scales, chord spellings, modes and finger picking · students perform in groups as well as solo.',
            },
          ],
        },
        {
          name: 'World Languages',
          courses: [
            {
              title: 'French I',
              description:
                'The French I course involves the elementary acquisition of the four fundamental skills of learning the language: reading, writing, listening, and speaking.',
            },
            {
              title: 'French II',
              description:
                'Builds on the foundation from French I and deepens understanding of reading, writing, listening and speaking.',
            },
            {
              title: 'Advanced French II',
              tag: 'Advanced',
              description:
                'Builds on the foundation from French I and deepens understanding of reading, writing, listening and speaking · at the Advanced level, the language used in class is more complex, the pace is faster and expectations are more demanding.',
            },
            {
              title: 'Advanced French III',
              tag: 'Advanced',
              description:
                'An advanced course that builds understanding of the French language by continuing to develop and apply it in reading, writing, listening and speaking · a strong emphasis on grammar and speaking.',
            },
            {
              title: 'Honors French III',
              tag: 'Honors',
              description:
                'Prepares students for Honors French IV or AP French Language and Culture by building a deeper understanding of more complex reading, writing, listening and speaking.',
            },
            {
              title: 'Honors French IV',
              tag: 'Honors',
              description:
                'On the linguistic level, the acquisition and honing of the four language skills are still constant goals within a culturally rich setting.',
            },
            {
              title: 'Advanced Placement French V',
              tag: 'AP',
              description:
                'The Advanced Placement French Language and Culture course is equivalent to an introductory college-level course and builds students’ ability to communicate in French through cultural content.',
            },
            {
              title: 'German I',
              description:
                'The German I course involves the elementary acquisition of the four fundamental skills of learning the language: reading, writing, listening, and speaking.',
            },
            {
              title: 'German II',
              description:
                'Builds on the foundation from German I and deepens understanding of reading, writing, listening and speaking.',
            },
            {
              title: 'Honors German III',
              tag: 'Honors',
              description:
                'Prepares students for Honors German IV or AP German Language and Culture by building a deeper understanding of more complex reading, writing, listening and speaking.',
            },
            {
              title: 'Honors German IV',
              tag: 'Honors',
              description:
                'On the linguistic level, the acquisition and honing of the four language skills are still constant goals within a culturally rich setting.',
            },
            {
              title: 'Advanced Placement German V',
              tag: 'AP',
              description:
                'The Advanced Placement German Language and Culture course is equivalent to an introductory college-level course and builds students’ ability to communicate in German through cultural content.',
            },
            {
              title: 'Latin I',
              description:
                'The Latin I course involves the elementary acquisition of Latin grammar, reading, and vocabulary.',
            },
            {
              title: 'Latin II',
              description:
                'Builds on Latin I with more complex sentence structures and a larger vocabulary, preparing students to read well-known authors from the ancient world.',
            },
            {
              title: 'Advanced Latin II',
              tag: 'Advanced',
              description:
                'Builds on Latin I with more complex sentence structures and a larger vocabulary, preparing students to read well-known authors from the ancient world · at the Advanced level, the language is more complex, the pace faster and the expectations higher.',
            },
            {
              title: 'Advanced Latin III',
              tag: 'Advanced',
              description:
                'Advanced Latin III further reviews and applies Latin vocabulary and grammar, through readings in adapted and authentic Latin literature and practice reading and interpreting prose and poetry.',
            },
            {
              title: 'Honors Latin III',
              tag: 'Honors',
              description:
                'For students who have shown mastery of Latin fundamentals and are ready for authentic literary texts.',
            },
            {
              title: 'Honors Latin lV',
              tag: 'Honors',
              description:
                'Focuses on the rhetorical, metrical and cultural conventions of epic and lyric poetry.',
            },
            {
              title: 'Advanced Placement Latin',
              tag: 'AP',
              description:
                'The Advanced Placement Latin course focuses on advanced Latin language acquisition through close reading, textual analysis, and contextualization of authentic texts.',
            },
            {
              title: 'Spanish I',
              description:
                'The Spanish I course involves the elementary acquisition of the four fundamental skills of learning the language: reading, writing, listening, and speaking.',
            },
            {
              title: 'Spanish II',
              description:
                'Builds on the foundation from Spanish 1 and deepens understanding of reading, writing, listening and speaking.',
            },
            {
              title: 'Advanced Spanish II',
              tag: 'Advanced',
              description:
                'Builds on the foundation from Spanish 1 and deepens understanding of reading, writing, listening and speaking · at the Advanced level, the language used in class is more complex, the pace is faster and expectations are more demanding.',
            },
            {
              title: 'Advanced Spanish III',
              tag: 'Advanced',
              description:
                'An advanced course that builds understanding of the Spanish language by continuing to develop and apply it in reading, writing, listening and speaking · a strong emphasis on grammar and speaking.',
            },
            {
              title: 'Advanced Spanish III - Native Speaker',
              tag: 'Advanced',
              description:
                'An advanced course for students who already speak Spanish at home or in their communities.',
            },
            {
              title: 'Honors Spanish III',
              tag: 'Honors',
              description:
                'Prepares students for Honors Spanish IV or AP Spanish Language and Culture by building a deeper understanding of more complex reading, writing, listening and speaking.',
            },
            {
              title: 'Honors Spanish IV',
              tag: 'Honors',
              description:
                'On the linguistic level, the acquisition and honing of the four language skills are still constant goals within a culturally rich setting.',
            },
            {
              title: 'Advanced Placement Spanish V: Language and Culture',
              tag: 'AP',
              description:
                'The Advanced Placement Spanish Language and Culture course is equivalent to an introductory college-level course and builds students’ ability to communicate in Spanish through cultural content.',
            },
            {
              title: 'Advanced Placement Spanish VI: Literature and Culture',
              tag: 'AP',
              description:
                'The Advanced Placement Spanish Literature and Culture course is equivalent to a college-level literature course and is designed to advance students’ interpretive, analytical, and communicative skills in Spanish.',
            },
          ],
        },
        {
          name: 'Dual Enrollment',
          courses: [
            {
              title: 'Dual Enrollment: Public Speaking',
              tag: 'Dual Enrollment',
              description:
                'Teaches, with practice, how to prepare and deliver speeches in a public setting and in group discussion.',
            },
            {
              title: 'Dual Enrollment: Introduction to Sociology',
              tag: 'Dual Enrollment',
              description:
                'An introduction to the scientific study of human society, culture and social interactions.',
            },
            {
              title: 'Dual Enrollment: Art Appreciation',
              tag: 'Dual Enrollment',
              description:
                'An introduction to the origins and historical development of art.',
            },
          ],
        },
      ],
    },
  ],
}

/* ── Trinity Episcopal School ───────────────────────────────────────────────
   A K–8 school, so TWO divisions rather than three — and the one on this roster
   with no Upper School at all. There is no curriculum guide and no course
   catalog: the only PDF published site-wide is GuideToPhilanthropy.pdf, so the
   2026-27 School Profile substitutes, and it is a good substitute. Divisions are
   drawn from the /academics/lower-school and /academics/middle-school pages
   (their text sits in click-to-open tiles; the old `-curriculum.cfm` and
   `-enrichments.cfm` pages 404 since the fall-2026 redesign) plus that profile.

   TWO TRAPS, both easy to fall into from a distance.

   First: Trinity Episcopal School in RICHMOND, VA is a grades 8–12 high school
   with a full AP catalog. This is a different school. `Advanced Placement` and
   `AP ` return zero hits across this site, which is correct for K–8 — any AP
   list attributed to "Trinity Episcopal" belongs to the Richmond school.

   Second: Trinity lists Algebra 1 and Geometry as 8th-grade math courses and
   says NOTHING about high-school credit for either. The ONLY high-school-credit
   claim anywhere on the site is the world language — Level 1 of Latin or
   Spanish, completed by the end of 8th grade. Do not promote the math.

   The Lower School division carries `notPublished` because K–5 is published as
   named curricula and enrichment subjects rather than as individually-described
   courses — which is the correct grain for an elementary program, and Trinity
   names its actual curricula (Math in Focus 2020, Amplify Science, Descubre el
   Español), which is unusual on this roster and is the most evaluable thing
   here. Technology is published ONLY in the profile PDF and appears on zero
   /academics/ pages, so it is cited to the PDF. */
const TRINITY_EPISCOPAL: CourseOfferings = {
  guideYear: '2026-27',
  divisions: [
    {
      title: 'Lower School Courses',
      grades: 'K – Grade 5',
      teaser:
        // B (plan consistency3, TRI-S1): At a Glance says "16 Enrichment courses (Lower
        // and Middle School)"; the 2026-27 School Profile lists 6 Lower School and 13
        // Middle School enrichments. Neither says what its count includes; both shown.
        'Named curricula rather than named courses — Math in Focus 2020 (Singapore), Amplify Science, Storypaths — plus weekly enrichments, including a K–5 Spanish program. The school’s At a Glance page counts 16 enrichment courses across Lower and Middle School; its School Profile lists 6 in the Lower School and 13 in the Middle School.',
      source: 'tescharlotte.org — Lower School page (curriculum and enrichments); 2026-27 School Profile',
      sourceUrl: 'https://www.tescharlotte.org/academics/lower-school',
      notPublished:
        'Trinity publishes Lower School work as named curricula and weekly enrichment subjects, not as separate courses with their own descriptions. The rows below are those subjects and curricula, as the school states them. Trinity publishes no Lower School course catalog.',
      departments: [
        {
          name: 'Core Curriculum',
          courses: [
            {
              title: 'Mathematics — Math in Focus 2020',
              tag: 'K–Gr 5',
              description:
                'Kindergarten through Grade 5 math uses the Math in Focus 2020 curriculum, the U.S. edition of the Singapore Math approach.',
            },
            {
              title: 'Science — Amplify Science',
              tag: 'K–Gr 5',
              description:
                'The Lower School uses the Amplify Science units of study as its core curriculum for science.',
            },
            {
              title: 'Social Studies — Storypaths',
              tag: 'K–Gr 5',
              description:
                'Students learn civics, economics, geography and history through problem-based units. Many of these units, especially in the lower grades, are known as Storypaths, in which students take on roles as characters in a story.',
            },
            {
              title: 'Literacy',
              tag: 'K–Gr 5',
              description:
                'Covers phonemic and phonological awareness in Kindergarten through Grade 2, with word study continuing through Grade 5.',
            },
          ],
        },
        {
          name: 'Weekly Enrichments',
          courses: [
            {
              title: 'Spanish — Descubre el Español',
              tag: 'K–Gr 5',
              description:
                'All students take Spanish as an enrichment class, learning through the five Cs of the National World Language Standards and exploring the culture of 20 Spanish-speaking countries · heritage speakers (children from Spanish-speaking homes) in grades 4-5 also use the Anthologia program at school and at home.',
            },
            {
              title: 'IDEA (STEM) Lab',
              tag: 'K–Gr 5',
              description:
                'A weekly Lower School enrichment in STEM.',
            },
            {
              title: 'Healthful Living (PE & Wellness)',
              tag: 'K–Gr 5',
              description: 'The Lower School\'s weekly physical education and wellness enrichment.',
            },
            {
              title: 'Visual Arts',
              tag: 'K–Gr 5',
              description:
                'Follows Teaching Artistic Behaviors (TAB), a choice-based approach: students move between centers, or mini art studios, for painting, clay or printmaking.',
            },
            {
              title: 'Music',
              tag: 'K–Gr 5',
              description:
                // B (plan consistency3, TRI-S2): this tile says all students take general
                // music, and The Arts card says 5th graders choose chorus or band. Whether
                // 5th graders keep general music is asked on the Arts visit checklist.
                'All students take general music, which emphasizes creativity, music appreciation, musical literacy and performance preparation. Each Lower School grade puts on a play or musical performance.',
            },
            {
              title: 'Faith Studies',
              tag: 'K–Gr 5',
              description:
                'Bible lessons, the study of world religions and more, taught K–8 and running weekly in the Lower School.',
            },
          ],
        },
        {
          name: 'Whole-School Programs',
          courses: [
            {
              title: 'K–8 Technology Program',
              tag: 'K–8',
              description:
                'Digital Learning Catalysts lead the program, with 1:1 iPads for all students K-1 and 1:1 Chromebooks for all students in grades 2-8.',
            },
            {
              title: 'K–8 Service Learning',
              description:
                'Curriculum and community partnerships, a Community Garden and an Aquaponics Program.',
            },
            {
              title: 'RISE',
              tag: 'Gr 5',
              description:
                'In the last trimester of 5th Grade, students split into gender-based small groups to develop personal leadership skills for the transition to Middle School.',
            },
          ],
        },
      ],
    },
    {
      title: 'Middle School Courses',
      grades: 'Grades 6 – 8',
      teaser:
        'Five distinct 8th-grade math courses, a world language taken to a high-school Level 1 by the end of 8th grade, and year-long electives starting in 7th grade.',
      source: 'tescharlotte.org — Middle School page (curriculum and enrichments); 2026-27 School Profile; "Tank to Table", The Voice 2026',
      sourceUrl: 'https://www.tescharlotte.org/academics/middle-school',
      departments: [
        {
          name: 'Mathematics',
          courses: [
            {
              title: 'Math 6',
              tag: 'Gr 6',
              description:
                'The 6th-grade course. Middle School math uses a problem-based core curriculum rooted in content and practice standards.',
            },
            {
              title: 'Pre-Algebra',
              tag: 'Gr 7',
              description: 'The grade-level 7th-grade course.',
            },
            {
              title: 'Advanced Pre-Algebra',
              tag: 'Gr 7',
              description:
                'The accelerated 7th-grade course. The school places students in grade-level and accelerated courses based on specific performance criteria, which it does not publish.',
            },
            {
              title: 'Foundations in Algebra',
              tag: 'Gr 8',
              description: 'One of five distinct 8th-grade mathematics courses the school offers.',
            },
            {
              title: 'Math 1',
              tag: 'Gr 8',
              description: 'One of five distinct 8th-grade mathematics courses the school offers.',
            },
            {
              title: 'Algebra 1',
              tag: 'Gr 8',
              description:
                'One of five distinct 8th-grade mathematics courses. The school does not say how credit works for it.',
            },
            {
              title: 'Math 2',
              tag: 'Gr 8',
              description: 'One of five distinct 8th-grade mathematics courses the school offers.',
            },
            {
              title: 'Geometry',
              tag: 'Gr 8',
              description:
                'One of five distinct 8th-grade mathematics courses. The school does not say how credit works for it.',
            },
          ],
        },
        {
          name: 'World Language',
          courses: [
            {
              title: 'Spanish I',
              tag: 'High school course',
              description:
                'Students who take Spanish complete Spanish I, a high school level course, by graduation. The school says they will be ready for Spanish II if they choose to continue.',
            },
            {
              title: 'Latin I',
              tag: 'High school course',
              description:
                'Middle School students choose between Latin and Spanish, completing Level 1, a high school course, by the end of their 8th Grade year.',
            },
          ],
        },
        {
          name: 'Social Studies',
          courses: [
            {
              title: 'Geography, Civics, and Global Issues',
              tag: 'Gr 6',
              description:
                'The 6th-grade year, in which students use geographic tools to understand the world and its complex systems.',
            },
            {
              title: 'Modern World History',
              tag: 'Gr 7',
              description:
                'The 7th-grade year: a look at 20th Century world events by theme, taught through primary sources and current events.',
            },
            {
              title: 'Modern United States History',
              tag: 'Gr 8',
              description:
                'The 8th-grade year: a look at the 20th-century American events that most shaped the country, through primary and secondary sources.',
            },
          ],
        },
        {
          name: 'English & Science',
          courses: [
            {
              title: 'English / Language Arts',
              tag: 'Gr 6–8',
              description:
                'Reading and writing units across the three Middle School years. Students choose their own reading, and in writing they focus on narrative, informational and argumentative pieces. No per-grade course names are given.',
            },
            {
              title: 'Science',
              tag: 'Gr 6–8',
              description:
                'An integrated, hands-on science program across grades 6-8, with no per-grade course names published. The tilapia in the school\'s aquaponics system have provided hands-on lessons for 7th and 8th Grade science units.',
            },
          ],
        },
        {
          name: 'Enrichments',
          courses: [
            {
              title: 'Hebrew Scriptures',
              tag: 'Gr 6',
              description: 'One of the 13 weekly Middle School enrichments listed in the School Profile.',
            },
            {
              title: 'Christian Narratives',
              tag: 'Gr 7',
              description: 'One of the 13 weekly Middle School enrichments listed in the School Profile.',
            },
            {
              title: 'World Religions',
              tag: 'Gr 8',
              description: 'One of the 13 weekly Middle School enrichments listed in the School Profile.',
            },
            {
              title: 'Digital Learning / Computer Science',
              tag: 'Gr 6',
              description:
                'Sixth graders take a trimester each of Latin, Spanish and digital literacy. The coding trimester uses the Code.org curriculum and leads into the 7th-grade computer science class.',
            },
            {
              title: 'Computer Science',
              tag: 'Gr 7',
              description:
                'Core programming ideas and problem-solving. It meets every other day for one trimester.',
            },
            {
              title: 'Learning Lab',
              tag: 'Gr 6',
              description:
                'Study and organizing skills: planning work, managing time and materials, and keeping focus, then using those skills in core classes.',
            },
            {
              title: 'Speech & Debate',
              tag: 'Gr 7',
              description:
                'Public speaking, speech styles, and building and defending arguments. It meets every other day for one trimester.',
            },
            {
              title: 'Social Issues Seminar',
              tag: 'Gr 8',
              description:
                'Students pick a social issue, study it, plan how to advocate for it, and then carry out that plan during an advocacy trip to Washington, D.C., in May. It is tied to the 8th-grade service-learning project.',
            },
            {
              title: 'Healthful Living',
              tag: 'Gr 7',
              description:
                'Physical, social and emotional health: communication skills, conflict resolution and community wellness. It meets every other day for one trimester.',
            },
            {
              title: 'FOCUS Period',
              tag: 'Gr 6–8',
              description: 'One of the 13 weekly Middle School enrichments listed in the School Profile.',
            },
            {
              title: 'Choice Electives',
              tag: 'Gr 7–8',
              description:
                'Beginning in 7th Grade, students choose electives that run on alternating days for the entire academic year. Options include Advanced Band, Advanced Choir, Studio Art, Mock Trial and Speech & Debate, Sports Activism, and Intro to Digital Media Literacy.',
            },
            {
              title: 'Art',
              tag: 'Gr 6–8',
              description:
                'Follows Teaching for Artistic Behavior (TAB), a choice-based approach in which students move between mini art studios.',
            },
            {
              title: 'PE',
              tag: 'Gr 6–8',
              description:
                'Classes teach lifelong exercise and fitness habits while developing skills for athletics.',
            },
          ],
        },
        {
          name: 'Arts & Ensembles',
          courses: [
            {
              title: 'Music Ensembles — Choir or Band',
              tag: 'Gr 6',
              description:
                'Sixth-grade students choose one of two ensembles: Choir or Band. Ensembles may perform at chapels, commencement and various venues outside of school.',
            },
            {
              title: 'Advanced Band / Advanced Choir',
              tag: 'Gr 7–8',
              description:
                'Students in grades 7 and 8 who continue in an ensemble can choose Advanced Band or Advanced Choir. Both are also on the 7th–8th elective list.',
            },
          ],
        },
        {
          name: 'Community Life',
          courses: [
            {
              title: 'Koinonia',
              tag: 'Gr 6–8',
              description:
                'Middle School advisory groups, where students build deeper relationships with peers and teachers.',
            },
            {
              title: 'Chapel',
              tag: 'Gr 6–8',
              description:
                'Worship three times a week: Greet the Week on Mondays, a Middle School chapel on Wednesdays, and a community chapel every Friday morning for the entire school.',
            },
          ],
        },
      ],
    },
  ],
}

/* ── Charlotte Preparatory School ───────────────────────────────────────────
   PreK–8, three divisions. The school publishes NO course catalog, program of
   studies or curriculum guide, so — on the Trinity Episcopal precedent — each
   division lists the subjects, named programs, specials and electives the
   school itself names, under an honest notPublished line.
   Redesigned at review (user, 2026-10-19; Claude Design "Charlotte Prep Course
   Offerings"): this replaced a single prose card that also covered the school
   model, a daily schedule, testing and a curriculum-review timeline — none of
   them courses. Those stay in source-material/course-offerings/charlotte-prep/.
   Nothing here states a course name, placement rule or high-school credit the
   school does not publish. */
const PREP_MS = 'https://charlotteprep.org/academics/middle-school'
const PREP_LS = 'https://charlotteprep.org/academics/lower-school'
const PREP_ES = 'https://charlotteprep.org/academics/montessori-early-school'

const CHARLOTTE_PREP: CourseOfferings = {
  guideYear: '2026-27',
  divisions: [
    {
      title: 'Montessori Early School',
      grades: 'Ages 2 – 6',
      teaser:
        'Three Montessori stages, the three-year Primary cycle, and specials — 11 entries in 3 areas.',
      source:
        'charlotteprep.org — Montessori Early School; Montessori Three-Year Cycle guide (2025); Fall 2025 Admissions Packet',
      sourceUrl: PREP_ES,
      notPublished:
        'The Early School teaches by the Montessori method in mixed-age classrooms rather than in separate courses. The rows below are the stages, milestones and specials the school names.',
      departments: [
        {
          name: 'Montessori Stages',
          courses: [
            {
              title: 'Younger children',
              tag: 'Ages 2–3',
              description:
                'Younger children focus on gaining independence, large motor control, and early language and communication skills.',
            },
            {
              title: 'Primary students',
              tag: 'Ages 3–4',
              description:
                'Students build concentration, coordination, organization and independence. They do this through repeated, step-by-step practical life activities that prepare them for later academic work.',
            },
            {
              title: 'Older students',
              tag: 'Ages 5–6',
              description:
                'Older students begin to connect concrete and abstract ideas, using specialized teaching materials and meaningful learning experiences.',
            },
          ],
        },
        {
          name: 'The Three-Year Cycle',
          courses: [
            {
              title: 'First Year',
              tag: 'Age 3',
              description:
                'Beginning phonemic awareness, the concepts of grading and 1:1 correspondence, and recognizing the numerals 0-10.',
            },
            {
              title: 'Second Year',
              tag: 'Age 4',
              description:
                'Connecting phonetic sounds to their alphabet symbols, and connecting numerals and quantities for the numbers 0-20 and beyond.',
            },
            {
              title: 'Third Year',
              tag: 'Age 5',
              description:
                'Writing with the movable alphabet and pencil, beginning to blend sounds to decode (read) words, and extending math concepts such as the decimal system and operations.',
            },
          ],
        },
        {
          name: 'Specials',
          courses: [
            {
              title: 'Music',
              tag: 'All Early School',
              description: 'All Early School students take part in music classes.',
            },
            {
              title: 'Art',
              tag: 'Montessori K · weekly',
              description: 'A weekly art class for Montessori Kindergarten students.',
            },
            {
              title: 'Physical Education',
              tag: 'Montessori K · weekly',
              description: 'A weekly P.E. class for Montessori Kindergarten students.',
            },
            {
              title: 'Spanish',
              tag: 'Montessori K · weekly',
              description: 'A weekly Spanish class for Montessori Kindergarten students.',
            },
            {
              title: 'Technology',
              tag: 'Montessori K · weekly',
              description: 'A weekly technology class for Montessori Kindergarten students.',
            },
          ],
        },
      ],
    },
    {
      title: 'Lower School Courses',
      grades: 'Kindergarten – Grade 4',
      teaser:
        'A workshop model for reading, writing and math, four named programs, and a six-day specials rotation — 13 entries in 3 areas.',
      source: 'charlotteprep.org — Lower School; The Prep Fund',
      sourceUrl: PREP_LS,
      notPublished:
        'Charlotte Prep publishes subjects and named programs for the Lower School, not individually described courses. The rows below are those subjects and programs.',
      departments: [
        {
          name: 'Core Subjects',
          courses: [
            {
              title: 'Reading & Writing',
              tag: 'K–2',
              description:
                'Daily instruction in reading, writing, speaking and listening. It includes decoding, word attack strategies, fluency, literal and inferential comprehension, and essential skills in the writing process.',
            },
            {
              title: 'Reading & Writing',
              tag: 'Gr 3–4',
              description:
                'Students connect their learning across subjects, build skills in interpreting and analyzing what they read, and find their voices as writers.',
            },
            {
              title: 'Mathematics',
              tag: 'K–4',
              description:
                'Math that the school describes as grounded in a global philosophy, with a balanced approach to building and using computation, concepts and problem-solving.',
            },
          ],
        },
        {
          name: 'Named Programs',
          courses: [
            {
              title: 'Collaborative Classroom',
              tag: 'K–3',
              description: 'A reading curriculum based on the science of reading, launched with Prep Fund support.',
            },
            {
              title: 'SIPPS',
              tag: 'Reading intervention',
              description: 'A reading intervention program used by the learning-support specialists.',
            },
            {
              title: 'Daily Language Instruction',
              tag: 'Gr 3–4',
              description: 'A grammar program for 3rd and 4th grade.',
            },
            {
              title: 'IXL',
              tag: 'Gr 3–8',
              description: 'An online practice platform for math, used since 2023.',
            },
          ],
        },
        {
          name: 'Specials Rotation',
          courses: [
            { title: 'Music', tag: 'K–4', description: 'Part of the fine arts in the six-day rotation of specialized classes.' },
            { title: 'Drama', tag: 'K–4', description: 'Part of the fine arts in the six-day rotation of specialized classes.' },
            { title: 'Art', tag: 'K–4', description: 'Part of the fine arts in the six-day rotation of specialized classes.' },
            { title: 'Technology & STEM', tag: 'K–4', description: 'A special in the six-day rotation.' },
            { title: 'Spanish', tag: 'K–4', description: 'A special in the six-day rotation; Spanish is taught K–8.' },
            { title: 'Physical Education', tag: 'K–4', description: 'A special in the six-day rotation.' },
          ],
        },
      ],
    },
    {
      title: 'Middle School Courses',
      grades: 'Grades 5 – 8',
      teaser:
        'Core subjects with math a year ahead and Spanish as a core class, a leadership sequence, and arts electives — 13 entries in 3 areas.',
      source: 'charlotteprep.org — Middle School; Leadership; Fall 2025 Admissions Packet; "Testing at Charlotte Prep" (April 2026)',
      sourceUrl: PREP_MS,
      notPublished:
        'Charlotte Prep does not publish a course catalog or program of studies. These are the subjects, programs and electives the school names.',
      departments: [
        {
          name: 'Core Subjects',
          courses: [
            {
              title: 'Mathematics',
              tag: 'Gr 5–8',
              description: 'The school says its standard math curriculum is a full year ahead of learning at most other schools.',
            },
            {
              title: 'Algebra or Geometry',
              tag: 'Gr 8',
              description:
                'Some 8th graders take Algebra or Geometry; those students sit a CTP-5 Algebra sub-test.',
            },
            {
              title: 'Spanish',
              tag: 'Gr 5–8 · core',
              description:
                'A core class on the Somos curriculum that builds the confidence and skills students will need to succeed in high school Spanish; 8th graders sit the National Spanish Exam.',
            },
            {
              title: 'Reading & Writing',
              tag: 'Gr 5–8',
              description: 'Reading and writing are emphasized throughout the curriculum.',
            },
            {
              title: 'Technology & STEM',
              tag: 'Gr 5–8',
              description:
                'Students learn to use new technology creatively and responsibly, with tools like coding and robotics.',
            },
          ],
        },
        {
          name: 'Leadership',
          courses: [
            {
              title: 'Leadership Class',
              tag: 'Gr 5–8',
              description:
                'Students learn to present themselves, with interview skills such as shaking hands properly, dressing appropriately, making eye contact and asking thoughtful questions.',
            },
            {
              title: 'Persuasive Speech Project',
              tag: 'Gr 6',
              description: 'A sixth-grade public-speaking project.',
            },
            {
              title: 'Ignite Talks',
              tag: 'Gr 8',
              description: '"Prep 5x30" talks on a topic of the student’s choice — five slides, shown for 30 seconds each.',
            },
            {
              title: 'Capstone Project',
              tag: 'Gr 8',
              description: 'Policy proposals built around the 8th-grade trip to Washington, D.C.',
            },
          ],
        },
        {
          name: 'Arts & PE',
          courses: [
            {
              title: 'Chorus or Band',
              tag: 'Gr 5–6',
              description: 'A choice of ensemble from 5th grade, taken alongside both Drama and Art.',
            },
            {
              title: 'Drama and Art',
              tag: 'Gr 5–6',
              description: 'Fifth and sixth graders continue to take both Drama and Art.',
            },
            {
              title: 'Drama or Art',
              tag: 'Gr 7–8',
              description: 'From 7th grade, students may choose between Drama and Art.',
            },
            {
              title: 'Physical Education',
              tag: 'Gr 5–8',
              description: 'Middle School students have Physical Education twice a week.',
            },
          ],
        },
      ],
    },
  ],
}

/* ── SouthLake Christian Academy ────────────────────────────────────────────
   Upper School: the school's own two-page "2026-2027 Courses Offered" sheet
   (linked from the Upper School page). 91 entries in the sheet's own 12 subject
   rows, counted row by row, one entry per course level: "CP or H English I" is
   two entries, and a sequence the sheet prints on one line ("Chapel Band I-IV")
   is one. The sheet shows 13 AP courses. The Upper School page says 15 and names
   14, the same 14 the 2025-26 profile lists; the 14th is AP Calculus AB, which
   the 2026-27 sheet does not carry. Rows here follow the sheet.

   The sheet carries no descriptions. Where a course also appears in the school's
   2024-2025 Upper School Curriculum Guide (still linked from the Upper School
   page), the description condenses that guide's own prose. Ten courses appear
   only on the sheet, and their descriptions state only what the sheet shows.

   Middle School: the Middle School page lists subjects by grade with the
   curriculum each uses; the Visual Arts and Music pages name Art, Choir and Band.
   Lower School: the Lower School page describes the core subjects by grade band
   and lists five Specials. Neither division has a course guide. */
const SOUTHLAKE_CHRISTIAN: CourseOfferings = {
  guideYear: '2026-27',
  divisions: [
    {
      title: 'Lower School Courses',
      grades: 'JK – Grade 4',
      teaser:
        'Three core subjects described by grade band, plus five Specials that every class has each week: art, library, music, PE and STEM.',
      source: 'southlakechristian.org — Lower School (JK-4)',
      sourceUrl: 'https://www.southlakechristian.org/academics/lower-school',
      notPublished:
        'SouthLake Christian describes its Lower School curriculum by grade band and lists five Specials. It does not publish a course guide for JK–4.',
      departments: [
        {
          name: 'Core Curriculum',
          courses: [
            { title: 'Reading', tag: 'JK–Gr 4', description: 'Phonics and shared reading in JK, then a reading program built on the science of reading. Grades 3 and 4 focus more on comprehension and vocabulary.' },
            { title: 'Math', tag: 'JK–Gr 4', description: 'Hands-on work that builds number sense and problem-solving from JK upward.' },
            { title: 'Bible', tag: 'JK–Gr 4', description: 'Bible lessons at every grade: Old Testament stories in grades 1 and 3, the life of Christ in grade 2 and the early church in grade 4.' },
          ],
        },
        {
          name: 'Specials',
          courses: [
            { title: 'Arts', tag: 'JK–Gr 4', description: 'Drawing, painting, sculpture and more, with basic art techniques and a look at famous artists and styles.' },
            { title: 'Library', tag: 'JK–Gr 4', description: 'Story times, a wide choice of books, and lessons on how to find and use information.' },
            { title: 'Music', tag: 'JK–Gr 4', description: 'Basic music theory, rhythm and melody, a chance to try different instruments, and school concerts.' },
            { title: 'PE', tag: 'JK–Gr 4', description: 'Regular physical activity that teaches basic movement skills, teamwork and sportsmanship.' },
            { title: 'STEM', tag: 'JK–Gr 4', description: 'A weekly lab visit for the Engineering Design Process, coding and robotics, and LEGO Education kits.' },
          ],
        },
      ],
    },
    {
      title: 'Middle School Courses',
      grades: 'Grades 5 – 8',
      teaser:
        '16 core subjects listed by grade, each with the curriculum it uses, plus art, choir and band. Algebra 1 in grade 8 can earn high school credit.',
      source: 'southlakechristian.org — Middle School (5-8)',
      sourceUrl: 'https://www.southlakechristian.org/academics/middle-school',
      notPublished:
        'SouthLake Christian lists Middle School subjects by grade, with the curriculum each one uses. It does not publish a course guide for grades 5–8. Art, Choir and Band are named on the school’s Visual Arts and Music pages.',
      departments: [
        {
          name: 'Core Curriculum',
          courses: [
            { title: 'Bible', tag: 'Gr 5–8', description: 'Old and New Testament study using the Deep Roots curriculum, with discussion, projects and verse memory.' },
            { title: 'Grammar', tag: 'Gr 5–8', description: 'Parts of speech, sentence structure, punctuation and usage, taught with IEW Fix-It Grammar.' },
            { title: 'Writing', tag: 'Gr 5–8', description: 'Narrative, expository, persuasive and descriptive writing with the Institute for Excellence in Writing program.' },
            { title: 'Vocabulary', tag: 'Gr 5–6', description: 'Latin and Greek roots, prefixes and suffixes, and how they shape English words.' },
            { title: 'Reading (Into Reading)', tag: 'Gr 5', description: 'Fiction, non-fiction, poetry and drama, with novels added to the Into Reading program.' },
            { title: 'Reading (Mirrors & Windows)', tag: 'Gr 6–8', description: 'Literature chosen to reflect students’ own lives and to show them other points of view, with several novels each year.' },
            { title: 'Math', tag: 'Gr 5–8', description: 'The Big Ideas Math program, from arithmetic to early algebra and geometry.' },
            { title: 'Pre-Algebra', tag: 'Gr 7', description: 'Integers, fractions, decimals, ratios, percentages and basic equations, as the bridge to Algebra 1.' },
            { title: 'Algebra 1', tag: 'Gr 8', description: 'Linear equations, inequalities, functions, polynomials and quadratic equations. High school credit may be earned.' },
            { title: 'Science (Mystery Science)', tag: 'Gr 5', description: 'Hands-on life, physical, earth and environmental science, with experiments, projects and field trips.' },
            { title: 'Science (Elevate)', tag: 'Gr 6–8', description: 'Science taught through experiments and questions, using the Elevate curriculum.' },
            { title: 'Social Studies', tag: 'Gr 5–8', description: 'History, government, economics and citizenship, using Discovery Education and lessons written by the school’s lead teacher.' },
            { title: 'Geography', tag: 'Gr 6', description: 'Map skills, continents and oceans, climate, natural resources and human geography.' },
            { title: 'Spanish Language', tag: 'Gr 7–8', description: 'Basic Spanish vocabulary, grammar and conversation, with an introduction to Hispanic cultures.' },
            { title: 'Technology', tag: 'Gr 7–8', description: 'Digital skills and safe, responsible behavior online.' },
            { title: 'Study Hall', tag: 'Gr 7–8', description: 'A quiet period for homework and test study, with a teacher on hand to help.' },
          ],
        },
        {
          name: 'Fine Arts',
          courses: [
            { title: 'Art', tag: 'Gr 5–8', description: 'Drawing, painting, sculpture and digital art, with art history and chances to show work in school exhibitions and contests.' },
            { title: 'Choir', tag: 'Gr 5–8', description: 'Vocal technique, music theory and choral music from many styles, performed at school concerts and community events.' },
            { title: 'Band', tag: 'Gr 5–8', description: 'Listed with Choir as a Middle School music course. Students play in band concerts.' },
          ],
        },
      ],
    },
    {
      title: 'Upper School Courses',
      grades: 'Grades 9 – 12',
      teaser:
        '91 courses in 12 subject areas on the school’s 2026-27 list, taught at College Prep, Honors and AP levels. They include 13 AP courses. A Bible course is required every year, and so is a half-credit writing or data course. Most descriptions come from the school’s 2024-25 curriculum guide, its newest.',
      source: 'SouthLake Christian Academy — 2026-2027 Courses Offered',
      sourceUrl: 'https://www.southlakechristian.org/fs/resource-manager/view/9b9c134a-1e9c-434c-8424-a576dd2628e6',
      departments: [
        {
          name: 'Bible',
          courses: [
            { title: 'New Testament Survey', tag: 'Gr 9–10', description: 'Uses the book of Acts as the bridge from the Gospels to the letters, then gives a short overview of the rest of the New Testament.' },
            { title: 'Old Testament Survey', tag: 'Gr 9–10', description: 'The story, history and main themes of the Old Testament, and how they point to the coming of Jesus Christ.' },
            { title: 'Systematic Theology', tag: 'Gr 11–12', description: 'An introduction to the main Bible doctrines, drawing on Scripture, the creeds and the Heidelberg Catechism.' },
            { title: 'Apologetics', tag: 'Gr 11–12', description: 'How to give reasons for the Christian faith and answer common objections to it.' },
            { title: 'Theology of Religions', tag: 'Gr 11–12', description: 'A half-credit Bible course on the 2026-27 list for grades 11 and 12.' },
          ],
        },
        {
          name: 'English',
          courses: [
            { title: 'CP English I', tag: 'CP', description: 'Classic world literature, read in the light of a Christian worldview.' },
            { title: 'H English I', tag: 'Honors', description: 'The honors world literature course, with more analysis of each author’s purpose and what the work means today.' },
            { title: 'CP English II', tag: 'CP', description: 'A novels-based course in world literature from 1500 to the present, with writing for different audiences.' },
            { title: 'H English II', tag: 'Honors', description: 'The honors version, with close reading and process writing in several styles.' },
            { title: 'CP English III', tag: 'CP', description: 'American literature read in time order alongside American history, with vocabulary drawn from the texts.' },
            { title: 'H English III', tag: 'Honors', description: 'American literature from the Colonial era to today, with analytical writing that prepares students for AP Literature.' },
            { title: 'CP English IV', tag: 'CP', description: 'British literature, with close reading of how writers use language, structure and theme.' },
            { title: 'H English IV', tag: 'Honors', description: 'The honors British literature course, built on careful reading and critical analysis.' },
            { title: 'AP Language and Comp', tag: 'AP', description: 'A college-level course in rhetoric and writing for grade 11, built on analytical and argument essays that use evidence.' },
            { title: 'AP Literature and Comp', tag: 'AP', description: 'College-level reading and analysis for grade 12, covering American and British works from the 16th to the 21st century.' },
          ],
        },
        {
          name: 'Writing / Math Foundations',
          courses: [
            { title: 'Composition I', tag: 'Gr 9', description: 'A required ninth-grade course in grammar and the basics of clear writing.' },
            { title: 'Intro to Data Analysis', tag: 'Gr 10', description: 'An introduction to regression, probability and statistics.' },
            { title: 'Expository Writing', tag: 'Gr 11', description: 'A required eleventh-grade writing course. AP Language students cover it in that course’s lab.' },
            { title: 'Adv Comp and Public Speaking', tag: 'Gr 12', description: 'A required senior course in advanced writing and speaking, with a research project that uses academic databases.' },
          ],
        },
        {
          name: 'History',
          courses: [
            { title: 'CP World History I', tag: 'CP', description: 'World history taught in the context of a Biblical worldview.' },
            { title: 'H World History I', tag: 'Honors', description: 'The honors course, using primary and secondary sources to build historical thinking skills.' },
            { title: 'CP World History II', tag: 'CP', description: 'World history from the Enlightenment and the French Revolution to the 21st century.' },
            { title: 'H World History II', tag: 'Honors', description: 'The honors course, with primary and secondary sources and a full overview of world history.' },
            { title: 'CP US History', tag: 'CP', description: 'American history from European discovery through the Civil Rights Movement and the 1970s and 1980s.' },
            { title: 'H US History', tag: 'Honors', description: 'American history from the age of exploration through the 2020 election, read against the Constitution.' },
            { title: 'AP US History', tag: 'AP', description: 'A college-level course on the United States from the first European arrivals to the present.' },
            { title: 'CP Government/Economics', tag: 'CP', description: 'United States government in the first half of the course and economics in the second.' },
            { title: 'H Government/Economics', tag: 'Honors', description: 'The honors version of the government and economics course.' },
            { title: 'AP Microeconomics', tag: 'AP', description: 'College-level economics on how consumers and producers make decisions and how product markets work.' },
            { title: 'AP US Government/Politics', tag: 'AP', description: 'A college-level, non-partisan introduction to the ideas, institutions and policies of the U.S. political system.' },
          ],
        },
        {
          name: 'Math',
          courses: [
            { title: 'CP Algebra I', tag: 'CP', description: 'A first-year algebra course in writing, solving and graphing linear and quadratic equations.' },
            { title: 'H Algebra I', tag: 'Honors', description: 'The Honors level of first-year algebra, on the 2026-27 list for grade 9.' },
            { title: 'CP Geometry', tag: 'CP', description: 'Euclidean geometry: angles, parallel lines, triangles, polygons, circles and the Pythagorean Theorem.' },
            { title: 'H Geometry', tag: 'Honors', description: 'The honors geometry course, open to ninth graders who meet the Algebra I grade requirement.' },
            { title: 'CP Algebra II', tag: 'CP', description: 'Builds on Algebra I with quadratic, polynomial, rational, exponential and logarithmic functions.' },
            { title: 'H Algebra II', tag: 'Honors', description: 'The honors version of Algebra II, covering the same families of functions.' },
            { title: 'CP Algebra III with Trig', tag: 'CP', description: 'Goes deeper into Algebra II topics and introduces some precalculus ideas.' },
            { title: 'H Algebra III with Trig', tag: 'Honors', description: 'The honors version of Algebra III with Trigonometry.' },
            { title: 'CP Precalculus', tag: 'CP', description: 'A College Prep precalculus course on the 2026-27 list for grade 12.' },
            { title: 'H Precalculus', tag: 'Honors', description: 'An Honors precalculus course on the 2026-27 list for grade 11.' },
            { title: 'AP Precalculus', tag: 'AP', description: 'Prepares students for calculus, with problems worked in graphs, numbers, equations and words.' },
            { title: 'AP Statistics', tag: 'AP', description: 'A college-level introduction to collecting, analyzing and drawing conclusions from data.' },
            { title: 'AP Calculus BC', tag: 'AP', description: 'College-level calculus for grade 12, built around change, limits and the analysis of functions.' },
            { title: 'H Calculus', tag: 'Honors', description: 'An Honors calculus course on the 2026-27 list for grade 12.' },
          ],
        },
        {
          name: 'Science',
          courses: [
            { title: 'CP Biology', tag: 'CP', description: 'The study of living things, from cells and genetics to body systems and ecosystems.' },
            { title: 'H Biology', tag: 'Honors', description: 'The honors biology course, which adds photosynthesis and cellular respiration.' },
            { title: 'CP Physical Science', tag: 'CP', description: 'An introduction to physics and chemistry that pairs theory with lab work.' },
            { title: 'H Physical Science', tag: 'Honors', description: 'The honors version of the introduction to physics and chemistry.' },
            { title: 'CP Chemistry', tag: 'CP', description: 'The makeup, structure and properties of matter, with lab experiments.' },
            { title: 'H Chemistry', tag: 'Honors', description: 'The honors chemistry course. Tenth graders may take it while enrolled in Algebra II.' },
            { title: 'CP Anatomy', tag: 'CP', description: 'The human body, from terms and tissues through eight body systems.' },
            { title: 'H Anatomy and Physiology', tag: 'Honors', description: 'Human anatomy plus the physical and chemical processes that make the body work.' },
            { title: 'CP Microbiology', tag: 'CP', description: 'The study of microorganisms and how they interact with their surroundings.' },
            { title: 'H Microbiology', tag: 'Honors', description: 'The honors version of the microbiology course.' },
            { title: 'AP Biology', tag: 'AP', description: 'Designed to match an introductory college biology course, with more depth than high school biology.' },
            { title: 'AP Chemistry', tag: 'AP', description: 'Designed to match the general chemistry course usually taken in the first year of college.' },
            { title: 'AP Physics', tag: 'AP', description: 'An algebra-based, college-level physics course built on hands-on investigations.' },
          ],
        },
        {
          name: 'World Language',
          courses: [
            { title: 'CP Spanish I', tag: 'CP', description: 'An introduction to Spanish: everyday vocabulary, basic grammar and culture.' },
            { title: 'H Spanish I', tag: 'Honors', description: 'A faster introduction for students who plan to take advanced Spanish.' },
            { title: 'CP Spanish II', tag: 'CP', description: 'Builds on Spanish I with new vocabulary and grammar such as the preterite tense.' },
            { title: 'H Spanish II', tag: 'Honors', description: 'The honors second-year course for students who have shown strong skill in Spanish.' },
            { title: 'CP Spanish III', tag: 'CP', description: 'Adds grammar such as preterite versus imperfect, with a look at Spanish-speaking countries.' },
            { title: 'H Spanish III', tag: 'Honors', description: 'An advanced course that prepares students for Honors Spanish IV.' },
            { title: 'H Spanish IV', tag: 'Honors', description: 'Advanced vocabulary and grammar, with an emphasis on culture.' },
          ],
        },
        {
          name: 'Health / PE',
          courses: [
            { title: 'Online Health', tag: 'Gr 9–10', description: 'A half-credit online course, usually taken in the summer before or during the sophomore year.' },
            { title: 'PE-Athletics', tag: 'Gr 9–12', description: 'Physical Education credit earned by playing on a SouthLake Christian sports team.' },
            { title: 'Weight Training I-III', tag: 'Gr 9–12', description: 'Sport-specific workouts in the weight room, with teaching on proper form.' },
          ],
        },
        {
          name: 'Electives',
          courses: [
            { title: 'Sports Medicine', tag: 'Gr 9–12', description: 'A half-credit elective open to all four grades. The school profile lists it as Sports Medicine with CPR.' },
            { title: 'Contemporary Issues', tag: 'Gr 9–12', description: 'Current events in politics, society and culture, and how to judge news sources and spot bias.' },
            { title: 'Cybersecurity', tag: 'Gr 9–12', description: 'How the Internet works, basic cryptography, common cyberattack methods and digital citizenship.' },
            { title: 'Forensics', tag: 'Gr 9–12', description: 'Scientific investigation through fingerprints, fibers, ballistics and trace evidence.' },
            { title: 'Intro to Engineering', tag: 'Gr 9–12', description: 'A first look at the major engineering fields, from energy and power to materials and structures.' },
            { title: 'Money Management', tag: 'Gr 9–12', description: 'Taxes and pay stubs, saving, credit, budgeting and the basics of investing.' },
            { title: 'Academic Test Prep', tag: 'Gr 9–12', description: 'A half-credit elective on the 2026-27 list, open to all four grades.' },
            { title: 'Intro to AI', tag: 'Gr 9–12', description: 'A half-credit elective on the 2026-27 list, open to all four grades.' },
            { title: 'AP Psychology', tag: 'AP', description: 'A college-level introduction to the scientific study of behavior and mental processes, for grades 11 and 12.' },
            { title: 'AP Human Geography', tag: 'AP', description: 'A full-credit AP course on the 2026-27 list for grades 11 and 12.' },
            { title: 'Intro to Robotics', tag: 'Gr 11', description: 'A project-based course in mechanical design, electronics and programming for robots.' },
            { title: 'Intro to Statistics', tag: 'Gr 11–12', description: 'Tools for analyzing real-world data, including surveys, simulations and predictions from samples.' },
          ],
        },
        {
          name: 'Performing Arts',
          courses: [
            { title: 'Chapel Band I-IV', tag: 'Gr 9–12', description: 'Students learn to lead worship music: singing, playing, running live sound and leading chapel services.' },
            { title: 'Concert Choir I-IV', tag: 'Gr 9–12', description: 'Sight-reading, music theory, healthy singing and choral performance, with concerts and competitions.' },
            { title: 'Symphonic Band I-IV', tag: 'Gr 9–12', description: 'Combines concert band and orchestra instruments. Students read music and play in concerts and competitions.' },
            { title: 'Theater', tag: 'Gr 9–12', description: 'A half-credit performing arts course open to all four grades.' },
          ],
        },
        {
          name: 'Visual Arts',
          courses: [
            { title: 'Art Foundations', tag: 'Gr 9–12', description: 'The principles and elements of art in mixed media, with a first portfolio and school art exhibits.' },
            { title: 'Basic Acrylic Painting', tag: 'Gr 9–12', description: 'Basic painting skills in acrylic, with color theory, composition and still-life work.' },
            { title: 'Basic Drawing', tag: 'Gr 9–12', description: 'Drawing and shading from observation, with color theory and composition.' },
            { title: 'GD - Illustrator', tag: 'Gr 9–12', description: 'Digital design in Adobe Illustrator: illustrations, logos and other custom artwork.' },
            { title: 'GD - Photoshop', tag: 'Gr 9–12', description: 'Graphic design and photo editing in Adobe Photoshop, taught from the beginning.' },
            { title: 'Photography I-IV', tag: 'Gr 9–12', description: 'Camera operation, composition and lighting, with work shown in school art exhibits.' },
            { title: 'Yearbook I-IV', tag: 'Gr 9–12', description: 'Students design pages, write copy, take photographs and produce the school yearbook.' },
          ],
        },
        {
          name: 'Arts Appreciation',
          courses: [
            { title: 'Philosophy of Film', tag: 'Gr 9–12', description: 'Students watch and discuss films to explore philosophy from a Christian point of view.' },
          ],
        },
      ],
    },
  ],
}

const OFFERINGS: Record<string, CourseOfferings> = {
  'providence-day': PROVIDENCE_DAY,
  'carmel-christian': CARMEL_CHRISTIAN,
  'charlotte-latin': CHARLOTTE_LATIN,
  'charlotte-country-day': CHARLOTTE_COUNTRY_DAY,
  cannon: CANNON,
  'charlotte-christian': CHARLOTTE_CHRISTIAN,
  'charlotte-catholic': CHARLOTTE_CATHOLIC,
  'covenant-day': COVENANT_DAY,
  'davidson-day': DAVIDSON_DAY,
  'hickory-grove-christian': HICKORY_GROVE_CHRISTIAN,
  'gaston-day': GASTON_DAY,
  'trinity-episcopal': TRINITY_EPISCOPAL,
  'charlotte-prep': CHARLOTTE_PREP,
  'southlake-christian': SOUTHLAKE_CHRISTIAN,
}

/* ---------------------------------------------------------- translations -- */

/**
 * Locale overlays for this topic's prose, loaded on demand.
 *
 * MUST stand alone — `import.meta.glob` is a compile-time transform, and a
 * runtime guard around it survives into the output where `import.meta.glob` is
 * undefined, silently resolving every overlay to nothing. See clubsProgram.ts.
 */
/*
 * DEFERRED behind a function, unlike the other topics. `import.meta.glob` is a
 * Vite-only form that plain Node cannot even PARSE at module scope, and the
 * build-time checkers import this module directly (it is one file behind an
 * accessor rather than per-school files). At module scope it made
 * check_translations.mjs report `0/0 field sites` for a fully-translated topic.
 *
 * Inside a function the statement is still transformed at build time — the glob
 * is NOT evaluated at runtime — so overlay loading is unchanged, while Node can
 * import the module as long as it never calls this.
 */
function overlayFiles() {
  return import.meta.glob<OverlayFile>('./overlays/course-offerings.*.json', {
    import: 'default',
  })
}

/** Warms the overlay for a locale; resolves once the index is ready. */
export async function loadCourseOfferingsOverlay(lang: string): Promise<void> {
  if (hasOverlay('course-offerings', lang)) return
  const load = overlayFiles()?.[`./overlays/course-offerings.${lang}.json`]
  if (!load) {
    setOverlayIndex('course-offerings', lang, undefined)
    return
  }
  try {
    setOverlayIndex('course-offerings', lang, indexOverlay(await load()))
  } catch {
    // A missing or malformed overlay must not break the page: English stands in.
    setOverlayIndex('course-offerings', lang, undefined)
  }
}

/**
 * The structured course offerings for a school, or undefined to fall back to prose.
 *
 * With no overlay for `lang` this returns the English object BY REFERENCE (see
 * the identity requirement in src/lib/localizeData.ts).
 */
export function courseOfferings(
  schoolSlug: string,
  lang = 'en',
): CourseOfferings | undefined {
  const en = OFFERINGS[schoolSlug]
  if (!en || lang === 'en') return en
  return localized(en, overlayIndex('course-offerings', lang), schoolSlug)
}
