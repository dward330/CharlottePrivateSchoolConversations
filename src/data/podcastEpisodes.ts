/**
 * The *Charlotte Private School Conversations* episode table — the single source
 * of truth behind every podcast deep-dive strip on a school page.
 *
 * ONE ROW PER EPISODE, never a per-school copy. Most episodes cover three
 * schools at once (episode 1 covers Cannon, Providence Day and Charlotte Country
 * Day), so a single row lights up the same research area on three pages. Adding
 * a school to `schools[]` is how an episode reaches another page; the title is
 * never reworded per school.
 *
 * Hand-maintained, like `brands.ts` and `clubClusters.ts` — this is metadata
 * about the show, not research about a school, so it is deliberately outside
 * `src/content/**` and the ingest pipeline.
 *
 * `scripts/check_podcast_episodes.mjs` (`npm run check:podcast`) validates every
 * school and research-area slug against `schools.json`. That guard matters
 * because the failure mode is otherwise invisible: a row naming a slug that
 * doesn't exist simply renders nothing, exactly like the "no episode" case.
 *
 * Titles are NOT translated. They are identifiers a listener matches against
 * Spotify and Apple, where the episode exists only in English — the same rule
 * that keeps `AP Calculus BC` and `Upper School` in English. Only the chrome
 * around them goes through i18next.
 */

export type PodcastEpisode = {
  /** Episode number in the show, 1–50. */
  id: number
  /**
   * The condensed form, shown in the popover's episode list. The published
   * titles run 90+ characters and wrap to three lines inside a 380px popover;
   * these are the design mock's own shortened forms. `fullTitle` keeps the
   * published wording for traceability back to the feed.
   */
  title: string
  /** The title exactly as published in the feed. Shown as the single-episode subline. */
  fullTitle: string
  spotifyUrl: string
  appleUrl: string
  /** School slugs from `schools.json` that this episode covers. */
  schools: string[]
  /** Topic slug from `schools.json`, or null for an episode that maps to no research area. */
  researchArea: string | null
}

export const SHOW_SPOTIFY_URL = 'https://open.spotify.com/show/31HWltz40P18VaObYhmtld'
export const SHOW_APPLE_URL =
  'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555'

/**
 * All 32 Season 1 episodes plus the Season 2 episodes (33–50), in id order.
 *
 * The mapping comes from each episode's own title and description in the show's
 * episode guide — every one names the schools it covers explicitly, so nothing
 * here is inferred. Episode 5 (Affordability) covers all six schools; the
 * athletics episodes (14–19) and the college-support episodes (26–31) are one
 * school each. The two Summer Camp episodes (10 and 11) map to the
 * `summer-programs` area added in 2026 and now render in that section's strip;
 * before it existed they surfaced through the page-level entry point. Episode 32,
 * the Season 1 finale, is the only episode that maps to no research area — the
 * Season 2 premiere (33) maps to `sports`.
 */
