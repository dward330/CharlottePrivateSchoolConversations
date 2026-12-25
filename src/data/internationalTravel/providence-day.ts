// Providence Day School — International Travel.
//
// Transcribed from the Claude Design reference build ("Providence Day
// School.dc.html", #travel) and then VERIFIED fact by fact against live pages
// on 2026-10-11. The design copy was written from an AI-generated research
// dossier, so it is a lead sheet only: where a live page words a fact
// differently, the live page wins, and a fact no page supports is not here.
// The fact → URL record, including every correction, is
// source-material/international-travel/providence-day/
//   Providence Day - International Travel - Source URLs.md
//
// Rules this file follows (see ./README.md): every card's `sources` lists the
// specific pages behind its facts; gaps appear only in `verdict.ask`; conflicts
// between the school's own pages are shown as ranges; no student is named.
//
// The Global Community on Campus and Firsts & Milestones cards (2026-10-13,
// .claude/plans/pdcommunity.md) come from a second deep-research PDF, verified
// against live pages in the Source URLs file's "Community & Milestones
// verification" section. Round Square has no milestone row: the school's pages
// give 2015, 2016 and "for over a decade", and none is authoritative.

import type { InternationalTravelProgram } from '../internationalTravel.ts'

const GE = 'https://www.providenceday.org/the-pd-difference/global-education'
const MAP = 'https://www.providenceday.org/the-pd-difference/global-education/global-map'
const LS = 'https://www.providenceday.org/the-pd-difference/global-education/lower-school-global-education'
const MS = 'https://www.providenceday.org/the-pd-difference/global-education/middle-school-global-education'
const US = 'https://www.providenceday.org/the-pd-difference/global-education/upper-school-global-education'
// The 2026 rebuild replaced Why Providence Day with a one-paragraph landing that
// carries none of these facts; the last capture before that holds them.
const ADM =
  'https://web.archive.org/web/20250517165337/https://www.providenceday.org/admissions/why-providence-day'
const ADMISSIONS = 'https://www.providenceday.org/admissions'
const ACAD = 'https://www.providenceday.org/academics'
const PASSPORT = 'https://www.providenceday.org/the-pd-difference/global-education/pd-passport'
const GSD = 'https://www.providenceday.org/the-pd-difference/global-education/global-studies-diploma'
const GSD_INFO = 'https://sites.google.com/providenceday.org/gsd-homepage/general-information'
const GSD_FAQ = 'https://sites.google.com/providenceday.org/gsd-homepage/general-information/faq'
const GSD_ALUMNI = 'https://sites.google.com/providenceday.org/gsd-homepage/alumni'
const GSD_HOME = 'https://sites.google.com/providenceday.org/gsd-homepage/home'
// The rebuilt endowment page names no fund, so the funds are cited from the
// last capture of the old page.
const ENDOW =
  'https://web.archive.org/web/20260516134136/https://www.providenceday.org/philanthropy/endowment'
const STRATEGY = 'https://www.providenceday.org/about/leadership/strategic-framework'
const CALENDAR = 'https://www.providenceday.org/calendar'
const RS_DUBAI = 'https://www.roundsquare.org/articles/rsic2025-dubai/'
const LS_NEWS =
  'https://www.providenceday.org/pd-communications/news-media/post/~board/news-media/post/the-lower-school-makes-global-connections-through-round-square'
const NEWS_2014 = 'https://www.providenceday.org/cf_news/view.cfm?newsid=27'
const PD_NEWS = 'https://www.providenceday.org/pd-communications/news-media/post/~board/news-media/post'
const N_CULTURE = `${PD_NEWS}/cultural-connections-celebrating-the-traditions-that-make-us-who-we-are`
const N_CCA = `${PD_NEWS}/celebrating-20-years-of-partnership-with-charlotte-chinese-academy`
const N_IGL = `${PD_NEWS}/providence-day-earns-prestigious-national-recognition-in-global-education`
const N_BILITERACY = `${PD_NEWS}/world-language-journey-opens-up-student-opportunities`
const PODCAST = 'https://www.providenceday.org/pd-communications/podcast-from-the-horses-mouth'
const UPPER = 'https://www.providenceday.org/academics/upper-school'
const MAG_SPRING_2015 = 'https://www.providenceday.org/uploaded/About_PDS/Magazine/PDMag15-SpringFINAL.pdf'
// The school redesigned these two pages in 2026; the facts below survive only
// in the snapshot taken before the redesign.
const LS_WAYBACK =
  'https://web.archive.org/web/20260421200148/https://www.providenceday.org/lower-school/global-education'
const US_WAYBACK =
  'https://web.archive.org/web/20260421204110/https://www.providenceday.org/upper-school/global-education'
// The four summer 2027 trips (three Upper School, one Middle School). The slugs say
// 2026, but the trips run in summer 2027 (school year 2026–27). The school took all
// four pages down after registration closed (Nov 2, 2026): Iceland and France cite
// their Wayback captures; Japan and Switzerland have none, so their source rows carry
// no link and name the date of our transcription instead.
const TRIP_ICELAND_27 =
  'https://web.archive.org/web/20261006012436/https://www.providenceday.org/iceland-2026-us'
