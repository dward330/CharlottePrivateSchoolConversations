// The Start Here wizard's "range of courses" question: which different subjects each
// school teaches in each division (plan `wizardtuning`, 2026-12-30).
//
// EVERY SUBJECT IS A TYPED CLAIM, as in src/data/artsMatrix.ts. A count worked out by a
// script would misread rows such as "Fine Arts electives". Evidence is `{ course }`, an
// exact row title in that division of src/data/courseOfferings.ts, plus `quote`, an exact
// piece of that row's description, when the title alone does not name the subject.
// `npm run check:wizard` fails when either is gone, so a catalog edit that removes the
// evidence stops the build until this table is revisited.
//
// THE RULES
//   A subject counts once, however many rows, levels or grades it has. Honors, AP and IB
//   are levels, never subjects.
//   A unit inside a course is not a subject: genetics inside Biology, the band instruments
//   in Covenant Day's Lower School Music or the jazz and tap in Hickory Grove's Musical
//   Theatre do not count, nor do the ceramics in a general studio course or the health in a
//   PE course whose title does not name it.
//   One row may show several subjects (an electives row, a "Design Lab"). In Lower and
//   Middle School a STEM or STEAM lab or class counts as engineering.
//   A course the school marks as not offered this year is not evidence (Davidson Day's
//   "Creative Writing Honors", "Forensics & Zoology Honors" and "Modern Music", in its
//   2026–27 profile).
//   Projects, talks, library, study hall, study skills, research seminars, advisory, counseling, chapel and
//   service are not subjects.
//   `null` means there is nothing to count: the school does not teach that division, or it
//   publishes no list of subjects for it.

export type SubjectEvidence = { course: string; quote?: string }

/** Lower and Middle School subjects. */
export const LOWER_MIDDLE_SUBJECTS = [
  'english', 'math', 'science', 'socialStudies', 'religion',
  'spanish', 'french', 'latin', 'mandarin', 'german', 'signLanguage',
  'visualArt', 'music', 'bandOrchestra', 'theater', 'dance',
  'pe', 'health', 'computing', 'engineering', 'media',
  'leadership', 'publicSpeaking', 'business', 'psychology',
] as const
export type LowerMiddleSubject = (typeof LOWER_MIDDLE_SUBJECTS)[number]

/** Upper School subjects, finer because the catalogs are. */
export const UPPER_SUBJECTS = [
  'algebraGeometry', 'calculus', 'statistics', 'discreteMath',
  'literature', 'creativeWriting', 'publicSpeaking',
  'biology', 'chemistry', 'physics', 'environment', 'anatomy', 'astronomy', 'marineScience',
  'forensics', 'genetics', 'microbiology', 'sportsMedicine', 'medicine',
  'worldHistory', 'usHistory', 'europeanHistory', 'africanAmericanStudies', 'latinAmericanStudies',
  'government', 'economics', 'psychology', 'sociology', 'geography', 'philosophy', 'religion',
  'spanish', 'french', 'latin', 'mandarin', 'german', 'greek', 'signLanguage',
  /** Drawing, painting and general studio art. */
  'studioArt', 'art3d', 'photography', 'graphicDesign', 'artHistory',
  'choir', 'bandOrchestra', 'musicTheory', 'musicHistory', 'guitarPiano', 'theater', 'dance',
  'film', 'journalism',
  'computing', 'engineering', 'robotics', 'architecture',
  'business', 'personalFinance', 'leadership', 'pe', 'health',
] as const
export type UpperSubject = (typeof UPPER_SUBJECTS)[number]

/** The area each Lower and Middle School subject belongs to. Middle School's "subject
 *  areas" are counted from this, because the schools do not publish departments there. */
export const SUBJECT_AREAS: Record<LowerMiddleSubject, string> = {
  english: 'english', publicSpeaking: 'english',
  math: 'math',
  science: 'science',
  socialStudies: 'social', psychology: 'social',
  religion: 'religion',
  spanish: 'languages', french: 'languages', latin: 'languages', mandarin: 'languages', german: 'languages', signLanguage: 'languages',
  visualArt: 'visualArt',
  music: 'performing', bandOrchestra: 'performing', theater: 'performing', dance: 'performing',
  pe: 'fitness', health: 'fitness',
  computing: 'technology', engineering: 'technology',
  media: 'media',
  leadership: 'business', business: 'business',
}

/** Middle School rows that are not subjects, by exact title. They are left out of the
 *  Middle School course count too. */
