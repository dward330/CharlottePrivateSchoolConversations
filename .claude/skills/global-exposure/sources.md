# Where each school publishes its trips, and how we read them

Read by `/global-exposure` in every mode, at Step 2. One entry per school: where its trips live,
how each page is read, where the next year of trips appears and when, and what went wrong last
time. Compiled on 2027-01-02 from the `Source URLs.md` records in
`source-material/international-travel/`, the header comments of the data files in
`src/data/internationalTravel/` and `survey.mjs --urls`. No page was opened that day.

**This file is a map, not evidence.** A link here may have moved and a year of trips may have been
replaced. The live site decides, every run. A run that finds a moved page, a new cycle or a new trap
updates the school's entry here, with the date.

**The dates below are last year's.** They say when to look, not when the next cycle opens.

## The channels, and how each is read

| Channel | How to read it | Schools |
|---|---|---|
| **A travel page that shows one cycle** | Chrome. The page overwrites itself each year, so save the text every visit. An earlier year survives only in an archive copy or a news story | Charlotte Country Day |
| **One page per trip** | Chrome. The pages are not linked from the main menu and come down after sign-up closes | Providence Day |
| **A school-run Google Site** | `curl` works. It counts as the school's own site | Charlotte Latin (trips, dates, sister schools), Providence Day (diploma) |
| **A yearly packet PDF** | `curl` the permalink, then `pdftotext -layout`. It lists trips **offered** | Charlotte Christian |
| **News stories and blogs** | Chrome. The date is in the `article:published` tag. They name students: record the trip, never the names | Cannon, Davidson Day, and every school for a past year |
| **Click-to-open tiles** (Finalsite) | Fetch `/fs/elements/<element id>?is_popup=true&post_id=<post id>&show_post=true` from a tab on the same site, or open the tile and read `textContent` | Providence Day (exchanges), Charlotte Country Day (history) |
| **An outside partner's own page** | `curl`. Only for a detail about that partner or its event, never for what the school does | Davidson Day (AFAR), Providence Day (Round Square) |
| **Archive copies** | `curl`. They may be printed for a past year, and never count toward a go / no-go | all six |

## Charlotte Country Day School

- **Site:** `charlottecountryday.org`. Read it in Chrome.
- **Where trips live.**
  - Upper School: <https://www.charlottecountryday.org/bucsnet/upper-school/global-experiences>.
  - Middle School: <https://www.charlottecountryday.org/bucsnet/middle-school/global-experiences>. The
    richest page in the area: grade, group size, selection and homestay for each trip.
  - Overview: <https://www.charlottecountryday.org/cd-education/international-studies>, with tabs
    ("Firsts", "Program Facts").
- **Also:** the history page's timeline tiles, each with its own address; the endowment page; the
  off-campus study page; the International Parents Group page; the school news board.
- **Next cycle.** Middle School trips were up by April (aid applications due April 20, 2026). Upper
  School opened with an August 24 assembly, took applications September 1–25 and registration
  October 2–16.
- **Gap.** Nothing is on record for 2024–25 and 2025–26. The Upper School page overwrites itself, and the
  only useful archive copy found was from March 2024. Three destinations for 2025–26 (France,
  Ecuador, South Korea) are unconfirmed leads, and the page asks the school about it. Look in the news
  board and the archive first.
- **Traps.** The old deep research said the Middle School page would not load. It loaded at once. The
  school's pages spell two partner schools two ways (Arequipa and China), date one first 1991 and
  1992, and make claimed IB "firsts" of different sizes: print the narrowest claim every page supports.

## Charlotte Latin School

- **Two sites, both the school's own.** `charlottelatin.org` needs Chrome. The Global Studies Google Site,
  `sites.google.com/charlottelatin.org/globalstudies`, answers `curl` and holds nearly everything.
- **Where trips live** (Google Site): `/travel-exchange/programs` and one page per program;
  `/travel-exchange/application`, `/travel-exchange/faqs`, `/travel-exchange/important-dates`;
  `/sister-schools`, `/sister-schools/2026-2027` and `/sister-schools/host-family-faqs`.