const TRIP_FRANCE_27 =
  'https://web.archive.org/web/20261006012638/https://www.providenceday.org/france-2026-us'

export const providenceDay: InternationalTravelProgram = {
  lead: {
    strong:
      'One TK–12 Global Education program: "Inward. Outward. Forward." It offers student travel abroad in Middle and Upper School, and exchanges both ways with partner schools. It also has what the school calls the first Global Studies Diploma in the nation.',
    muted:
      'The school\'s Strategic Framework counts Providence Day as one of just six schools nationwide to offer a Global Studies Diploma and to be a Round Square school.',
  },

  stats: [
    {
      value: '~19',
      label: 'countries & territories',
      note: "reached by student trips and exchanges, 2021–25, counted from the school's Global Map. The trips listed on this card (2022–23 to 2026–27) reach 16 countries, the figure on Compare",
    },
    {
      value: '8',
      label: 'exchange partner schools',
      note: 'in Colombia, Peru, Australia, South Africa, Germany, Bermuda and France',
    },
    {
      value: '1st',
      label: 'Global Studies Diploma',
      note: 'the first in the nation, per the school — an optional second diploma, grades 9–12',
    },
    {
      value: '280+',
      label: 'Round Square schools',
      note: 'in 50 countries — PD has been a Global Member for over a decade',
    },
  ],

  /* ----------------------------------------------------- where they go -- */
  trips: {
    headline:
      'Nineteen trips abroad across the 2022–23 to 2026–27 school years, from Round Square conferences and service projects to language-immersion trips with host-family stays and science expeditions. Four of the trips are planned for summer 2027, three in Upper School and one in Middle School. Filter by division.',
    intro: {
      strong:
        'Trips run from one-week conferences to summer immersions, with groups of 2 to 16 students.',
      muted:
        'Faculty lead trips over spring break and in the summer. Middle School students can also travel to a Middle School Round Square conference and on a summer PD trip.',
    },
    years: [
      {
        year: '2026–27',
        // VERIFY (dev note, 2026-12-03): all four trip pages came down after
        // registration closed (Nov 2, 2026); the rows come from our transcriptions
        // and the Iceland/France Wayback captures.
        note: 'planned for summer 2027',
        trips: [
          {
            dest: 'Japan',
            place: 'Tokyo, Hiroshima + Miyajima — "Continuity and Change"',
            div: 'US',
            group: 'grades 9–11',
            theme: 'Tradition and reinvention · remembrance and the work of peace',
          },
          {
            dest: 'Iceland',
            place: 'Reykjavík, the Golden Circle + the south coast — "A Living Lab for the Planet’s Future"',
            div: 'US',
            group: 'grades 9–11',
            theme: 'Glaciers and a warming world · geothermal energy · the UN SDGs',
          },
          {
            dest: 'France',
            place: 'Montpellier (Lycée Notre Dame de la Merci) + Paris — "Layers of History & Culture"',
            div: 'US',
            group: 'grades 9–11',
            theme: 'Exchange week with host families, then Paris · no French required',
            homestay: 'Montpellier',
          },
          {
            dest: 'Switzerland',
            place: 'Zurich, Geneva, Bern + Winterthur — "Explorers of the Invisible: Physics, Peace, & Swiss Precision"',
            div: 'MS',
            group: 'grades 6–8',
            theme: 'Physics, engineering and design thinking · a planned CERN visit, Technorama · Einstein',
          },
        ],
      },
      {
        year: '2025–26',
        note: 'dated by Round Square',
        trips: [
          {
            dest: 'United Arab Emirates',
            place: 'Dubai — the 57th Round Square International Conference',
            div: 'US',
            theme: 'Conference · environmental issues',
          },
        ],
      },
      {
        year: '2024–25',
        trips: [
          {
            dest: 'Colombia',
            place:
              'Round Square International Conference, "Blooming from the Past" · Amazon pre-conference · Boyacá',
            div: 'US',
            group: '6 students',
            theme: 'Conference · cultural',
            timing: 'Includes a four-day Amazon pre-conference',
            homestay: 'Bogotá',
          },
          {
            dest: 'England',
            place:
              'Milton Abbey School Round Square conference, "Leadership and Adventure" · Dorset + London',
            div: 'MS',
            group: '6 students',
            theme: 'Conference · leadership · adventure',
            timing: 'One week',
          },
          {
            dest: 'Ecuador',
            place: 'Galápagos Islands',
            div: 'MS',
            group: '10 students',
            theme: 'Evolution · biodiversity · environmental sustainability',
          },
          {
            dest: 'Denmark & Sweden',
            place: 'The Scandinavia trip',
            div: 'US',
            group: '10 students',
            theme: 'Design · sustainability · urban innovation',
          },
          {
            dest: 'South Korea',
            place: 'Cheongshim International Academy Model UN',
            div: 'US',
            group: '12 students',
            theme: 'Model UN abroad · history · culture',
          },
          {
            dest: 'South Africa',
            place: 'Round Square International Service Project',
            div: 'US',
            group: '2 students',
            theme: 'Service — a permanent kindergarten building, beekeeping',
          },
        ],
      },
      {
        year: '2023–24',
        trips: [
          {
            dest: 'Kenya',
            place: 'Nairobi — Round Square conference, "The New Africa" + Maasai Mara pre-conference',
            div: 'US',
            group: '5 delegates',
            theme: 'Conference',
          },
          {
            dest: 'Thailand',
            place: 'Kui Buri National Park — Round Square Big Build',
            div: 'US',
            group: '4 students + 2 faculty',
            theme: 'Service · human/wildlife coexistence',
          },
          {
            dest: 'Greece',
            div: 'MS',
            theme: 'Mythology · archaeology · philosophy',
            timing: 'Summer 2024',
          },
          {
            dest: 'Japan',
            div: 'US',
            theme: 'Tradition and technology · anime · sustainability',
          },
          {
            dest: 'Iceland',
            div: 'US',
            theme: 'Climate change · environment',
          },
        ],
      },
      {
        year: '2022–23',
        trips: [
          {
            dest: 'United Kingdom',
            place: 'Oxford + the Wales coast — Round Square conference, "Take Less: Be More"',
            div: 'US',
            theme: 'Conference · sustainability (coasteering, Bug Farm)',
          },
          {
            dest: 'Spain',
            place: 'Seville + Granada, Cádiz, Madrid',
            div: 'US',
            theme: 'Language and cultural immersion with daily language classes',
            timing: 'Summer 2023',
            homestay: 'Seville',
          },
          {
            dest: 'France',
            place: 'Montpellier (Lycée Notre Dame de la Merci) + Paris',
            div: 'US',
            theme: 'Language exchange (reciprocal)',
            homestay: 'Montpellier',
          },
        ],
      },
    ],
    photo: {
      src: '/travel/providence-day-seville-2023.jpg',
      alt: 'Providence Day students on the 2023 summer trip to Spain',
      caption: {
        title: 'Spain, summer 2023',
        text: 'The Spain trip paired a Seville host family and daily language classes with visits to Granada, Cádiz and Madrid.',
      },
      credit: 'Photo: Providence Day School',
    },
    alsoOnRecord: [
      {
        lead: 'Jordan, every year.',
        text: 'A named endowment funds annual trips to the International Academy of Amman, a fellow Round Square member school.',
      },
      {
        lead: 'Closer to home.',
        text: 'Alaska ("Off the Map") and Puerto Rico ("Community, Culture, and Comida") in Upper School; Arizona, California and a Round Square conference in Atlanta in Middle School.',
      },
      {
        lead: 'Earlier years.',
        text: 'In 2014 the school wrote about one teacher\'s three summer art history trips: Italy, France, and Greece and Turkey. It also wrote about student trips to Southeast Asia, Cambodia, Thailand, South Africa and Morocco.',
      },
    ],
    sources: [
      { label: 'providenceday.org — Global Map', url: MAP },
      { label: 'providenceday.org — Global Education', url: GE },
      { label: 'providenceday.org — Middle School Global Education', url: MS },
      { label: 'providenceday.org — Upper School Global Education', url: US },
      { label: 'providenceday.org — Japan trip, 2027 (page taken down after registration closed; transcribed 2026-10-12)' },
      { label: 'providenceday.org — Iceland trip, 2027 (Wayback, Oct 2026)', url: TRIP_ICELAND_27 },
      { label: 'providenceday.org — France trip, 2027 (Wayback, Oct 2026)', url: TRIP_FRANCE_27 },
      { label: 'providenceday.org — Switzerland trip, 2027 (page taken down after registration closed; transcribed 2026-10-18)' },
      { label: 'providenceday.org — Why Providence Day (photo, travel options) (Wayback, May 2025)', url: ADM },
      { label: 'providenceday.org — Endowment (Wayback, May 2026)', url: ENDOW },
      { label: 'providenceday.org — 2014 news post', url: NEWS_2014 },
      { label: 'roundsquare.org — 57th RSIC, Dubai', url: RS_DUBAI },
    ],
  },

  /* ----------------------------------------- when your child can start -- */
  start: {
    headline:
      'Global learning begins in TK with "TK Goes Global" and Round Square video exchanges; travel abroad opens in Middle School and widens in Upper School.',
    intro: {
      strong:
        'Global education runs through the student experience from Transitional Kindergarten through graduation,',
      muted: 'organized as a TK–12 framework called the PD Passport.',
    },
    framework: [
      { name: 'Inward', text: 'curiosity, self-awareness and an understanding of one\'s own perspectives' },
      { name: 'Outward', text: 'engaging with diverse cultures, viewpoints and communities' },
      { name: 'Forward', text: 'applying learning to contribute to a changing world' },
    ],
    divisions: [
      {
        name: 'Lower School',
        grades: 'TK–5',
        theme: 'Wonder + Awareness',
        items: [
          '"TK Goes Global" — a classroom tour of India, China, Germany, Peru and Kenya',
          'A project on a different area of the world in every grade, TK through 5',
          'Kindergarten connected virtually with Collingwood School, Canada',
          'Round Square\'s Worldwide Show and Tell',
          'A Spanish video exchange with Markham College, Peru',
        ],
      },
      {
        name: 'Middle School',
        grades: '6–8',
        theme: 'Exploration + Connection',
        items: [
          '**First trips abroad:** Greece (summer 2024), the Galápagos (2024–25), a Round Square conference in England (2024–25), and Switzerland, planned for summer 2027',
          'A Middle School Round Square conference in Atlanta (2023–24), and trips to Arizona and California',
          'An 8th-grade Global Perspectives course',
        ],
      },
      {
        name: 'Upper School',
        grades: '9–12',
        theme: 'Leadership + Impact',
        items: [
          'Faculty-led spring break and summer trips',
          'Round Square international conferences and service projects',
          'Reciprocal exchanges of two to four weeks',
          'The optional Global Studies Diploma, starting in 9th grade',
        ],
      },
    ],
    languages: {
      title: 'The language path — an 11-year journey toward language proficiency',
      steps: [
        { when: 'From TK', text: 'Exposure to French, Spanish and Mandarin Chinese' },
        { when: 'By 2nd grade', text: 'Choose one language for the remaining four years of Lower School' },
        { when: 'Middle School', text: 'Latin and German are added' },
      ],
    },
    sources: [
      { label: 'providenceday.org — Global Education', url: GE },
      { label: 'providenceday.org — PD Passport', url: PASSPORT },
      { label: 'providenceday.org — Academics (languages)', url: ACAD },
      { label: 'providenceday.org — Lower School Global Education', url: LS },
      { label: 'Lower School Global Education (Wayback, Apr 2026)', url: LS_WAYBACK },
      { label: 'providenceday.org — Lower School Round Square news', url: LS_NEWS },
      { label: 'providenceday.org — Middle School Global Education', url: MS },
      { label: 'providenceday.org — Switzerland trip, 2027 (page taken down after registration closed; transcribed 2026-10-18)' },
      { label: 'providenceday.org — Upper School Global Education', url: US },
      { label: 'providenceday.org — Global Map', url: MAP },
      { label: 'providenceday.org — Why Providence Day (Wayback, May 2025)', url: ADM },
    ],
  },

  /* -------------------------------------------- exchanges & homestays -- */
  exchanges: {
    headline:
      // B (plan consistency3, PD-S2): the Upper School Global Education page says
      // "two- to four-week exchanges"; the Global Map logs Bermuda as "two separate
      // weeks in March". Both are shown; neither is picked.
      'Eight partner schools in seven countries, with stays of two to four weeks. The school’s Global Map shows its Bermuda exchange as two separate one-week visits.',
    intro: {
      strong: 'Individual Round Square exchanges, logged on the Global Map from 2022–23 to 2024–25.',
      muted:
        'At PD, students have taken part in exchanges of two to four weeks, and most are reciprocal: the partner student later spends a similar period at Providence Day.',
    },
    partners: [
      { country: 'Colombia', years: '2022–25', school: 'Colegio Los Nogales', out: 'two weeks in March', in: 'two weeks, then three weeks' },
      { country: 'Peru', years: '2022–24', school: 'Colegio San Silvestre, Lima', out: 'four weeks', in: 'one month' },
      { country: 'Australia', years: '2023–25', school: 'Matthew Flinders School, Sunshine Coast', out: 'four weeks', in: 'a return visit' },
      { country: 'South Africa', years: '2024–25', school: 'Dainfern College', out: 'three weeks over the summer', in: 'in April' },
      { country: 'Germany', years: '2024–25', school: 'Landheim Ammersee', out: 'three weeks in March, boarding or homestay', in: 'expected in the fall' },
      { country: 'Germany', years: '2022–23', school: 'Schule Schloss Salem', out: 'one month', in: 'one month' },
      { country: 'Bermuda', years: '2022–23', school: 'Bermuda High School for Girls', out: 'two separate weeks in March' },
      {
        country: 'France',
        years: '2022–25',
        school: 'Lycée Notre Dame de la Merci, Montpellier',
        out: 'group exchange, then a three-week individual visit',
        in: '15 French students hosted by PD families',
      },
    ],
    photo: {
      src: '/travel/providence-day-colombia-exchange-2023.jpg',
      alt: 'A Providence Day exchange student with their host student in Colombia',
      caption: {
        title: 'Exchange in Colombia',
        text: 'A Providence Day exchange student with their host student in Colombia.',
      },
      credit: 'Photo: Providence Day School',
    },
    homestays: [
      {
        place: 'Bogotá, Colombia',
        text: 'Upper School students at the 2024–25 Round Square International Conference in Colombia stayed with host families in Bogotá.',
      },
      {
        place: 'Seville, Spain',
        text: 'On the summer 2023 trip to Spain, Upper School students had a host-family stay in Seville and took language classes every day.',
      },
      {
        place: 'Montpellier, France',
        text: 'On the reciprocal language exchange with Lycée Notre Dame de la Merci, PD students stayed with French host families.',
      },
    ],
    visitors: [
      'In 2022–23, a student from Finland joined PD\'s 11th grade for the spring semester, and a student from Germany joined the 10th grade for six weeks in the fall.',
    ],
    sources: [
      { label: 'providenceday.org — Global Map', url: MAP },
      { label: 'providenceday.org — Upper School Global Education', url: US },
      { label: 'providenceday.org — Why Providence Day (photos) (Wayback, May 2025)', url: ADM },
    ],
  },

  /* ------------------------------------------- the global studies diploma -- */
  credential: {
    headline:
      // "Travel or hosting" (and the "Traveling abroad and/or hosting" item below)
      // come from the GSD Google site, still live 2026-12-03; providenceday.org's
      // rebuilt GSD page lists co-curricular events instead.
      'An optional second diploma for grades 9–12: global coursework, four years of one language, travel or hosting, and the Advanced Global Leadership Capstone. The course catalog lists the capstone as Global Leadership (Advanced).',
    intro: {
      strong:
        'At PD, the Global Studies Diploma is an optional second diploma that recognizes students who pursue advanced global learning throughout their Upper School experience.',
      muted:
        'Every 9th grader is eligible. Most 10th graders can still join if they took a world language in 9th grade. Joining in 11th grade is conditional, usually for a transfer student.',
    },
    stats: [
      // VERIFY (dev note, 2026-12-03): "~20" and "B−" come from the GSD Google site
      // (still live; it still lists the B− minimum). The Class of 2026 infographic
      // counts 23 GSDs.
      { value: '~20', label: 'students earn it in a typical graduating class' },
      { value: '375', label: 'students have received the GSD to date' },
      { value: 'B−', label: 'minimum grade in every required GSD course' },
    ],
    required: [
      'Global Civics (9th grade, 1 credit)',
      'World History or AP World History (1 credit)',
      'Comparative Government & Politics (0.5 credit)',
      'Two Global Studies designated courses (1 credit)',
      '4 years of a single world language',
      '2.5 credits of GSD electives',
      'Advanced Global Leadership Capstone (12th grade, 0.5 credit)',
    ],
    beyond: [
      'A GSD digital portfolio, with evidence sent to a Mastery Learning Record',
      'Proficiency in 5 of 7 global competencies, each rated Emerging, Developing or Established',
      'The seven: Explore Multiple Perspectives · Identify Issues · Appreciate Culture · Solve Problems · Live Sustainably · Take Action · Promote Diplomacy',
      'About six reflection posts a year',
      'Global speakers, student dialogues, cultural events, conferences and clubs such as Model UN all count',
      'Traveling abroad and/or hosting exchange students',
      'An optional Global Ambassador Pathway, declared by junior year',
    ],
    quote: {
      text: 'Thanks to Global Education, she can think of herself "as more than a North Carolinian, more than an American, but as a human."',
      attribution:
        'A class of 2025 graduate, now at Columbia University, who "had never left the United States" when she started 9th grade — and has since "jumped off cliffs in Wales, met with students from Japan at Oxford University, and explored La Alhambra in Spain."',
    },
    award: {
      name: 'Distinguished Global Scholar Award',
      text: 'Given annually to an Upper School GSD candidate, who must maintain a GPA of 3.75 or higher. Funded by the Bessant/Clay Endowment for Global Education.',
    },
    sources: [
      { label: 'providenceday.org — Global Studies Diploma', url: GSD },
      { label: 'GSD site — General Information', url: GSD_INFO },
      { label: 'GSD site — FAQ', url: GSD_FAQ },
      { label: 'GSD site — Alumni', url: GSD_ALUMNI },
      { label: 'GSD site — Home (portfolio)', url: GSD_HOME },
      { label: 'providenceday.org — Global Education (alumna, 9th-grade start)', url: GE },
      { label: 'providenceday.org — Endowment (award) (Wayback, May 2026)', url: ENDOW },
    ],
  },

  /* --------------------------------------- round square & the wider network -- */
  network: {
    headline:
      'A Round Square Global Member feeding international conferences, service projects and online student dialogues — taught by faculty who travel for a certificate of their own.',
    intro: {
      strong: 'Round Square is a network of 280+ like-minded schools in 50 countries on six continents.',
      muted:
        'PD is one of only two Round Square schools in North Carolina. A 2019 Southern Association of Independent Schools accreditation committee called Providence Day "a national leader in the field of Global Education."',
    },
    ledgerTitle: 'Round Square conferences PD has attended',
    conferences: [
      { year: '2025', text: 'Dubai, the 57th Round Square International Conference' },
      {
        year: '2024–25',
        text: 'Colombia, "Blooming from the Past" · England (Middle School), "Leadership and Adventure"',
      },
      { year: '2023–24', text: 'Kenya, "The New Africa" · Atlanta (Middle School), "Imagine the Future"' },
      { year: '2022–23', text: 'Oxford + the Wales coast, "Take Less: Be More"' },
    ],
    cells: [
      {
        name: 'Postcards',
        text: 'Online student discussions. "Food is Love" drew 19 schools from 10 countries (2023–24); "What\'s Trending" drew 19 schools from 9 countries (2024–25).',
      },
      {
        name: 'Big Builds',
        text: 'Service projects abroad — in Thailand, 4 students and 2 faculty worked on human/wildlife coexistence at Kui Buri National Park.',
      },
      {
        name: 'Speakers at home',
        text: 'GSD students have met speakers such as H.E. Masood Khan, Ambassador of Pakistan to the U.S., at an Ambassador Series luncheon.',
      },
    ],
    rows: [
      {
        label: 'Faculty who travel',
        text: 'Since 2006, the Global Educator Certificate has involved language study and travel to at least two different countries and cultures. It also involves sharing what was learned with the school. Faculty trips on the Global Map include: Uruguay · South Korea · Switzerland · Israel · Italy and Central Europe · Germany · England (Oxford) · Wales · Morocco · Japan · Thailand · Iceland',
      },
      {
        label: 'Also a member of',
        text: 'The Institute for Global Learning. Upper School students can also take part in Global Online Academy.',
      },
    ],
    sources: [
      { label: 'providenceday.org — Global Education', url: GE },
      { label: 'providenceday.org — Global Map', url: MAP },
      { label: 'providenceday.org — Why Providence Day (SAIS, certificate) (Wayback, May 2025)', url: ADM },
      { label: 'providenceday.org — Upper School Global Education', url: US },
      { label: 'Upper School Global Education (Wayback, Apr 2026 — Big Builds)', url: US_WAYBACK },
      { label: 'providenceday.org — Global Studies Diploma (speakers)', url: GSD },
      { label: 'roundsquare.org — 57th RSIC, Dubai', url: RS_DUBAI },
    ],
  },

  /* ----------------------------------------------------------- signing up -- */
  signup: {
    headline:
      'Registration for the summer 2027 trips ran from October 16 to November 2, with a virtual information session in between. GSD students meet through the year.',
    intro: {
      strong:
        'Registration for global trips opened October 16, 2026, and closed November 2, when the nonrefundable deposit and any financial aid application were also due.',
      muted:
        'The first two trip events were on the school\'s Global Education calendar; the other deadlines come from the 2027 trip pages, which were online until registration closed. Global trips are for Middle and Upper School students; the GSD events are for Upper School students in the program, who typically begin it in 9th grade. Of the four published 2027 trips, Japan, Iceland and France are for students in grades 9–11 when they register, and Switzerland is for grades 6–8. A nonrefundable deposit is due at registration, and the balance can be paid in full or in two installments. Japan and Iceland take 10 to 16 students, Switzerland 10 to 14 and France 8 to 14, with a waitlist after that. Limited financial aid is available toward one global trip during a student\'s time at Providence Day.',
    },
    groups: [
      {
        title: 'Global Trips',
        note: '2026–27',
        events: [
          {
            when: 'October 16, 2026 · All day',
            name: 'Global Trip Registration Opens',
            audience: 'Middle & Upper School · grades 6–11',
          },
          {
            when: 'October 22, 2026 · 6:30–7:00 PM',
            name: 'Global Trips Virtual Information Session',
            detail: 'Online, via Google Meet',
            audience: 'Middle & Upper School · grades 6–11',
          },
          {
            when: 'November 2, 2026',
            name: 'Registration, nonrefundable deposit and financial aid application due',
            audience: 'Middle & Upper School · grades 6–11',
          },
          {
            when: 'November 13, 2026',
            name: 'Financial aid award letters sent',
            audience: 'Middle & Upper School · grades 6–11',
          },
          {
            when: 'November 16, 2026',
            name: 'Financial aid award decisions due',
            audience: 'Middle & Upper School · grades 6–11',
          },
          {
            when: 'November 19, 2026',
            name: 'Trip status letters sent to families',
            audience: 'Middle & Upper School · grades 6–11',
          },
          {
            when: 'December 1, 2026',
            name: 'First payment due',
            audience: 'Middle & Upper School · grades 6–11',
          },
          {
            when: 'January 25, 2027',
            name: 'PDS travel forms due',
            audience: 'Middle & Upper School · grades 6–11',
          },
          {
            when: 'February 1, 2027',
            name: 'Second payment due',
            audience: 'Middle & Upper School · grades 6–11',
          },
        ],
      },
      {
        title: 'GSD & Global Education',
        note: 'Global Education calendar, December 2026',
        events: [
          {
            when: 'December 1, 2026 · 10:25–10:45 AM',
            name: 'GSD Help Session',
            audience: 'Upper School · GSD students, grades 9–12',
          },
          {
            when: 'December 2, 2026 · 1:15–2:00 PM',
            name: 'GSD Student Leadership Board meeting',
            detail: 'The board meets every other Wednesday, 1:15–2:00 PM',
            audience: 'Upper School · GSD students, grades 9–12',
          },
          {
            when: 'December 3, 2026 · 3:00–4:00 PM',
            name: 'IGL Student Dialogue: "Pressure, Expectations & Stereotypes: Who Are We Supposed to Be?"',
          },
          {
            when: 'December 8, 2026 · 1:00–2:00 PM',
            name: 'Tastes of Togetherness',
          },
        ],
      },
    ],
    footnote: true,
    sources: [
      { label: 'providenceday.org — School calendar', url: CALENDAR },
      { label: 'providenceday.org — Global Studies Diploma (Student Leadership Board)', url: GSD },
      { label: 'providenceday.org — Japan trip, 2027 (page taken down after registration closed; transcribed 2026-10-12)' },
      { label: 'providenceday.org — Iceland trip, 2027 (Wayback, Oct 2026)', url: TRIP_ICELAND_27 },
      { label: 'providenceday.org — France trip, 2027 (Wayback, Oct 2026)', url: TRIP_FRANCE_27 },
      { label: 'providenceday.org — Switzerland trip, 2027 (page taken down after registration closed; transcribed 2026-10-18)' },
    ],
  },

  /* ---------------------------------------------- global community on campus -- */
  community: {
    headline:
      'Families from 73 countries of origin, five world languages, three of them from TK, and a parent-run series of cultural celebrations that drew record crowds.',
    intro: {
      strong: 'Providence Day reports 73 countries of family origin across its community,',
      muted:
        'including families who have relocated from other countries — and a weekend Chinese school has met on campus for 20 years.',
    },
    stats: [
      // VERIFY (dev note, 2026-12-03): /admissions and the Global Education page say
      // 73 "countries of family origin"; the EIB page says 72 "countries represented
      // on campus". The card follows the two pages that agree.
      { value: '73', label: 'countries of family origin', note: 'represented in the PD community' },
      { value: '500+', label: 'at the Diwali celebration', note: 'a record year for Cultural Connections' },
      { value: '2006', label: 'Charlotte Chinese Academy on campus', note: 'weekend classes for 20 years' },
    ],
    cells: [
      {
        name: 'Cultural Connections',
        text: 'A Parents\' Association series, run with the school\'s Office of Equity, Inclusion, and Belonging. In its record year, Hispanic Heritage Month drew 250+, Diwali 500+ and a first Shabbat dinner 350+, alongside Lunar New Year and Eid al-Fitr.',
      },
      {
        name: 'Charlotte Chinese Academy',
        text: 'A weekend Chinese language school with 200+ students in 19 classes has met on campus since 2006, and partners on the Lunar New Year celebration.',
      },
      {
        name: 'World languages',
        text: 'Mandarin Chinese, French and Spanish from TK; Latin and German join in Middle School. Upper School offers 38 language courses, including 5 APs, and 37 students earned the Seal of Biliteracy in 2024.',
      },
      {
        name: 'Families from abroad',
        text: 'A school podcast episode features PD mothers who moved to Charlotte from other countries. The Bhandari Mehta Endowment was established in 2020. It makes its awards first to students whose families are first- or second-generation immigrants to the US, or who are students of color.',
      },
      {
        name: 'Intercultural dialogue',
        text: 'Upper School students can earn the Institute for Global Learning\'s Intercultural Dialogue Facilitator Certificate. The first group completed it in 2025–26.',
      },
    ],
    sources: [
      { label: 'providenceday.org — Admissions (countries of family origin)', url: ADMISSIONS },
      { label: 'providenceday.org — Global Education (countries of family origin)', url: GE },
      { label: 'providenceday.org — Cultural Connections, 2026', url: N_CULTURE },
      { label: 'providenceday.org — Charlotte Chinese Academy partnership, 2026', url: N_CCA },
      { label: 'providenceday.org — Middle School Global Education (languages)', url: MS },
      { label: 'providenceday.org — Upper School (language courses)', url: UPPER },
      { label: 'providenceday.org — Seal of Biliteracy, 2024', url: N_BILITERACY },
      { label: 'providenceday.org — Podcast: From the Horse\'s Mouth', url: PODCAST },
      { label: 'providenceday.org — Endowment (Bhandari Mehta) (Wayback, May 2026)', url: ENDOW },
      { label: 'providenceday.org — IGL endorsement, 2026', url: N_IGL },
    ],
  },

  /* ------------------------------------------------- firsts & milestones -- */
  milestones: {
    headline:
      'Two decades of global firsts, from 2004\'s first signature programs to a 2026 endorsement shared by 11 schools worldwide.',
    intro: {
      strong: 'Providence Day dates its global programs to 2004 and its Global Studies Diploma to 2007,',
      muted: 'which the school calls the first in the nation. The milestones below come from the school.',
    },
    events: [
      {
        year: '2004',
        title: 'Global programs begin',
        text: 'Signature programs for students, faculty and parents, including trips abroad and exchanges.',
      },
      {
        year: '2006',
        title: 'Global Educator Certificate',
        text: 'Faculty and staff begin their own globally focused learning, with language study and travel.',
      },
      {
        year: '2006',
        title: 'Charlotte Chinese Academy',
        text: 'A weekend Chinese language school begins holding classes on campus.',
      },
      {
        year: '2007',
        title: 'The Global Studies Diploma',
        text: 'The first in the nation, per the school.',
      },
      {
        year: '2008',
        title: 'A faculty travel award',
        text: 'The Desoer Family Global Studies Faculty Award funds international travel by Upper School faculty for the certificate.',
      },
      {
        year: '2014',
        title: '27 certified teachers',
        text: 'Teachers who had earned the Global Educator Certificate, with 32 more in the program.',
      },
      {
        year: '2018',
        title: 'An endowment for Global Education',
        text: 'The Bessant/Clay Endowment funds the Distinguished Global Scholar Award and the Global Education Department.',
      },
      {
        year: '2019',
        title: '"A national leader"',
        text: 'The Southern Association of Independent Schools accreditation committee\'s verdict on the program.',
      },
      {
        year: '2021',
        title: 'Global Ambassador',
        text: 'A distinction GSD students can earn at graduation.',
      },
      {
        year: '2026',
        title: 'Endorsed by the Institute for Global Learning',
        text: 'One of just 11 schools worldwide to receive the endorsement, per the school.',
      },
    ],
    sources: [
      { label: 'providenceday.org — Providence Day Magazine, Spring 2015 (p. 9)', url: MAG_SPRING_2015 },
      { label: 'providenceday.org — Global Education', url: GE },
      { label: 'providenceday.org — Charlotte Chinese Academy partnership, 2026', url: N_CCA },
      { label: 'providenceday.org — Global Studies Diploma', url: GSD },
      { label: 'providenceday.org — Endowment (Desoer, Bessant/Clay) (Wayback, May 2026)', url: ENDOW },
      { label: 'providenceday.org — Global Educator Certificate news, 2014', url: NEWS_2014 },
      { label: 'providenceday.org — Why Providence Day (SAIS) (Wayback, May 2025)', url: ADM },
      { label: 'Global Studies Diploma site — Alumni', url: GSD_ALUMNI },
      { label: 'providenceday.org — IGL endorsement, 2026', url: N_IGL },
    ],
  },

  /* --------------------------------------------- verdict & ask the school -- */
  verdict: {
    headline:
      "Where the program stands out, and eight questions the school's website doesn't answer yet — Middle School trips, aid, selection and safety.",
    standsOut: {
      summary:
        'Providence Day stands out for its credential (the GSD), its Round Square network and the breadth of its reciprocal exchanges.',
      points: [
        'A named second diploma, running since the mid-2000s, with published requirements',
        'Eight exchange partners, with the length of each stay and who hosted whom listed year by year',
        'Round Square conferences on four continents abroad in four years',
        'Global learning in every division, TK to 12, with an 11-year language path',
      ],
    },
    ask: [
      {
        topic: 'Middle School trips.',
        question:
          'Switzerland is the only Middle School trip published for summer 2027. Are other Middle School trips or a Middle School Round Square conference planned for 2026–27?',
      },
      {
        topic: 'Aid.',
        question:
          'Trip aid is limited and covers one global trip per student. How much does a typical award cover, and do the two endowed funds listed under "Financial Assistance Beyond Tuition" (Murdock, Latchwood), or the Bhandari Mehta Endowment listed under "Diversity Funds", contribute?',
      },
      {
        topic: 'Jordan.',
        question:
          'How are students selected for the Daher-funded Jordan trip? Which grades are eligible, when does it happen, and is it fully funded?',
      },
      {
        topic: 'Selection.',
        question:
          'Registrations go to a Global Education Travel Committee for review. When a trip is oversubscribed, how are places decided? How are Round Square delegates chosen?',
      },
      {
        topic: 'Safety.',
        question:
          'Each 2027 trip has two PD study tour leaders, travel partner Envoys, and emergency medical and evacuation insurance. What are the emergency protocols? And who manages medical needs on the trip?',
      },
      {
        topic: 'Exchanges.',
        question: 'How do families apply for Round Square exchanges? Are host families required to host in return?',
      },
      {
        topic: 'GSD.',
        question: 'Does one trip satisfy the travel requirement? Is there a GSD-specific travel subsidy?',
      },
      {
        topic: 'Scale.',
        question: 'How many students travel abroad each year, and what share of each grade does that represent?',
      },
    ],
    sources: [
      { label: 'providenceday.org — Global Education', url: GE },
      { label: 'providenceday.org — Global Map', url: MAP },
      { label: 'providenceday.org — Global Studies Diploma', url: GSD },
      { label: 'providenceday.org — Endowment (funds, Jordan) (Wayback, May 2026)', url: ENDOW },
      { label: 'providenceday.org — Strategic Framework', url: STRATEGY },
      { label: 'providenceday.org — Japan trip, 2027 (page taken down after registration closed; transcribed 2026-10-12)' },
      { label: 'providenceday.org — Iceland trip, 2027 (Wayback, Oct 2026)', url: TRIP_ICELAND_27 },
      { label: 'providenceday.org — France trip, 2027 (Wayback, Oct 2026)', url: TRIP_FRANCE_27 },
      { label: 'providenceday.org — Switzerland trip, 2027 (page taken down after registration closed; transcribed 2026-10-18)' },
    ],
  },
}