export const EPISODES: PodcastEpisode[] = [
  {
    id: 1,
    title: 'STEM at Cannon, Providence Day and Charlotte Country Day',
    // Published: "Career-Focused Pathways - STEM at Cannon School, Providence Day School, and Charlotte Country Day School"
    fullTitle:
      'Career-Focused Pathways - STEM at Cannon School, Providence Day School, and Charlotte Country Day School',
    spotifyUrl: 'https://open.spotify.com/episode/1DYlsybeAS2gei8wDgVOI7',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000761912600',
    schools: ['cannon', 'providence-day', 'charlotte-country-day'],
    researchArea: 'course-offerings',
  },
  {
    id: 2,
    title: 'STEM at Davidson Day, Charlotte Christian and Charlotte Latin',
    // Published: "Career-Focused Pathways - STEM at Davidson Day School, Charlotte Christian School, and Charlotte Latin School"
    fullTitle:
      'Career-Focused Pathways - STEM at Davidson Day School, Charlotte Christian School, and Charlotte Latin School',
    spotifyUrl: 'https://open.spotify.com/episode/5s9UeXKJpfwwnJR0ZPkp7T',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000762022019',
    schools: ['davidson-day', 'charlotte-christian', 'charlotte-latin'],
    researchArea: 'course-offerings',
  },
  {
    id: 3,
    title: 'Pre-Law and Public Safety at Cannon, Providence Day and Charlotte Country Day',
    // Published: "Career-Focused Pathways - Pre-Law and Public Safety at Cannon School, Providence Day School, and Charlotte Country Day School"
    fullTitle:
      'Career-Focused Pathways - Pre-Law and Public Safety at Cannon School, Providence Day School, and Charlotte Country Day School',
    spotifyUrl: 'https://open.spotify.com/episode/1paprw7bqb0TWPu0LdoAbR',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000762193183',
    schools: ['cannon', 'providence-day', 'charlotte-country-day'],
    researchArea: 'course-offerings',
  },
  {
    id: 4,
    title: 'Pre-Law and Public Safety at Davidson Day, Charlotte Christian and Charlotte Latin',
    // Published: "Career-Focused Pathways - Pre-Law and Public Safety at Davidson Day School, Charlotte Christian School, and Charlotte Latin School"
    fullTitle:
      'Career-Focused Pathways - Pre-Law and Public Safety at Davidson Day School, Charlotte Christian School, and Charlotte Latin School',
    spotifyUrl: 'https://open.spotify.com/episode/6TooPU6mzKrRjzwjAKgfgm',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000762200164',
    schools: ['davidson-day', 'charlotte-christian', 'charlotte-latin'],
    researchArea: 'course-offerings',
  },
  {
    id: 5,
    // The one episode that covers every school — it renders on the Financial Aid
    // & Tuition section of all six pages.
    title: 'Affordability — The Financial Aid Roadmap',
    // Published: "Affordability — The Financial Aid Roadmap: Overcoming W-2 Self-Rejection"
    fullTitle: 'Affordability — The Financial Aid Roadmap: Overcoming W-2 Self-Rejection',
    spotifyUrl: 'https://open.spotify.com/episode/6xEhZcQlpVjovwGvVfgsik',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000762236466',
    schools: [
      'cannon',
      'charlotte-christian',
      'charlotte-country-day',
      'charlotte-latin',
      'davidson-day',
      'providence-day',
    ],
    researchArea: 'financial-aid-tuition',
  },
  {
    id: 6,
    title: 'Entrepreneurship and Finance at Cannon, Providence Day and Charlotte Country Day',
    // Published: "Entrepreneurship and Finance at Cannon School, Providence Day School, and Charlotte Country Day School"
    fullTitle:
      'Entrepreneurship and Finance at Cannon School, Providence Day School, and Charlotte Country Day School',
    spotifyUrl: 'https://open.spotify.com/episode/2Y7TQ9dNB2uIoNkaWeEnWi',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000763055920',
    schools: ['cannon', 'providence-day', 'charlotte-country-day'],
    researchArea: 'course-offerings',
  },
  {
    id: 7,
    title: 'Entrepreneurship and Finance at Davidson Day, Charlotte Christian and Charlotte Latin',
    // Published: "Entrepreneurship and Finance at Davidson Day School, Charlotte Christian School, and Charlotte Latin School"
    fullTitle:
      'Entrepreneurship and Finance at Davidson Day School, Charlotte Christian School, and Charlotte Latin School',
    spotifyUrl: 'https://open.spotify.com/episode/0TmbWLhKQifRB2wRcgx4qU',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000763246520',
    schools: ['davidson-day', 'charlotte-christian', 'charlotte-latin'],
    researchArea: 'course-offerings',
  },
  {
    id: 8,
    title: 'The Arts at Cannon, Providence Day and Charlotte Country Day',
    // Published: "The Arts at Cannon School, Providence Day School, and Charlotte Country Day School"
    fullTitle:
      'The Arts at Cannon School, Providence Day School, and Charlotte Country Day School',
    spotifyUrl: 'https://open.spotify.com/episode/55t4lSo6jJhcjSsB6nqaNB',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000763362891',
    schools: ['cannon', 'providence-day', 'charlotte-country-day'],
    researchArea: 'the-arts',
  },
  {
    id: 9,
    title: 'The Arts at Davidson Day, Charlotte Christian and Charlotte Latin',
    // Published: "The Arts at Davidson Day School, Charlotte Christian School, and Charlotte Latin School"
    fullTitle:
      'The Arts at Davidson Day School, Charlotte Christian School, and Charlotte Latin School',
    spotifyUrl: 'https://open.spotify.com/episode/4KZuAamktd407IKFnwcqov',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000763519353',
    schools: ['davidson-day', 'charlotte-christian', 'charlotte-latin'],
    researchArea: 'the-arts',
  },
  {
    id: 10,
    title: 'Summer Camp at Cannon, Providence Day and Charlotte Country Day',
    // Published: "Summer Camp at Cannon School, Providence Day School, and Charlotte Country Day School"
    fullTitle:
      'Summer Camp at Cannon School, Providence Day School, and Charlotte Country Day School',
    spotifyUrl: 'https://open.spotify.com/episode/6CLcHEHUh59RO1vIiREdeL',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000768206516',
    schools: ['cannon', 'providence-day', 'charlotte-country-day'],
    researchArea: 'summer-programs',
  },
  {
    id: 11,
    title: 'Summer Camp at Charlotte Latin, Charlotte Christian and Davidson Day',
    // Published: "Summer Camp at Charlotte Latin School, Charlotte Christian School, and Davidson Day School"
    fullTitle:
      'Summer Camp at Charlotte Latin School, Charlotte Christian School, and Davidson Day School',
    spotifyUrl: 'https://open.spotify.com/episode/1lXqGWuPxfDqyZrZT0vkF0',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000768494057',
    schools: ['charlotte-latin', 'charlotte-christian', 'davidson-day'],
    researchArea: 'summer-programs',
  },
  {
    id: 12,
    title: 'After School at Cannon, Providence Day and Charlotte Country Day',
    // Published: "After School at Cannon School, Providence Day School, and Charlotte Country Day School"
    fullTitle:
      'After School at Cannon School, Providence Day School, and Charlotte Country Day School',
    spotifyUrl: 'https://open.spotify.com/episode/4XKD6Jb0EcofyxmImxHgOU',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000771222516',
    schools: ['cannon', 'providence-day', 'charlotte-country-day'],
    researchArea: 'after-school',
  },
  {
    id: 13,
    // TWO schools only, not three — which is why Davidson Day's After School
    // section is the single (school × topic) cell in the 42-cell matrix with no
    // episode, and renders no strip at all.
    title: 'After School at Charlotte Latin and Charlotte Christian',
    // Published: "After School at Charlotte Latin School and Charlotte Christian School"
    fullTitle: 'After School at Charlotte Latin School and Charlotte Christian School',
    spotifyUrl: 'https://open.spotify.com/episode/637LBrcf09IPChYo41cjkS',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000771324716',
    schools: ['charlotte-latin', 'charlotte-christian'],
    researchArea: 'after-school',
  },
  {
    id: 14,
    title: 'The Athletics Machine: Unpacking Sports at Providence Day',
    // Published: "The Athletics Machine: Unpacking Sports at Providence Day School"
    fullTitle: 'The Athletics Machine: Unpacking Sports at Providence Day School',
    spotifyUrl: 'https://open.spotify.com/episode/3rfSC31LUAQdsE5F2ciwCQ',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000773261387',
    schools: ['providence-day'],
    researchArea: 'sports',
  },
  {
    id: 15,
    title: 'Inside the Cannon School Athletic Powerhouse',
    // Published: "Inside the Cannon School Athletic Powerhouse"
    fullTitle: 'Inside the Cannon School Athletic Powerhouse',
    spotifyUrl: 'https://open.spotify.com/episode/3n9oBJkrQTHzF4XxAKPE3L',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000773544343',
    schools: ['cannon'],
    researchArea: 'sports',
  },
  {
    id: 16,
    title: 'The Charlotte Christian School Athletic Blueprint',
    // Published: "The Charlotte Christian School Athletic Blueprint"
    fullTitle: 'The Charlotte Christian School Athletic Blueprint',
    spotifyUrl: 'https://open.spotify.com/episode/1cW9T5g9tTEdompgjVXVwF',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000773600308',
    schools: ['charlotte-christian'],
    researchArea: 'sports',
  },
  {
    id: 17,
    title: 'A Record Signing Class: Inside Charlotte Latin Athletics',
    // Published: "A Record Signing Class - Inside Charlotte Latin School Athletics - Class of 2026"
    fullTitle:
      'A Record Signing Class - Inside Charlotte Latin School Athletics - Class of 2026',
    spotifyUrl: 'https://open.spotify.com/episode/5hBPaE7z7WrHSByfelBsM9',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000773878450',
    schools: ['charlotte-latin'],
    researchArea: 'sports',
  },
  {
    id: 18,
    title: '72 Teams, One School: Inside the Charlotte Country Day Athletic Machine',
    // Published: "72 Teams, One School - Inside the Charlotte Country Day Athletic Machine"
    fullTitle: '72 Teams, One School - Inside the Charlotte Country Day Athletic Machine',
    spotifyUrl: 'https://open.spotify.com/episode/0KJQCoyczWTWE5BtuG8JUo',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000774082826',
    schools: ['charlotte-country-day'],
    researchArea: 'sports',
  },
  {
    id: 19,
    title: '15 Acres, 37 Team Championships: Inside Davidson Day Athletics',
    // Published: "15 Acres, 37 Team Championships - Inside Davidson Day Athletics"
    fullTitle: '15 Acres, 37 Team Championships - Inside Davidson Day Athletics',
    spotifyUrl: 'https://open.spotify.com/episode/11LWwOnmj2fM6PYjKzvdy6',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000774103204',
    schools: ['davidson-day'],
    researchArea: 'sports',
  },
  {
    id: 20,
    title: 'The Miniature City: Student Clubs and Activities at Charlotte Latin',
    // Published: "The Miniature City - Inside Student Clubs and Activities at Charlotte Latin"
    fullTitle: 'The Miniature City - Inside Student Clubs and Activities at Charlotte Latin',
    spotifyUrl: 'https://open.spotify.com/episode/0Gbm5MU1n6Vk6pyHail9lB',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000774202139',
    schools: ['charlotte-latin'],
    researchArea: 'student-clubs',
  },
  {
    id: 21,
    title: 'Mapping the 6 Student Club Pathways at Providence Day',
    // Published: "Mapping the 6 Student Club Pathways at Providence Day"
    fullTitle: 'Mapping the 6 Student Club Pathways at Providence Day',
    spotifyUrl: 'https://open.spotify.com/episode/4hLXLCNoddDHqo2VTpcEdv',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000774201993',
    schools: ['providence-day'],
    researchArea: 'student-clubs',
  },
  {
    id: 22,
    title: "Inside Cannon's Student Clubs: Councils, Competition & Community",
    // Published: "Inside Cannon's Student Clubs: Councils, Competition & Community"
    fullTitle: "Inside Cannon's Student Clubs: Councils, Competition & Community",
    spotifyUrl: 'https://open.spotify.com/episode/2Qhpvgr1odxQa7uf6ApsDt',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000774399513',
    schools: ['cannon'],
    researchArea: 'student-clubs',
  },
  {
    id: 23,
    title: "Beyond the Classroom: Charlotte Christian's Student Clubs & Leadership",
    // Published: "Beyond the Classroom: Charlotte Christian's Student Clubs & Leadership"
    fullTitle: "Beyond the Classroom: Charlotte Christian's Student Clubs & Leadership",
    spotifyUrl: 'https://open.spotify.com/episode/5s50bFyLMJ4q4E6n0A5SBJ',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000774474675',
    schools: ['charlotte-christian'],
    researchArea: 'student-clubs',
  },
  {
    id: 24,
    title: 'Charlotte Country Day Clubs: Model UN, Affinity Groups & Service at Scale',
    // Published: "Charlotte Country Day Clubs: Model UN, Affinity Groups & Service at Scale"
    fullTitle: 'Charlotte Country Day Clubs: Model UN, Affinity Groups & Service at Scale',
    spotifyUrl: 'https://open.spotify.com/episode/572loR9eFhuPem7XW0IqI7',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000774515879',
    schools: ['charlotte-country-day'],
    researchArea: 'student-clubs',
  },
  {
    id: 25,
    title: 'Davidson Day Clubs: AFAR Archaeology, Community Engagement & the Yearbook',
    // Published: "Davidson Day School Clubs: AFAR Archaeology, Community Engagement & an Award-Winning Yearbook"
    fullTitle:
      'Davidson Day School Clubs: AFAR Archaeology, Community Engagement & an Award-Winning Yearbook',
    spotifyUrl: 'https://open.spotify.com/episode/2WYp9EB2H7E34TbYTq5Ec4',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000774574203',
    schools: ['davidson-day'],
    researchArea: 'student-clubs',
  },
  {
    id: 26,
    title: "Inside Charlotte Latin's College Counseling & Admissions Support",
    // Published: "Inside Charlotte Latin's College Counseling & Admissions Support"
    fullTitle: "Inside Charlotte Latin's College Counseling & Admissions Support",
    spotifyUrl: 'https://open.spotify.com/episode/4x9ogDOJAAun0q4cFt8CTO',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000774956930',
    schools: ['charlotte-latin'],
    researchArea: 'college-support',
  },
  {
    id: 27,
    title: 'Charlotte Country Day College Support: Counseling, Rigor, and Where Graduates Go',
    // Published: "Charlotte Country Day College Support: Counseling, Rigor, and Where Graduates Go"
    fullTitle:
      'Charlotte Country Day College Support: Counseling, Rigor, and Where Graduates Go',
    spotifyUrl: 'https://open.spotify.com/episode/5TKs5aBEj9WnSByXWyxT1b',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000775158996',
    schools: ['charlotte-country-day'],
    researchArea: 'college-support',
  },
  {
    id: 28,
    title: "Charlotte Christian: A Parent's Guide to College Counseling & Placement",
    // Published: "Charlotte Christian School — A Parent's Guide to College Counseling & Placement"
    fullTitle:
      "Charlotte Christian School — A Parent's Guide to College Counseling & Placement",
    spotifyUrl: 'https://open.spotify.com/episode/4Km1dY87fB0mzQ3LUlrNuM',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000775174520',
    schools: ['charlotte-christian'],
    researchArea: 'college-support',
  },
  {
    id: 29,
    title: 'How Providence Day Gets Kids to College: The Counseling Engine',
    // Published: "How Providence Day Gets Kids to College: The Counseling Engine, the Data, and the Honest Questions"
    fullTitle:
      'How Providence Day Gets Kids to College: The Counseling Engine, the Data, and the Honest Questions',
    spotifyUrl: 'https://open.spotify.com/episode/5bylC8vqhLtDeZHU5VPBzf',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000775333836',
    schools: ['providence-day'],
    researchArea: 'college-support',
  },
  {
    id: 30,
    title: 'Inside Cannon School College Support: Counseling, Rigor, and Where Grads Go',
    // Published: "Inside Cannon School College Support: Counseling, Rigor, and Where Grads Go"
    fullTitle: 'Inside Cannon School College Support: Counseling, Rigor, and Where Grads Go',
    spotifyUrl: 'https://open.spotify.com/episode/72H3Ri84VULjargDfzgcy3',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000775470657',
    schools: ['cannon'],
    researchArea: 'college-support',
  },
  {
    id: 31,
    title: 'Inside Davidson Day College Support: Counseling, Research Hooks & Where Grads Land',
    // Published: "Inside Davidson Day College Support - Counseling, Research Hooks & Where Grads Land"
    fullTitle:
      'Inside Davidson Day College Support - Counseling, Research Hooks & Where Grads Land',
    spotifyUrl: 'https://open.spotify.com/episode/2YaUcxdMnKHHGUYjJRGtI6',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000775513880',
    schools: ['davidson-day'],
    researchArea: 'college-support',
  },
  {
    id: 32,
    // The finale recaps the whole season, so it covers every school and maps to
    // no single research area — it reaches all six pages through the page-level
    // entry point.
    title: 'Season 1 Finale — The Full Recap',
    // Published: "Season 1 Finale - Charlotte Private School Conversations - The Full Recap"
    fullTitle: 'Season 1 Finale - Charlotte Private School Conversations - The Full Recap',
    spotifyUrl: 'https://open.spotify.com/episode/2WgBu84Sthm8sDiWYrrgWz',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000775782107',
    schools: [
      'cannon',
      'charlotte-christian',
      'charlotte-country-day',
      'charlotte-latin',
      'davidson-day',
      'providence-day',
    ],
    researchArea: null,
  },
  {
    id: 33,
    // The Season 2 premiere. The show numbers it Season 2 Episode 1; `id` is
    // the show-wide sequence, which `check:podcast` requires to be contiguous
    // and `episodesFor` sorts by.
    title: 'Charlotte Christian: The New Saleh Athletic Center Takes Shape',
    // Published: "Charlotte Christian School - The New Saleh Athletic Center Takes Shape (Season 2 Premiere)"
    fullTitle:
      'Charlotte Christian School - The New Saleh Athletic Center Takes Shape (Season 2 Premiere)',
    spotifyUrl: 'https://open.spotify.com/episode/6TLyGudcsLUiE7tLcCIgSG',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000787925116',
    schools: ['charlotte-christian'],
    researchArea: 'sports',
  },
  {
    id: 34,
    // Season 2. The first episode produced by `/admissions-episode`, whose
    // report is verified against the school's OWN live admissions pages before
    // the PDF is built.
    title: 'Charlotte Latin: How to Apply',
    // Published: "Charlotte Latin - Admissions - How to Apply (For Fall 2027 Entry)"
    fullTitle: 'Charlotte Latin - Admissions - How to Apply (For Fall 2027 Entry)',
    spotifyUrl: 'https://open.spotify.com/episode/5rXvH1a7XwAoEVJBUmwFKk',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000788198996',
    schools: ['charlotte-latin'],
    researchArea: 'admissions',
  },
  {
    id: 35,
    // Season 2. The second `/admissions-episode` production, and the second to
    // map to `admissions` — so Country Day's Admissions section gains a Listen
    // strip where it previously had none.
    title: 'Charlotte Country Day: How to Apply',
    // Published: "Charlotte Country Day School - Admissions - How to Apply (For Fall 2027 Entry)"
    fullTitle:
      'Charlotte Country Day School - Admissions - How to Apply (For Fall 2027 Entry)',
    spotifyUrl: 'https://open.spotify.com/episode/1afbNhrshWBa1BNspwIh0Z',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000788488533',
    schools: ['charlotte-country-day'],
    researchArea: 'admissions',
  },
  {
    id: 36,
    // Season 2 (the show numbers it S2 E4). The third `/admissions-episode`
    // production and the third to map to `admissions`.
    //
    // FIRST episode generated after the prompt fix in PR #297. The prior take
    // flattened the PDF's hedged Clarity line into an unconditional IRS-verification
    // promise; this one keeps the hedge and the school-configures-it caveat, and
    // additionally lands the ISEE level rule and rolling review. Both takes were
    // built from the same PDF — only the prompt changed.
    title: 'Providence Day: How to Apply',
    // Published: "Providence Day School - Admissions - How to Apply (For Fall 2027 Entry)"
    fullTitle:
      'Providence Day School - Admissions - How to Apply (For Fall 2027 Entry)',
    spotifyUrl: 'https://open.spotify.com/episode/4vdp2eJyQI0uQzy6XpITSu',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000788979044',
    schools: ['providence-day'],
    researchArea: 'admissions',
  },
  {
    id: 37,
    // The fourth `/admissions-episode` production and the fourth to map to
    // `admissions`.
    //
    // SECOND take. The first flattened two of the PDF's silences into claims:
    // that it states aid does not affect the admissions decision, and that it
    // names no Spanish-speaking contact. The PDF says neither — and neither was
    // the model going off-source. PROMPT_TEMPLATE asked for both behind an
    // "if named" / "where the PDF says so" conditional that got dropped (PR
    // #300 made them unconditional). This take instead says the document is
    // silent on aid and draws no conclusion, and it keeps the absences the PDF
    // DOES name (no separate Grade 1 A Closer Look, nothing describing the
    // questionnaire as a faith questionnaire). Same PDF both times.
    //
    // FIRST episode whose report was built from live-site overrides rather than
    // shipped data alone: the school moved aid off SSS by NAIS to Clarity and
    // now publishes the deadlines src/data records as unpublished. The episode
    // is therefore AHEAD of the app until that data change lands.
    title: 'Charlotte Christian: How to Apply',
    // Published: "Charlotte Christian School - Admissions - How to Apply (For Fall 2027 Entry)"
    fullTitle:
      'Charlotte Christian School - Admissions - How to Apply (For Fall 2027 Entry)',
    spotifyUrl: 'https://open.spotify.com/episode/5OgiZcHIydywcmddj1oF4k',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000789889667',
    schools: ['charlotte-christian'],
    researchArea: 'admissions',
  },
  {
    id: 38,
    // The fifth `/admissions-episode` production and the fifth to map to
    // `admissions` — Covenant Day's first episode, so its Admissions section
    // gains a Listen strip where it previously had none.
    title: 'Covenant Day: How to Apply',
    // Published: "Covenant Day School - Admissions - How to Apply (For Fall 2027 Entry)"
    fullTitle:
      'Covenant Day School - Admissions - How to Apply (For Fall 2027 Entry)',
    spotifyUrl: 'https://open.spotify.com/episode/1fNQS33RMq2CYxko7KAkvv',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000793129231',
    schools: ['covenant-day'],
    researchArea: 'admissions',
  },
  {
    id: 39,
    // The sixth `/admissions-episode` production and the sixth to map to
    // `admissions` — Hickory Grove's first episode, so its Admissions section
    // gains a Listen strip. Take 5 of the v4 prompt (2026-10-05).
    title: 'Hickory Grove Christian: How to Apply',
    // Published: "Hickory Grove Christian School - Admissions - How to Apply (For Fall 2027 Entry)"
    fullTitle:
      'Hickory Grove Christian School - Admissions - How to Apply (For Fall 2027 Entry)',
    spotifyUrl: 'https://open.spotify.com/episode/2F3UEhjtO91CFyu05NDM7W',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000793352678',
    schools: ['hickory-grove-christian'],
    researchArea: 'admissions',
  },
  {
    id: 40,
    // The first research-area deep dive written by hand rather than through
    // `/admissions-episode`, and the first to map to `international-travel`
    // (displayed as Global Exposure) — it gives Providence Day's Global
    // Exposure section its Listen strip. Take 2 of the v3 prompt; the first
    // take invented a "hosting covers it if you can't afford travel" claim.
    title: 'Providence Day: Global Exposure',
    // Published: "Providence Day: Global Exposure — Trips, Exchanges & the Global Studies Diploma"
    fullTitle:
      'Providence Day: Global Exposure — Trips, Exchanges & the Global Studies Diploma',
    spotifyUrl: 'https://open.spotify.com/episode/1W1nwBzsqGFaTrIGUyBx8A',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000796003539',
    schools: ['providence-day'],
    researchArea: 'international-travel',
  },
  {
    id: 41,
    // The second hand-written Global Exposure deep dive (after episode 40,
    // Providence Day), giving Charlotte Country Day's Global Exposure section
    // its Listen strip. Built from the v2 prompt; the v1 take said "23 Model
    // UN wins" where the 23 is across three competitions combined.
    title: 'Charlotte Country Day: Global Exposure',
    // Published: "Charlotte Country Day - Global Exposure - Trips, Sister Schools and a World on Campus"
    fullTitle:
      'Charlotte Country Day - Global Exposure - Trips, Sister Schools and a World on Campus',
    spotifyUrl: 'https://open.spotify.com/episode/0pkM6Is7dV8PrOUBlb60d8',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000796645045',
    schools: ['charlotte-country-day'],
    researchArea: 'international-travel',
  },
  {
    id: 42,
    // The third hand-written Global Exposure deep dive (after 40, Providence
    // Day, and 41, Charlotte Country Day), giving Charlotte Latin's Global
    // Exposure section its Listen strip.
    title: 'Charlotte Latin: Global Exposure',
    // Published: "Charlotte Latin: Global Exposure — Sister Schools, Summer Travel and School Year Abroad"
    fullTitle:
      'Charlotte Latin: Global Exposure — Sister Schools, Summer Travel and School Year Abroad',
    spotifyUrl: 'https://open.spotify.com/episode/4PUzj2VJKXygIwhepVII81',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000797059237',
    schools: ['charlotte-latin'],
    researchArea: 'international-travel',
  },
  {
    id: 43,
    // The first `/learning-support-episode` production and the first episode
    // to map to `learning-support`, giving Cannon's Learning Support & Student
    // Services section its Listen strip. Take 2 of the v2 prompt was judged
    // publishable; take 1 spoke a crisis-line number and called OT/PT
    // "outsourced".
    title: 'Cannon: Learning Support',
    // Published: "Cannon School: Learning Support and Student Services"
    fullTitle: 'Cannon School: Learning Support and Student Services',
    spotifyUrl: 'https://open.spotify.com/episode/4ErtZ1ZQCX8eWIavo5trPi',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000798155746',
    schools: ['cannon'],
    researchArea: 'learning-support',
  },
  {
    id: 44,
    // The second `/learning-support-episode` production, giving Charlotte
    // Country Day's Learning Support & Student Services section its Listen
    // strip. Six takes were judged re-do before take 7 of the v6 prompt, whose
    // content was the cleanest of the run.
    title: 'Charlotte Country Day: Learning Support',
    // Published: "Charlotte Country Day - Learning Support - Two Doors In, Per-Session Support and Therapy on Campus"
    fullTitle:
      'Charlotte Country Day - Learning Support - Two Doors In, Per-Session Support and Therapy on Campus',
    spotifyUrl: 'https://open.spotify.com/episode/1PC0EZAAOmCE1TzvNw6Iar',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000798499679',
    schools: ['charlotte-country-day'],
    researchArea: 'learning-support',
  },
  {
    id: 45,
    // The third `/learning-support-episode` production, giving Davidson Day's
    // Learning Support & Student Services section its Listen strip.
    title: 'Davidson Day: Learning Support',
    // Published: "Davidson Day - Learning Support - One Request Form, a 13-Person Center and Therapy on Campus"
    fullTitle:
      'Davidson Day - Learning Support - One Request Form, a 13-Person Center and Therapy on Campus',
    spotifyUrl: 'https://open.spotify.com/episode/1Th5lDxzBAG2DnLc0jb5YT',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000799798853',
    schools: ['davidson-day'],
    researchArea: 'learning-support',
  },
  {
    id: 46,
    // The first `/cup-episode` production: one Wells Fargo Cup division, so the
    // row reaches all seven NCISAA 4A roster schools' Sports sections. Take 2
    // of the v2 prompt, which dropped take 1's invented cold open.
    title: 'NCISAA 4A: Wells Fargo Cup 2025–26',
    // Published: "Wells Fargo Cup 2025-2026 - NCISAA 4A - Decided by 2.5 Points"
    fullTitle: 'Wells Fargo Cup 2025-2026 - NCISAA 4A - Decided by 2.5 Points',
    spotifyUrl: 'https://open.spotify.com/episode/3kqRzte0yJWAWGdrWmqw1w',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000800260112',
    schools: [
      'providence-day',
      'charlotte-latin',
      'charlotte-country-day',
      'cannon',
      'charlotte-christian',
      'covenant-day',
      'carmel-christian',
    ],
    researchArea: 'sports',
  },
  {
    id: 47,
    // A one-off High School Placement episode (user, 2026-11-15/16), one per
    // K-8 school; Trinity Episcopal's follows. Take 4 of the v6 prompt: every
    // class's destinations with counts and the national boarding ranks (#501).
    title: 'Charlotte Prep: High School Placement',
    // Published: "Charlotte Preparatory School - High School Placement - 97% Into a Top-Two Choice: How They Get There and Where Every Class Lands"
    fullTitle:
      'Charlotte Preparatory School - High School Placement - 97% Into a Top-Two Choice: How They Get There and Where Every Class Lands',
    spotifyUrl: 'https://open.spotify.com/episode/2UqeCSLmXIgKzfx8EotGxN',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000802309695',
    schools: ['charlotte-prep'],
    researchArea: 'high-school-placement',
  },
  {
    id: 48,
    // Trinity Episcopal's High School Placement episode, the second of the pair
    // (user, 2026-11-15). Take 7 of the v8 prompt: the K-8 case, the two
    // counselors, the alumni panel's advice, the Class of 2026 and the list
    // since 2004 with the national boarding ranks (#501).
    title: 'Trinity Episcopal: High School Placement',
    // Published: "Trinity Episcopal School - High School Placement - Nine Years to Choose, and Where Graduates Go"
    fullTitle:
      'Trinity Episcopal School - High School Placement - Nine Years to Choose, and Where Graduates Go',
    spotifyUrl: 'https://open.spotify.com/episode/7wg5WkRVVllcs3EiuSiKdx',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000804236106',
    schools: ['trinity-episcopal'],
    researchArea: 'high-school-placement',
  },
  {
    id: 49,
    // The eleven-school NC public university admit-rate episode (user, 2026-12-04):
    // every high school's Fall 2026 admit rate, with counts, at the Top 6, the
    // five-falls-together check, who enrolled and each school's hardest university.
    // Take 6 of the v6 prompt, with one sentence cut from the audio.
    title: '11 Schools: NC Public University Admit Rates',
    // Published: "11 Private High Schools - College Support - Your School's Real Admission Rate (Fall 2026) at UNC-Chapel Hill, NC State and Other Top NC Public Universities"
    fullTitle:
      "11 Private High Schools - College Support - Your School's Real Admission Rate (Fall 2026) at UNC-Chapel Hill, NC State and Other Top NC Public Universities",
    spotifyUrl: 'https://open.spotify.com/episode/2ZytxQ7KHXWOgowsso6V9M',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000805819734',
    schools: [
      'providence-day',
      'charlotte-country-day',
      'charlotte-latin',
      'charlotte-catholic',
      'cannon',
      'covenant-day',
      'hickory-grove-christian',
      'charlotte-christian',
      'carmel-christian',
      'davidson-day',
      'gaston-day',
    ],
    researchArea: 'college-support',
  },
  {
    id: 50,
    // The first Transportation & Carpool episode, on the six schools that had the
    // area when it was made. SouthLake Christian joined the area later, and the
    // episode does not cover it.
    title: '6 Schools: Buses, Times and Costs',
    // Published: "School Buses - Which Neighborhoods Get a Bus, What Time, and What It Costs (2026–27) - 6 Charlotte Private Schools"
    fullTitle:
      'School Buses - Which Neighborhoods Get a Bus, What Time, and What It Costs (2026–27) - 6 Charlotte Private Schools',
    spotifyUrl: 'https://open.spotify.com/episode/3qgKfawP9jBeFU7gffu4vn',
    appleUrl:
      'https://podcasts.apple.com/us/podcast/charlotte-private-school-conversations/id1894103555?i=1000809622710',
    schools: [
      'cannon',
      'charlotte-catholic',
      'charlotte-country-day',
      'charlotte-latin',
      'gaston-day',
      'providence-day',
    ],
    researchArea: 'transportation',
  },
]

/**
 * Episodes covering `school` that map to research area `area`, **newest first**.
 *
 * Sorted by descending `id`, which is descending release date: `check:podcast`
 * requires ids contiguous from 1 and the table is maintained in release order,
 * so the two orderings cannot diverge. Newest-first is what a returning
 * listener wants — the episode they have not heard is at the top of the
 * popover list rather than buried under a season of back catalogue.
 */
export function episodesFor(school: string, area: string): PodcastEpisode[] {
  return EPISODES
    .filter((e) => e.schools.includes(school) && e.researchArea === area)
    .sort((a, b) => b.id - a.id)
}

/**
 * Episodes covering `school` that map to no research area — the page-level
 * "More episodes" entry point, **newest first**. Empty for a school with no
 * such episode, in which case the page-level line is omitted entirely.
 *
 * Same descending-`id` ordering as `episodesFor`, for the same reason. Only
 * episode 32 lands here today, so the order is not yet visible on any page —
 * it is set now so a second page-level episode sorts correctly on arrival.
 */
export function unmappedEpisodesFor(school: string): PodcastEpisode[] {
  return EPISODES
    .filter((e) => e.schools.includes(school) && e.researchArea === null)
    .sort((a, b) => b.id - a.id)
}