- **Overview:**
  <https://www.charlottelatin.org/about/community-belonging-global-education/global-education>. Its list
  of places is undated and mixes years: never turn it into a year's trips.
- **Also:** some trips have their own small Google Site, a blog written while the group was away. They
  are first-hand proof a trip ran, and full of names.
- **Next cycle.** Applications ran August 31 to October 2, 2026 (the South Africa trip to October 30),
  rosters by October 30, payments to March 31, and a second parent meeting on May 17, 2027. The sister-school
  page is named for its year, so look for `/sister-schools/2027-2028`.
- **Gap.** Nothing is on record for 2023–24. The 2025–26 list comes from an October 2025 archive copy of
  the application page.
- **Traps.** **Two different Québec trips**: a Middle School class trip, and an elective that runs every
  other year. Never merge them. New Mexico is a domestic trip and does not count as a country.

## Charlotte Christian School

- **Site:** `charlottechristian.com`. Read its pages in Chrome; its PDFs answer `curl`.
- **Where trips live.** The yearly **Winterim packet**, a PDF behind the permalink
  <https://www.charlottechristian.com/fs/resource-manager/view/ba353ab7-5279-4db7-bbf6-68f09cc3fc31>,
  linked from <https://www.charlottechristian.com/academics/upper-school>. The link can move on to the next
  year's file, so check the year on the cover.
- **Also look at** the parents' page, <https://www.charlottechristian.com/campus-life/parents>. It was the
  only page that linked the 2025 packet, which a first look had missed.
- **Next cycle.** Registration opened July 24 and ran to August 28, 2026.
- **Traps.**
  - A packet lists trips **offered**. It says final offerings depend on registration, so the ledger
    never says a trip ran.
  - Each old packet's file address stops working. Three of the four on record are archive copies.
    Save the new packet's address and text while it is up.
  - Puerto Rico and the Pacific Northwest trips are domestic, and are left out of the ledger.
  - The date the program was renamed from J-Term to Winterim is not published.
  - Faith & Spiritual Life and Clubs cite a packet too. A new one moves them.

## Providence Day School

- **Site:** `providenceday.org`, in Chrome. It was rebuilt in late 2026: the map of old and new
  addresses is in `source-material/news/providence-day/`.
- **Where trips live.**
  - <https://www.providenceday.org/the-pd-difference/global-education>, with a page each for Lower, Middle
    and Upper School, `/global-map`, `/global-studies-diploma` and `/pd-passport`.
  - **One page per trip**, `/<destination>-<year>-us` or `-ms`, which no menu links to. Look for them in
    October from the calendar, the division pages and the address listing.
  - The diploma's Google Site, `sites.google.com/providenceday.org/gsd-homepage`.
  - Exchanges sit in click-to-open tiles on the Upper School global page (element 34733, posts
    4486 to 4488 on 2026-11-22).
- **Next cycle.** Registration ran October 16 to November 2, 2026. Deadlines are on the trip pages, not
  the calendar.
- **Traps.**
  - **The trip pages came down once registration closed.** All four 2027 pages are gone. Iceland and France
    have an archive copy; Japan and Switzerland have none, so our record is the only text. Ask the
    user to save each new trip page while it is up.
  - **The year in the address is not the travel year.** `iceland-2026-us` was a 2027 trip.
  - The year the school joined Round Square is given three ways, and the diploma's start two ways.
  - Photo file names can carry a student's name. Rename the file on download.
  - `roundsquare.org` may support a detail about a conference, never that the school went.

## Cannon School

- **Site:** `cannonschool.org`, in Chrome.
- **Where trips live.** There is **no trip list**. Trips are known from news stories after they run.
  - Winterm: <https://www.cannonschool.org/academics/upper-school/winterm>, the week after winter break.
  - International Programs: <https://www.cannonschool.org/academics/international-programs>.
  - Stories sit under two board addresses: `/news-and-stories/in-the-news-details/~board/…` and
    `/cannon-school-news/details/~board/…`. Check both.