export const NOT_COURSES: Record<string, readonly string[]> = {
  'carmel-christian': ['Study Hall', 'Cougar Community Time'],
  'charlotte-country-day': ['Counseling', 'Library Program', 'The Advisory Program'],
  'charlotte-prep': ['Persuasive Speech Project', 'Ignite Talks', 'Capstone Project'],
  'davidson-day': ['Study Skills', 'Upper School course access'],
  // Digital citizenship, taught alongside advisory.
  'gaston-day': ['LEAD'],
  'southlake-christian': ['Study Hall'],
  'trinity-episcopal': ['Learning Lab', 'FOCUS Period', 'Koinonia', 'Chapel', 'Social Issues Seminar'],
}

export type SchoolSubjects = {
  lower: Partial<Record<LowerMiddleSubject, SubjectEvidence>> | null
  middle: Partial<Record<LowerMiddleSubject, SubjectEvidence>> | null
  upper: Partial<Record<UpperSubject, SubjectEvidence>> | null
}

const c = (course: string, quote?: string): SubjectEvidence => (quote ? { course, quote } : { course })

export const COURSE_SUBJECTS: Record<string, SchoolSubjects> = {
  cannon: {
    lower: {
      english: c('Language Arts'), math: c('Mathematics'), science: c('Science'), socialStudies: c('Social Studies'),
      spanish: c('Spanish'), visualArt: c('Art'), music: c('Music'), pe: c('Physical Education'),
      computing: c('Technology', 'Robotics and coding'), engineering: c('Makers', 'engineering design thinking'),
    },
    middle: {
      english: c('English'), science: c('Science'), socialStudies: c('Social Studies'), pe: c('Physical Education'),
      health: c('Health Education'), math: c('Mathematics'),
      spanish: c('Spanish I / French I / Mandarin I'), french: c('Spanish I / French I / Mandarin I'), mandarin: c('Spanish I / French I / Mandarin I'),
      visualArt: c('Arts Rotation', 'Visual Art'), music: c('Arts Rotation', 'General Music'), theater: c('Arts Rotation', 'Theater'),
      bandOrchestra: c('Major Art: Strings, Band, or Chorus'),
      computing: c('Academic Technology', 'computer programming'), engineering: c('Academic Technology', 'CAD design'),
    },
    upper: {
      algebraGeometry: c('Honors Algebra I'), calculus: c('Honors Calculus'), statistics: c('Honors Statistics'),
      discreteMath: c('Honors Discrete Mathematics and Personal Finance'),
      literature: c('Advanced Topics: English Literature and Composition'),
      creativeWriting: c('Honors Creative Writing: Fiction, Poetry and Screenwriting'),
      biology: c('Honors Biology'), chemistry: c('Honors Chemistry'), physics: c('Advanced Placement Physics 1'),
      environment: c('Advanced Topics: Environmental Science'), anatomy: c('Honors Anatomy and Physiology'), marineScience: c('Honors Marine Science'),
      worldHistory: c('Honors World History'), usHistory: c('Honors United States History'), europeanHistory: c('Advanced Topics: European History'),
      government: c('Advanced Topics: United States Government and Politics'),
      economics: c('Advanced Topics: Microeconomics: Politics and Policy'), psychology: c('Honors Psychology'),
      spanish: c('Honors Spanish I: Novice'), french: c('Honors French I: Novice'), mandarin: c('Honors Chinese I: Novice'),
      studioArt: c('Honors Studio-2D'), art3d: c('Honors Studio-3D'), artHistory: c('Advanced Topics: Art History'),
      choir: c('Honors Concert Chorus'), bandOrchestra: c('Honors Upper School Band'), musicTheory: c('Honors Music Technology I'),
      theater: c('Honors Theater I'), film: c('Honors History of Film'), journalism: c('Honors Yearbook'),
      computing: c('Advanced Placement Computer Science A'), engineering: c('Honors Creative Design and Engineering I'),
      business: c('Honors Business of Esports'), personalFinance: c('Honors Discrete Mathematics and Personal Finance'),
      leadership: c('Senior Colloquium: Leadership'), pe: c('Wellness and Long-term Athletic Development'),
    },
  },
  'carmel-christian': {
    lower: {
      religion: c('Bible'), math: c('Math'), english: c('Language Arts'), science: c('Science'), socialStudies: c('Social Studies'),
      visualArt: c('Art'), spanish: c('Spanish'), computing: c('Media / Technology', 'keyboarding and coding'), music: c('Music'),
      pe: c('Physical Education'), engineering: c('STEM', 'engineering builds'),
    },
    middle: {
      religion: c('Sixth Grade Bible'), english: c('6th Grade ELA'), math: c('6th Grade Math'), spanish: c('Foundational Spanish'),
      science: c('Earth Science'), socialStudies: c('World Studies I: Development of Civilizations'), pe: c('Physical Education'),
      visualArt: c('Art Foundations'), bandOrchestra: c('Middle School Band'), music: c('Carmel Christian Choir'), theater: c('Beginning Theatre'),
      media: c('News and Media Production'), computing: c('Coding'), engineering: c('Learning CAD through Tinkercad'),
      leadership: c('Christian Leadership'),
    },
    upper: {
      algebraGeometry: c('AP Precalculus'), calculus: c('AP Calculus AB'), statistics: c('AP Statistics'),
      literature: c('American Literature'), publicSpeaking: c('Public Speaking and Debate'),
      biology: c('Biology'), chemistry: c('Chemistry'), physics: c('Honors Physics'), environment: c('AP Environmental Science'),
      anatomy: c('Human Anatomy & Physiology'), forensics: c('Forensics'),
      worldHistory: c('World History'), usHistory: c('US History'), government: c('AP US Government & Politics'),
      economics: c('US Government & Economics'), psychology: c('AP Psychology'), geography: c('AP Human Geography'),
      religion: c('Biblical Foundations'), spanish: c('Spanish I'),
      studioArt: c('Art I'), photography: c('Digital Photography I'), artHistory: c('Arts Appreciation: Wired for Wonder'),
      bandOrchestra: c('Symphonic Band'), theater: c('Theatrical Studies'), journalism: c('Yearbook'),
      computing: c('Computer Science & AI'), engineering: c('Intro to Engineering'),
      business: c('Entrepreneurship and Marketing'), personalFinance: c('Personal Finance'),
      pe: c('Health and Physical Education'), health: c('Health and Physical Education'),
    },
  },
  'charlotte-catholic': {
    // Grades 9 to 12 only.
    lower: null,
    middle: null,
    upper: {
      algebraGeometry: c('Algebra I'), calculus: c('Honors Calculus'), statistics: c('Advanced Placement Statistics'),
      literature: c('Honors Social Issues in Literature'), publicSpeaking: c('Dual Enrollment: Public Speaking'),
      biology: c('Biology'), chemistry: c('Honors Chemistry'), physics: c('Physics'), environment: c('Environmental Science'),
      anatomy: c('Honors Anatomy and Physiology'), marineScience: c('Oceanography'), forensics: c('Forensic Science'),
      genetics: c('Biotechnology'), sportsMedicine: c('Sports Medicine'),
      worldHistory: c('World History'), usHistory: c('U.S. History'), europeanHistory: c('Advanced Placement European History'),
      africanAmericanStudies: c('Honors African American Studies'),
      latinAmericanStudies: c('Honors Latin American Influence in the United States'),
      government: c('Advanced Placement United States Government'), economics: c('Economics'), psychology: c('Psychology'),
      sociology: c('Dual Enrollment: Introduction to Sociology'), philosophy: c('Introduction to Philosophy: Human Person'),
      religion: c('History of the Church'),
      spanish: c('Spanish I'), french: c('French I'), latin: c('Latin I'), german: c('German I'),
      studioArt: c('Art I'), art3d: c('Ceramics I'), photography: c('Introduction to Photography'),
      graphicDesign: c('Digital Art and Graphic Design'), artHistory: c('Dual Enrollment: Art Appreciation'),
      choir: c('Choral Ensemble'), bandOrchestra: c('Concert Band'), guitarPiano: c('Introduction to Guitar'),
      theater: c('Theatre: Design and Tech'), dance: c('Dance I'), film: c('Honors TV, Film, and Production'), journalism: c('Journalism'),
      computing: c('Advanced Placement Computer Science A'), engineering: c('Introduction to Engineering'),
      business: c('Marketing Principles'), personalFinance: c('Personal Finance'),
      pe: c('Physical Education'), health: c('Health'),
    },
  },
  'charlotte-christian': {
    lower: {
      religion: c('Bible'), english: c('Literacy'), math: c('Math'), science: c('Science'), socialStudies: c('Social Studies'),
      visualArt: c('Art'), music: c('Music'), pe: c('Physical Education'), spanish: c('Spanish'), computing: c('Technology'),
    },
    middle: {
      religion: c('The Prophecy of Christ (Genesis)'), math: c('Math 5'), science: c('Physical Science'), socialStudies: c('Ancient Civilizations'),
      french: c('Introduction (French, Latin, or Spanish)'), latin: c('Introduction (French, Latin, or Spanish)'), spanish: c('Introduction (French, Latin, or Spanish)'),
      visualArt: c('Fine Arts electives', 'Visual Art'), bandOrchestra: c('Fine Arts electives', 'Band, Choir or Orchestra'),
      music: c('Fine Arts electives', 'Digital Music'), theater: c('Fine Arts electives', 'Theatre'), media: c('Fine Arts electives', 'Creative Media'),
      computing: c('Innovation electives', 'Coding'), engineering: c('Innovation electives', '3D Solid Modeling'),
      leadership: c('Personal Skills electives', 'Leadership'), publicSpeaking: c('Personal Skills electives', 'Public Speaking'),
      english: c('Language Arts & Life Fitness'), pe: c('Language Arts & Life Fitness'),
    },
    upper: {
      algebraGeometry: c('Algebra I'), calculus: c('Advanced Placement Calculus AB'), statistics: c('Advanced Placement Statistics'),
      discreteMath: c('Probability, Statistics and Finite Mathematics'),
      literature: c('Advanced Placement English Literature and Composition'), creativeWriting: c('Creative Writing'),
      publicSpeaking: c('Introduction to Public Speaking'),
      biology: c('Biology'), chemistry: c('Chemistry'), physics: c('Physics'), environment: c('Environmental Science Honors'),
      anatomy: c('Anatomy/Physiology'), astronomy: c('Astronomy'), forensics: c('Forensic Science I'),
      worldHistory: c('World History I: Ancient Civilizations'), usHistory: c('United States History'), government: c('American Government'),
      economics: c('Economics'), psychology: c('Psychology'), sociology: c('Sociology'), religion: c('World Religions'),
      spanish: c('Spanish I – IV Honors'), french: c('French I – IV Honors'), latin: c('Latin I'),
      studioArt: c('Art I'), art3d: c('3D Art and Design'), photography: c('Digital Photography'),
      graphicDesign: c('Digital Design & Animation I'), artHistory: c('Advanced Placement Art History'),
      choir: c('Choir'), bandOrchestra: c('Orchestra Honors'), musicTheory: c('Advanced Placement Music Theory'), guitarPiano: c('Introduction to Guitar'),
      theater: c('Technical Theatre'), dance: c('Dance'), film: c('Film Studies'), journalism: c('Yearbook / Yearbook Honors'),
      computing: c('Computer Science I'), engineering: c('Engineering I'), robotics: c('Robotics'), architecture: c('Architectural Design'),
      business: c('Business I'), personalFinance: c('Personal Finance and Biblical Stewardship'),
      pe: c('Athletic Conditioning'),
    },
  },
  'charlotte-country-day': {
    lower: {
      english: c('Language Arts / Literacy'), math: c('Mathematics'), science: c('Science'), socialStudies: c('Social Studies'),
      french: c('French & Spanish'), spanish: c('French & Spanish'),
      visualArt: c('Fine Arts (Art, Music, Drama)'), music: c('Fine Arts (Art, Music, Drama)'), theater: c('Fine Arts (Art, Music, Drama)'),
      pe: c('Physical Education'), engineering: c('Design Lab', 'Engineering'), computing: c('Design Lab', 'coding'),
    },
    middle: {
      math: c('Mathematics'), english: c('English'), socialStudies: c('Social Studies'), science: c('Science'),
      spanish: c('Spanish'), french: c('French'), latin: c('Latin I'),
      visualArt: c('Visual Art'), bandOrchestra: c('Band'), music: c('Choir'), theater: c('Drama'),
      pe: c('Physical Education'), health: c('Health'),
    },
    upper: {
      algebraGeometry: c('Algebra I'), calculus: c('AP Calculus AB'), statistics: c('AP Statistics'),
      literature: c('English 11: American Literature'), creativeWriting: c('Creative Writing'),
      publicSpeaking: c('Public Speaking'),
      biology: c('Biology I'), chemistry: c('Chemistry I'), physics: c('Physics I'), environment: c('AP Environmental Science'),
      anatomy: c('Human Anatomy: Internal Structural Systems'), astronomy: c('Astronomy: Solar Systems'), marineScience: c('Marine Biology'),
      forensics: c('Forensic Science: Physical Applications'),
      worldHistory: c('Modern World History'), usHistory: c('United States History'), europeanHistory: c('AP European History'),
      africanAmericanStudies: c('African American History: From Slavery to Civil Rights'),
      government: c('AP US Government and Politics'), psychology: c('AP Psychology'), geography: c('AP Human Geography'),
      spanish: c('Spanish I–V'), french: c('French I–V'), latin: c('Latin I–V'), mandarin: c('Honors Chinese I–V'),
      studioArt: c('2-D Art I–IV'), art3d: c('Sculpture I–IV'), photography: c('Design/Photography I–IV'),
      graphicDesign: c('Design/Photography I–IV', 'digital design'), artHistory: c('AP Art History'),
      choir: c('Concert Choir'), bandOrchestra: c('Symphonic Band'), musicTheory: c('AP Music Theory'), guitarPiano: c('Introduction to Piano'),
      theater: c('Theater Workshop'), journalism: c('Yearbook'),
      computing: c('Intro to Python & Logic'), engineering: c('Honors Principles of Engineering'), architecture: c('Architectural Design Studio'),
      economics: c('Honors Topics in Advanced Economics'), leadership: c('Ethical Leadership in Practice: Centering Student Voice'),
      pe: c('Strength Training'),
    },
  },
  'charlotte-latin': {
    lower: {
      english: c('Structured Literacy'), math: c('Mathematics'), science: c('Science'), socialStudies: c('History / Social Studies'),
      spanish: c('Spanish'), music: c('Music'), visualArt: c('Art'), bandOrchestra: c('Band / Strings / Choir'),
      pe: c('Physical Education'), engineering: c('STEAM'),
    },
    middle: {
      english: c('English 6'), socialStudies: c('History 8'), math: c('Math 6'), science: c('Science 6'),
      latin: c('Latin 7'), french: c('French 6'), spanish: c('Spanish 6'),
      visualArt: c('Art / Band / Concert Choir / Strings'), bandOrchestra: c('Art / Band / Concert Choir / Strings'), music: c('Art / Band / Concert Choir / Strings'),
      engineering: c('Engineering'), computing: c('Computer Programming'), theater: c('Drama'), leadership: c('Leadership Lab'),
      publicSpeaking: c('Speech and Debate'),
    },
    upper: {
      algebraGeometry: c('Algebra I'), calculus: c('Calculus'), statistics: c('Statistics (AP)'),
      literature: c('World Literature'), publicSpeaking: c('Introduction to Speech and Debate'),
      biology: c('Biology'), chemistry: c('Chemistry'), physics: c('Physics (Honors)'), environment: c('Environmental Science (AP)'),
      anatomy: c('Human Anatomy and Physiology'), astronomy: c('Astronomy'), genetics: c('Genetics'),
      sportsMedicine: c('Introduction to Sports Medicine'), medicine: c('Science of Medicine'),
      worldHistory: c('World History I'), usHistory: c('United States History'), europeanHistory: c('European History (AP)'),
      africanAmericanStudies: c('Defining Moments: The Civil Rights Movement'),
      government: c('United States Government and Politics (AP)'), economics: c('Economics (AP)'), psychology: c('Psychology (AP)'),
      philosophy: c('Philosophy: The Love of Wisdom'),
      spanish: c('Spanish I, 1B, II, III, IV, V'), french: c('French I–V'), latin: c('Latin I–V'), greek: c('Greek III (Honors)'),
      studioArt: c('Art Studio I–IV'), photography: c('Photography'), graphicDesign: c('Digital Design and Web Development'),
      choir: c('Concert Choir'), bandOrchestra: c('Band'), musicTheory: c('Music Theory I'), musicHistory: c('History of Music Seminar'),
      theater: c('Stagecraft I'), film: c('Film Acting'), journalism: c('Communications and Twenty-First Century Journalism'),
      computing: c('Computer Science Principles (AP)'), engineering: c('Engineering I'),
      business: c('Entrepreneurship and Global Marketplace Leadership'), leadership: c('Leadership and Social Responsibility'),
      pe: c('Physical Education/Health'), health: c('Physical Education/Health'),
    },
  },
  'charlotte-prep': {
    // The Kindergarten to grade 4 division, not the Montessori Early School one.
    lower: {
      english: c('Reading & Writing'), math: c('Mathematics'), music: c('Music'), theater: c('Drama'), visualArt: c('Art'),
      computing: c('Technology & STEM'), engineering: c('Technology & STEM'), spanish: c('Spanish'), pe: c('Physical Education'),
    },
    middle: {
      math: c('Mathematics'), spanish: c('Spanish'), english: c('Reading & Writing'), computing: c('Technology & STEM'), engineering: c('Technology & STEM'),
      leadership: c('Leadership Class'),
      bandOrchestra: c('Chorus or Band'), music: c('Chorus or Band'), theater: c('Drama and Art'), visualArt: c('Drama and Art'),
      pe: c('Physical Education'),
    },
    // Ends at grade 8.
    upper: null,
  },
  'covenant-day': {
    lower: {
      english: c('Language Arts'), math: c('Math'), religion: c('Bible'), science: c('Science'), socialStudies: c('Social Studies'),
      visualArt: c('Art'), music: c('Music'),
      engineering: c('CREATE Junior', 'technology, math and engineering'), spanish: c('Spanish'), pe: c('Physical Education'),
    },
    middle: {
      english: c('Language Arts'), math: c('Math'), religion: c('Bible'), science: c('Science'), socialStudies: c('Social Studies'),
      latin: c('Latin IA'), spanish: c('Spanish'), pe: c('Physical Education'),
      visualArt: c('Art'), bandOrchestra: c('Band'), theater: c('Drama'), music: c('Choir'), media: c('Broadcast Journalism'),
    },
    upper: {
      algebraGeometry: c('Algebra 1'), calculus: c('Calculus Honors'), statistics: c('Statistics Honors'),
      literature: c('American Literature'),
      biology: c('Biology'), chemistry: c('Chemistry'), physics: c('AP Physics'), environment: c('AP Environmental Science'),
      anatomy: c('Anatomy & Physiology Honors'), sportsMedicine: c('Sports & Exercise Science'),
      worldHistory: c('World History'), usHistory: c('U.S. History'), europeanHistory: c('AP European History'),
      government: c('Government and Economics'), economics: c('Government and Economics'), psychology: c('Psychology Honors'),
      philosophy: c('Literature & Philosophy Honors'), religion: c('Old Testament Survey'),
      spanish: c('Spanish 1'), french: c('French 1'), latin: c('Latin 2'),
      studioArt: c('Studio Art Honors'), art3d: c('Ceramics'), photography: c('Digital Photography'), graphicDesign: c('Graphic Design'),
      choir: c('Choir'), bandOrchestra: c('Symphonic Band'), theater: c('Theatre'), journalism: c('Yearbook'),
      engineering: c('Intro to Engineering'), pe: c('Strength & Fitness Training'), health: c('Health'),
    },
  },
  'davidson-day': {
    // Its one Lower School row describes the early childhood program, not subjects.
    lower: null,
    // Its Middle School list names only math.
    middle: null,
    upper: {
      algebraGeometry: c('Algebra I'), calculus: c('AP Calculus AB'), statistics: c('AP Statistics'),
      literature: c('AP English Literature and Composition'),
      biology: c('Biology'), chemistry: c('Chemistry'), physics: c('Physics Honors'), environment: c('AP Environmental Science'),
      anatomy: c('Human Anatomy and Physiology Honors'), sportsMedicine: c('Intro to Sports Medicine'),
      worldHistory: c('World History Honors'), usHistory: c('U.S. History Honors'), europeanHistory: c('AP European History'),
      government: c('AP U.S. Government and Politics'), economics: c('AP Microeconomics'), psychology: c('AP Psychology'),
      sociology: c('Anthropology Honors'),
      spanish: c('Spanish I'), french: c('French I'),
      studioArt: c('Studio I'), photography: c('Photography I'),
      bandOrchestra: c('Contemporary Ensemble', 'contemporary pop and rock music'), theater: c('Performance Ensemble', 'performing challenging theatre'),
      film: c('Film Studies & Production'), journalism: c('Yearbook Honors'),
      computing: c('AP Computer Science A'), business: c('Honors Social Entrepreneurship'), personalFinance: c('Financial Literacy Honors', 'practical personal finance'),
      pe: c('Weight Training'),
    },
  },
  'gaston-day': {
    // No Lower School course or subject list in our research.
    lower: null,
    middle: {
      english: c('English'), science: c('Science'), math: c('Mathematics'), socialStudies: c('Social Studies'),
      spanish: c('World Languages', 'Spanish I'), visualArt: c('Art'), theater: c('Drama'), music: c('Chorus'), bandOrchestra: c('Band'),
    },
    upper: {
      algebraGeometry: c('Algebra I'), calculus: c('Calculus'), statistics: c('Statistics'),
      literature: c('American Literature'), creativeWriting: c('Creative Writing'), publicSpeaking: c('Speech & Debate'),
      biology: c('Biology'), chemistry: c('Chemistry'), physics: c('Physics'), environment: c('Environmental Science'), medicine: c('Human Health and Medicine'),
      worldHistory: c('World History'), usHistory: c('US History'), government: c('Government and Economics'), economics: c('Government and Economics'),
      psychology: c('Psychology'), geography: c('Human Geography'),
      spanish: c('Spanish I, II, III'),
      studioArt: c('Visual Art I, II, III'),
      choir: c('Concert Choir'), bandOrchestra: c('Band'), musicHistory: c('Music Appreciation'), theater: c('Drama'),
      film: c('Cinema Studies'), journalism: c('Yearbook'),
      computing: c('AP Computer Science'), engineering: c('Engineering'), robotics: c('Robotics'), business: c('Intro to Business'),
      pe: c('Physical Education'), health: c('Health and Wellness'),
    },
  },
  'hickory-grove-christian': {
    // No Lower School course or subject list in our research.
    lower: null,
    middle: {
      religion: c('Building on the Rock', 'Christian Worldview'), english: c('6th Grade English'), socialStudies: c('6th Grade History'),
      math: c('6th Grade Math'), science: c('6th Grade Science'), pe: c('Physical Education'), health: c('Healthy Habits', 'Nutrition and wellness'),
      signLanguage: c('Intro to American Sign Language'), spanish: c('Intro to Spanish'),
      visualArt: c('Bible Sketch', 'sketching and watercolor'), bandOrchestra: c('Band (Year-Long)'), music: c('Choir'), theater: c('Drama'), dance: c('Dance'),
      engineering: c('Innovation Lab', 'STEM design challenges'), media: c('Intro to Digital Media'), computing: c('Coding'),
      leadership: c('Christian Leadership'),
    },
    upper: {
      algebraGeometry: c('Algebra I'), calculus: c('Advanced Placement Calculus AB'), statistics: c('Advanced Placement Statistics'),
      literature: c('Advanced Placement English Literature and Composition'), creativeWriting: c('Creative Writing'),
      publicSpeaking: c('Introduction to Public Speaking'),
      biology: c('Biology - Honors'), chemistry: c('Chemistry - Honors'), physics: c('Principles of Chemistry and Physics - College Preparatory'),
      environment: c('Advanced Placement Environmental Science'), anatomy: c('Anatomy and Physiology I - Honors'), medicine: c('Health Sciences', 'medical field'),
      worldHistory: c('World History - Honors'), usHistory: c('U.S. History I - Honors'), government: c('Government/Economics - Honors'),
      economics: c('Government/Economics - Honors'), psychology: c('Psychology'), geography: c('Advanced Placement Human Geography and Environment'),
      philosophy: c('Introduction to Philosophy - Honors'), religion: c('Systematic Theology'),
      spanish: c('Spanish I'), signLanguage: c('American Sign Language I'),
      studioArt: c('Art I'), art3d: c('Ceramics I'), photography: c('Introduction to Photography and Design'),
      graphicDesign: c('Tech Production and Photoshop'), artHistory: c('Art Appreciation'),
      choir: c('Choir/Ensemble I & II'), bandOrchestra: c('Concert Band (I-IV)'), theater: c('Theatre I & II'),
      film: c('Digital Media', 'Video production'), journalism: c('Yearbook I'),
      computing: c('Coding'), personalFinance: c('Personal Finance and Accounting'),
      pe: c('Team Sports'), health: c('Lifetime Fitness/Health'),
    },
  },
  'providence-day': {
    lower: {
      math: c('Math'), english: c('Language Arts'), science: c('Science'), socialStudies: c('Social Studies'),
      french: c('French, Spanish & Mandarin Exposure'), spanish: c('French, Spanish & Mandarin Exposure'), mandarin: c('French, Spanish & Mandarin Exposure'),
      visualArt: c('Art'), music: c('Music'), bandOrchestra: c('Band, Orchestra & Chorus'), theater: c('Theatre'),
      pe: c('Physical Education'), computing: c('Tech Tank', 'technology'),
    },
    middle: {
      english: c('English 6'), math: c('Mathematics 6'), science: c('Science 6'), socialStudies: c('History 6'),
      psychology: c('“How does my brain work?”: A Middle School Introduction to Psychology'),
      computing: c('Computer Programming'), engineering: c('Introduction to Engineering 6'), media: c('Broadcast Media'),
      business: c('Introduction to Personal Finance'),
      latin: c('Latin 1'), spanish: c('Spanish 1–4'), french: c('French 1–4'), mandarin: c('Mandarin Chinese 1–4'), german: c('German 1–3'),
      bandOrchestra: c('Band 6 / Band 7–8'), music: c('Chorus 6 / Chorus 7–8'), visualArt: c('Introduction to Art and Design'), theater: c('Theatre 6'),
      publicSpeaking: c('Communication Arts', 'communication and presentation'),
      pe: c('Physical Education/Health 6, 7 & 8'), health: c('Physical Education/Health 6, 7 & 8'), dance: c('Movement & Yoga', 'Dance'),
    },
    upper: {
      algebraGeometry: c('Algebra I'), calculus: c('AP Calculus AB'), statistics: c('Statistics'),
      literature: c('Modern Dramatic Literature'), creativeWriting: c('Creative Writing'),
      biology: c('Biology I'), chemistry: c('Chemistry I'), physics: c('Physics I'), environment: c('AP Environmental Science'),
      anatomy: c('Anatomy and Physiology'), astronomy: c('Astronomy'), forensics: c('Forensic Science'), genetics: c('Bioethics/Biotechnology'),
      microbiology: c('Microbiology'), sportsMedicine: c('Applied Sports Anatomy', 'common sports injuries'),
      worldHistory: c('World History'), usHistory: c('United States History'), europeanHistory: c('AP European History'),
      africanAmericanStudies: c('AP African American Studies'), latinAmericanStudies: c('Global Studies: Latin America'),
      government: c('AP U.S. Government and Politics'), economics: c('AP Microeconomics'), psychology: c('Introduction to Psychology'),
      geography: c('AP Human Geography'), philosophy: c('English Studies in Film: Philosophy in Film'), religion: c('Global Studies: Comparative Religions'),
      spanish: c('French / German / Spanish I–V'), french: c('French / German / Spanish I–V'), german: c('French / German / Spanish I–V'),
      latin: c('Latin 1'), mandarin: c('Mandarin Chinese 1–5'),
      studioArt: c('Drawing'), art3d: c('3D Design'), photography: c('Photography'), graphicDesign: c('Digital Media', 'logo design'), artHistory: c('AP Art History'),
      choir: c('Chorus'), bandOrchestra: c('Band'), musicTheory: c('AP Music Theory'), theater: c('Technical Theatre'),
      dance: c('P.E. — Dancercise II', 'instruction in dance'), film: c('English Studies in Film: Philosophy in Film'), journalism: c('Broadcast Journalism'),
      computing: c('AP Computer Science A'), engineering: c('Robotics & Engineering 1'), robotics: c('Robotics & Engineering 1'), architecture: c('Architecture Design'),
      business: c('Design & Entrepreneurship'), personalFinance: c('AP Business with Personal Finance'), leadership: c('Global Leadership'),
      pe: c('P.E. — Athletic Development'), health: c('Ninth Grade Health'),
    },
  },
  'southlake-christian': {
    lower: {
      english: c('Reading'), math: c('Math'), religion: c('Bible'), visualArt: c('Arts', 'Drawing, painting'), music: c('Music'), pe: c('PE'),
      engineering: c('STEM', 'Engineering Design Process'), computing: c('STEM', 'coding and robotics'),
    },
    middle: {
      religion: c('Bible'), english: c('Grammar'), math: c('Math'), science: c('Science (Elevate)'), socialStudies: c('Social Studies'),
      spanish: c('Spanish Language'), computing: c('Technology'), visualArt: c('Art'), music: c('Choir'), bandOrchestra: c('Band'),
    },
    upper: {
      algebraGeometry: c('CP Algebra I'), calculus: c('H Calculus'), statistics: c('AP Statistics'),
      literature: c('AP Literature and Comp'), publicSpeaking: c('Adv Comp and Public Speaking'),
      biology: c('CP Biology'), chemistry: c('CP Chemistry'), physics: c('AP Physics'), anatomy: c('CP Anatomy'), forensics: c('Forensics'),
      microbiology: c('CP Microbiology'), sportsMedicine: c('Sports Medicine'),
      worldHistory: c('CP World History I'), usHistory: c('CP US History'), government: c('AP US Government/Politics'), economics: c('AP Microeconomics'),
      psychology: c('AP Psychology'), geography: c('AP Human Geography'), philosophy: c('Philosophy of Film'), religion: c('Theology of Religions'),
      spanish: c('CP Spanish I'),
      studioArt: c('Basic Drawing'), photography: c('Photography I-IV'), graphicDesign: c('GD - Photoshop'),
      choir: c('Concert Choir I-IV'), bandOrchestra: c('Symphonic Band I-IV'), theater: c('Theater'), film: c('Philosophy of Film'), journalism: c('Yearbook I-IV'),
      computing: c('Cybersecurity'), engineering: c('Intro to Engineering'), robotics: c('Intro to Robotics'),
      personalFinance: c('Money Management', 'saving, credit, budgeting'), pe: c('PE-Athletics'), health: c('Online Health'),
    },
  },
  'trinity-episcopal': {
    lower: {
      math: c('Mathematics — Math in Focus 2020'), science: c('Science — Amplify Science'), socialStudies: c('Social Studies — Storypaths'),
      english: c('Literacy'), spanish: c('Spanish — Descubre el Español'), engineering: c('IDEA (STEM) Lab'),
      pe: c('Healthful Living (PE & Wellness)'), health: c('Healthful Living (PE & Wellness)'), visualArt: c('Visual Arts'), music: c('Music'),
      religion: c('Faith Studies'), computing: c('K–8 Technology Program'),
    },
    middle: {
      math: c('Math 6'), spanish: c('Spanish I'), latin: c('Latin I'), socialStudies: c('Modern World History'),
      english: c('English / Language Arts'), science: c('Science'), religion: c('World Religions'), computing: c('Computer Science'),
      publicSpeaking: c('Speech & Debate'), health: c('Healthful Living', 'emotional health'), visualArt: c('Art'), pe: c('PE'),
      music: c('Music Ensembles — Choir or Band'), bandOrchestra: c('Music Ensembles — Choir or Band'),
    },
    // Ends at grade 8.
    upper: null,
  },
}