- **Also:** the Global Studies credits PDF (permalink `3bd2ca09-c697-4ae8-ac6c-4ff7cbe2836d`), the course
  catalog and the school profile. One year's profile is an image with no text.
- **Next cycle.** Winterm stories appear from late January. Stories about summer trips appeared in July (July 3, 2025
  and July 21, 2026). A trip can surface late: one from January 2026 was first named in a story dated August 25, 2026.
- **Gap.** The newest year on record is 2025–26, so Compare's "Trips abroad, 2026–27" is empty for Cannon.
- **Traps.** The certificate is the "Global Studies Certificate" on the program page and the "Global
  Education Certificate" in the catalog: the page uses the program's own name. The user chose a compact
  section on 2026-10-15, with no exchanges, sign-up, community or milestones card, because the school
  published nothing to fill them. The sister school in China is known from third parties only, so it is a lead.

## Davidson Day School

- **Site:** `davidsonday.org`, in Chrome.
- **Where trips live.**
  - The diploma: <https://www.davidsonday.org/academics/diploma-distinctions/global-studies>.
  - The blog, `/p/~board/all-blogs/post/…`. Fall posts announce the next summer's digs.
  - **The travel page is gone.** `/student-life/international-travel` is a 404. Archive copies from
    February and March 2026 hold it, and the two differ: only February lists the Middle School trip to
    Spain and France.
  - AFAR's project pages: `goafar.org/project-spain`, `/project-portugal`, `/belize-campus`.
- **Next cycle.** Summer 2027 digs were announced in the fall of 2026.
- **Gap.** Nothing is on record for 2024–25. That a 2025 season ran is only implied in a blog post.
- **Traps.**
  - AFAR's grade bands and group sizes are the **one third-party figure allowed on a trip row**, worded
    "per AFAR" (user, 2026-10-18). Its prices and dates never are.
  - AFAR is American Foreign Academic Research. Copy the name from a school page.
  - The Belize site changes: Cahal Pech before, Baking Pot for 2027.
  - The school profile and the school's other pages disagree on whether the diploma requires field work
    abroad, and on when the AFAR work in Belize began.

## Schools without the area

What our other records already hold about travel. **Every line is a lead**, from research done for
another area. Open the live page before counting any of it.

- **Carmel Christian:** Impact Week each year, and a mission trip ("local, stateside or abroad") in the
  high school graduation requirements. An International Student Program. **No trip abroad is
  named.** The places our records name are all in the United States (western North Carolina in 2024–25, and a
  Washington, D.C. week for 8th grade).
- **Charlotte Catholic:** `/departments/campus-ministry/mission-trips` names a Dominican Republic trip
  (spring 2027) and a domestic one to Kentucky (summer 2027), and says the international trip is back
  after a pause since COVID.
- **Charlotte Prep** (ends at grade 8): the 8th-grade trip to Washington, D.C. Nothing abroad on record.
- **Covenant Day:** an International Program with host families (`/admissions/international-program`),
  and an undated line naming past mission trips to Spain, Haiti, Belize and the Pine Ridge Reservation. No
  year was found.
- **Gaston Day:** `/international/` covers host families for international students and a Global Classroom
  Initiative with partner schools for grades 10 to 12. A joint program with a school in Shanghai. No
  student trip on record.
- **Hickory Grove Christian:** `/missions-and-service` describes a yearly senior mission trip to the
  Dominican Republic and a **Global Missions & Language Certificate** that needs at least one
  international mission trip. An International Student Program with host families. Of the eight, this
  school has the most on record.
- **SouthLake Christian:** **the user left the area out on 2026-12-27.** It scored about 7% (1 of 15),
  with no trip abroad on record: its senior mission trip goes to Puerto Rico and its sophomore trip to
  Appalachia, both domestic (`.claude/plans/add-southlake-christian.md`). The profile also lists
  "Global & National Travel Experiences". Do not reopen it unless the school now publishes trips.
- **Trinity Episcopal** (ends at grade 8): overnight trips by grade from 4th grade, ending with an
  8th-grade advocacy trip to Washington, D.C. Nothing abroad on record.
