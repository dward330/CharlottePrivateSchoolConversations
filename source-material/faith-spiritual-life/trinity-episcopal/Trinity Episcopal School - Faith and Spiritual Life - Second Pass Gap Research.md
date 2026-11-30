# Trinity Episcopal School — Faith & Spiritual Life — Second Pass (Gap Research)

**Provenance.** Claude Code /faith-life second pass, 2026-11-29 to 2026-11-30. This is a
targeted pass after `Trinity Episcopal School - Faith and Spiritual Life - Official Site
Research.md` in this folder. It tried to close that file's "Not found" and "Could not read"
items, its five INFERENCE lines and its five LEADs from PUBLIC official pages only: tescharlotte.org,
documents the site links as its own, the Finalsite calendar and directory pop-ups, and the job
board the careers page embeds. Pages were rendered fresh in headless Chromium (Playwright,
`waitUntil: 'domcontentloaded'` plus a 4-second wait). Pop-ups and documents were read with
`curl`. Requests to the school's site were spaced at least 6 seconds apart, with no 429s. New in
this pass: the site's own search box (28 queries, plus two paginated sweeps of the whole search
index), 28 more calendar event pop-ups, the March 2027 calendar month again, the three chaplains'
directory profile pop-ups again, eight job postings, and a page-id walk of `/fs/pages/520`–`640`.
Only `tescharlotte.org` counts. Schools of the same name in Richmond, Austin, New Orleans and
Galveston were not touched. The school is confirmed by the footer of every page read today,
"750 E. 9th Street Charlotte NC 28202 Phone: 704.358.8101", and by every job posting,
"Trinity Episcopal School - Charlotte, NC 28202".

**Names.** No student is named in this file. New sources that name a student or former student:
the unlinked `/test` page (alumni quotes, the same ones as the K-8 Advantage tiles): withheld.
`/16072026-backup-home` carries only a placeholder name. The Spring 2025 *Voice* article read
through the Wayback Machine names no student (checked). *The Voice* Fall 2026 award list, re-read for what the Spirituality Award
is, names its recipients: withheld. Adults in adult roles (chaplains, head of school, bishops,
a retired teacher) are named as the school publishes them, with their published school email only.

**Kept out on purpose.** Trip prices and exact travel dates (season and year only). Personal staff
detail. Four job postings carry one more qualification line, a list of backgrounds a candidate
must show sensitivity to. It is not quoted here, by the site's E-for-everyone rule. The old
site's nondiscrimination footers, read in the Wayback copies, are not quoted either, for the same
reason. One sentence in the Spring 2025 article about a further chapel is not recorded, by this
rule.

**The LEADs rule.** A card cites only a page reachable from the site's own navigation, or a
document such a page links. Anything found only on an unlinked page (the site search index holds
several), on the Wayback Machine (the old pre-2026 site), or read by eye from an image is marked
`LEAD` and supports no parent-facing fact. Dated items are marked with their date.

**The main finds.** (1) The careers page's embedded Paycom board now lists **eight open postings**
(the first pass found none). They state what Trinity asks of staff: a commitment to "our three
primary values of scholarship, diversity, and spirituality", and nothing about personal faith.
The Head of Lower School posting names that leader's spirituality duty. The substitute posting
lists Faith Studies among the "enrichment classes". (2) **Chapel rooms:** the Lower School
chapels are in the **CCA** on every date whose pop-up names a room (one K-5 chapel is in the
Gym), and two K-8 chapels leave
the Gym (Blessing of the Pets on "Trinity Field"; Palm Sunday in the "Courtyard and Gym"). The
Grandfriends' Day chapel time is now read from its pop-up. (3) **Founding:** a Spring 2025 *Voice* article, linked from a
current news post, says the school began with "a group of families" in 1997. It names no parish.
(4) The old site, through the Wayback Machine, has the clearest answers to the sponsoring-church
and Koinonia questions. They are LEADs only, because no current page carries them.

Base for every relative URL below: `https://www.tescharlotte.org`.

## Source URLs (new in this pass), and what failed

### Pages read (2026-11-29 and 2026-11-30)

| URL | Title | Holds |
|---|---|---|
| /search-results?q=<term> (28 terms: chapel, faith studies, eucharist, communion, retreat, kanuga, koinonia, chaplain, religion, religious, bishop, diocese, parish, episcopal, required, opt out, spirituality award, felton, hebrew scriptures, christian narratives, world religions, prayer, service hours, grandfriends, the voice, baccalaureate, book of common prayer, church) | Search Results | The site's own search box (the form in every page header posts to `/search-results`). It indexes page text, not tile pop-ups, photo captions, news posts or calendar pop-ups |
| /search-results?q=trinity and ?q=school, every results page clicked through (Playwright) | Search Results | 47 results each, 52 distinct URLs between them. Ten are not in the first pass's page set: the six unlinked pages under LEADS, and four association link pages (NAES, NAIS, NCAIS, SAIS); the NAES one redirects off the site, and the other three were not opened |
| /about-us/career-opportunities, re-rendered | Career Opportunities | Unchanged; embeds the Paycom board |
| `https://www.paycomonline.net/v4/ats/web.php/jobs?clientkey=25D640654B7B53FC6080C11CE6F7A0A4` (the board the careers page embeds) and its eight postings, `…/portal/25D640654B7B53FC6080C11CE6F7A0A4/jobs/<id>`: 224309 School Nurse Substitute; 234441 Trinity Extended Day Teacher; 252345 Lower School Faculty; 252364 Middle School Faculty; 264261 Substitute Teacher K-8; 339931 Head of Lower School; 341805 Long-Term Substitute; 342981 MS Math Maternity Part-Time Substitute Teacher | Trinity Episcopal School Career Page | "8 Results" on 2026-11-30; staff values clause; spirituality duty of the Head of Lower School; Faith Studies named as an enrichment class |
| /spirituality, /spirituality/chapel, /spirituality/faith-studies, /about-us/staculty, /academics/beyondclassroom, /community/alumni, /about-us/news, re-rendered 2026-11-30 | (as titled) | Page text identical to the first pass's copies (compared). The news board still has the same posts; the staculty directory still has no Faith Studies title and no Lower School chaplain other than Sarah Barton Thomas |
| `/fs/elements/2822?const_id=2996`, `2986`, `3010` `&show_profile=true` | Directory profile pop-ups | The three chaplains' own published emails (Gap 6) |
| `/fs/elements/2820?occur_id=<id>&show_event=true`, 28 events (listed in Gap 3) | Calendar event pop-ups | Times and rooms; still no descriptions |
| `/fs/elements/2820?cal_date=2027-03-01` | Calendar, March 2027 | Re-read for Maundy Thursday: unchanged |
| /about-us/news/news-landing-page/~board/news/post/trinity-magazine-wins-international-award (Feb 12 2026), re-read for its link | News post | "To read the article, click here." links the Spring 2025 campus-history article (documents table) |

### Linked documents read

| Link on the school site → file | Document | Date on it |
|---|---|---|
| "click here" in the Feb 12 2026 news post above → `https://static1.squarespace.com/static/57532abf27d4bd17be970a61/t/69446d93b0d71a45495a6655/1766092179461/2025-QYCY5R-02-1-RPA3.pdf` | "LANGSTON HUGHES SLEPT HERE / TRINITY’S PLACE IN FIRST WARD’S HISTORY", 3 pages, the *Voice* article the post describes as "the Spring 2025 article on the history of Trinity's campus" | Spring 2025 article; PDF made Oct 6 2025. Text layer, so quoted |

### LEADS only (not a card source)

- **Unlinked pages in the site's own search index** (no menu or site-map link reaches them):
  `/test` (a copy of The K-8 Advantage with every tile printed inline; no new faith text),
  `/16072026-backup-home` and `/enhancements/community-slider-repurposed` (old homepage builds;
  the tagline and an alumni quote only), `/about-us/carpool-and-dismissal-schedules` (no chapel
  or faith text), `/admissions/welcome-to-trinity` (an empty page), and
  `/give/ways-to-give/vi-lyles-endowed-scholarship` (a gift form; no faith text).
- **The old pre-2026 site, through the Wayback Machine** (`web.archive.org/web/<capture>id_/…`),
  fetched with `curl` and read as leads to find a current page. For none of them did a current
  menu page turn up that states the same fact:
  - `/spirituality/school-chaplain`, capture 2021-12-01: the sponsoring-church sentence (Gap 5).
  - `/spirituality/chapel.cfm`, capture 2026-07-14: student roles, guest speakers by faith (Gap 3).
  - `/spirituality/faith-studies.cfm`, capture 2026-05-09: the four questions "from a Christian perspective" (Gap 2).
  - `/academics/middle-school-enrichments.cfm`, capture 2025-10-27: how Koinonia works (Gap 4).
  - `/academics/lower-school-enrichments.cfm`, capture 2026-07-14: the same Faith Studies, 12 Tribes and RISE text as today's tiles.
  - `/academics/middle-school-curriculum.cfm`, capture 2026-06-08: no faith course text.
  - `/admission/admission-process.cfm`, capture 2026-07-14: the same application steps as today, no faith item.
  - `/spirituality/service-learning.cfm`, capture 2026-06-08: a different 4th-grade partner (Gap 8).
  - `/spirituality-and-diversity-working-hand-in-hand-at-trinity/`, posted July 07, 2025 ("appeared in the Spring 2025 issue of The Trinity Voice"), capture 2026-06-08: Faith Studies units and the identity statement's dates (Gaps 1, 2, 5).
  - `/bishop-michael-curry-returns-to-trinity/`, posted December 06, 2024, capture 2026-04-17: the diocesan bishop's tie since the founding (Gap 5).
  - `/currentstudents/retreat.asp`, capture 2008-07-06 of a page about 2005-06: the Middle School retreat (Gap 4). Superseded.
  - `/community-life/spirituality/`, capture 2018-07-21: Faith Studies "led by our Chaplains" and parents at the Friday chapel (Gaps 2, 3).
  - `/about/our-episcopal-identity.cfm` (capture 2026-05-09), `/academics/faith-studies` and `/embracing-diversity/our-episcopal-identity` (captures 2021-12-01): the same identity and Faith Studies text as today's pages, plus the "Christian perspective" line; nothing on attendance.
- **An old "good-news-from-trinity" category** appears in the Wayback index of the old site
  (`tescharlotte.org/category/good-news-from-trinity/`). Not read; it is the old site, not a
  current archive of the weekly "Good News" email.

### Tried and failed

- Site search, **0 results** (HTTP 200, empty list): "eucharist", "bishop", "felton", "kanuga",
  "retreat", "diocese", "parish", "christian narratives", "baccalaureate", "grandfriends".
  "church" returned 5 pages, each a mention of "the Episcopal Church" or the former St. Andrew's
  Episcopal Church already in the first pass; no parish tie. "communion", "religion", "prayer",
  "world religions", "hebrew scriptures", "the voice", "book of common prayer" and "opt out"
  returned only stemmed or fuzzy matches (community, relationships, world, Scripture, voice,
  book, out), none on the gap.
  The index covers page body text only. That is why the Kanuga photo caption, the tiles and the
  news posts never match.
- The search results' "Next page" links are `href="#"` (script only), so the index was paged by
  clicking in the browser. Both full sweeps stop at 47 results, so the index may hold more pages
  than these sweeps listed.
- `/national-association-of-episcopal-schools` (the footer's NAES link page): HTTP 200 but
  redirects to `https://www.episcopalschools.org/`, a third-party site. Not used.
- Page-id walk `/fs/pages/520`–`640`: 21 ids returned 404 and 2 redirected off the site with 403 (LinkedIn, sais.org); no hidden faith page (Method).
- Calendar: no event on the 2026-27 calendar names Kanuga, a 6th-grade retreat, a Eucharist
  beyond the two the first pass found, a parent Bible study, prayer group or service day.
- Earlier first-pass failures not re-tried: `/email-archive`, `/good-news`, `/sitemap.xml`
  (404, guessed addresses), and the FACTS portals (login).

---

## Findings (new in this pass)

### Gap 1. Must a family share the faith or take part?

- **No new faith requirement for families on any public page.** The search for "required" finds
  only teacher recommendations, the Opportunity Scholarship rule, the photography release and
  carpool placards. The application itself is still behind the FACTS login. NOT STATED.
- **Attendance and opt-out: still not stated.** No page, tile, posting or search result says
  chapel or Faith Studies is required, or that a family may opt out. The live pages describe
  every student taking part (first pass, section 6). NOT STATED stays the honest answer.
- **Belonging framed by the Episcopal identity:** "Trinity lives into its Episcopal identity by
  creating a culture of belonging for all students, families, faculty and staff." — K-8
  Advantage tile "Strong Sense of Belonging" (`/fs/elements/4123`, post 26)
- **What Trinity asks of staff (new, 2026-11-30):** four of the eight postings carry the same
  first qualification: "Familiarity with and a commitment to the mission of independent schools
  and Trinity Episcopal School, and a commitment to our three primary values of scholarship,
  diversity, and spirituality, is a must" (Head of Lower School 339931; Long-Term Substitute
  341805; the Extended Day 234441 and MS Math 342981 postings print it without the comma before
  "is"). The substitute posting: "The ideal candidate must share a love for children, take
  initiative while being flexible, and commit to our three primary values of scholarship,
  diversity and spirituality." (264261). The same four postings also ask for the "Ability to
  model, promote, and provide opportunities for students to live into the Trinity Honor Code".
  None of the eight asks for a statement of faith, church membership, a pastor's reference or a
  particular denomination. (The two "Faculty" interest postings, 252345 and 252364, carry only a
  short welcome; the nurse posting lists nursing duties only.)
- LEAD (old site, Wayback 2021): "being “episcopal” is not strictly to do with any denominational
  affiliation, but rather with its broader ethos of being both Christian yet embracing of people
  of all world faiths or none." and "We maintain the healthy tension of being Christ-focused on
  the one hand, yet spiritually-inclusive on the other." — `/spirituality/school-chaplain`
- LEAD (Spring 2025 article, old site, Wayback): "“We’re not training up students to be
  Episcopalians, but to become more open, more accepting, more understanding, and more empathetic
  as they become young adults,” Peery said." and "Even if a student does not come from a faith
  background, Peery said, they can still be on a spiritual journey" (cut short).

### Gap 2. Faith Studies detail

- **Faith Studies is an enrichment class (new source):** "Assignments are available in grades K-8
  and can include self-contained classroom placements as well as enrichment classes such as music,
  faith studies, art, foreign languages, and physical education." — Substitute Teacher K-8 posting
  (264261). It agrees with the Profile, which lists Faith Studies among "Weekly Enrichments".
- **Who shapes it (new source):** "Spirituality – Collaborate with the Chaplains to develop the
  spiritual life of the students and the school community through chapel services, faith studies,
  and service learning." — Head of Lower School posting (339931), under "Community Life".
- **Who teaches each grade: still not stated.** The directory (re-read 2026-11-30) has no "Faith
  Studies" title. INFERENCE (kept): the chaplains teach or lead Faith Studies. Three sources point
  that way and none says it outright: the Middle School tile's "The School’s chaplains work in
  concert with faculty to integrate faith coursework", the Mar 2026 grant post, and the posting
  above. LEAD (old site, Wayback 2018): "Students participate in weekly K-8 Faith Studies classes
  led by our Chaplains," (cut short) — `/community-life/spirituality/`. That is the only page,
  old or new, that says who teaches it.
- **Minutes or meetings a week, texts, translation, curriculum: still not stated.** "each week" is
  all a live page says.
- **Hebrew Scriptures (6), Christian Narratives (7), World Religions (8):** no live page describes
  them. The search finds none of the three names (the Profile is a PDF, outside the index).
- LEAD (Spring 2025 article, Wayback): 5th grade studies other faiths in units with visits. "The
  visit to the temple was the completion of the grade’s faith studies unit on Judaism. In an
  earlier unit studying Hinduism, students visited the Hindu Center of Charlotte," (cut short).
  And for 8th grade: "8th Grade’s world religions class included a new project in which students
  created a spiritual life map that includes a fact about a different faith tradition and how it
  is reflected in their own faith or spiritual journey." Dated 2024-25.
- LEAD (old Faith Studies page, Wayback 2026-05): "Our goal is to help the children answer four
  questions of faith development from a Christian perspective:" The live page now says "four
  formation questions" with no such phrase.

### Gap 3. Chapel: attendance, rooms, Eucharist, roles, theme, parents, Maundy Thursday

- **Attendance: still not stated** (Gap 1).
- **Lower School chapel rooms (new):** event pop-ups give "CCA" for "K-2 Chapel" (Aug 25 2026,
  Jan 12 2027, May 4 2027), "3-5 Chapel" (Aug 27 2026, Jan 14 2027) and "K-5 Chapel" (Oct 6 2026),
  each "8:05 AM - 8:30 AM". The pop-ups for K-2 (Sep 8, Oct 20), 3-5 (Sep 10), "3-4 Chapel"
  (Sep 24) and K-5 (Nov 17) give the same time and no room. "K-5 Chapel" on Feb 5 2027 is
  "8:05 AM - 8:45 AM", "Gym". INFERENCE: the K-2 and 3-5 chapels meet in the CCA (Center for
  Community and the Arts), where the Middle School chapel also meets. Five of their pop-ups say
  so and none names another room. A K-5 chapel can be in either room.
- **K-8 chapels away from the Gym (new):** "K-8 Chapel (Blessing of the Pets)", Oct 2 2026,
  "8:05 AM - 8:45 AM", "Trinity Field"; "K-8 Chapel (Palm Sunday)", Mar 19 2027,
  "8:05 AM - 8:45 AM", "Courtyard and Gym". "K-8 Chapel (MLK Chapel)", Jan 15 2027, gives no room.
- **Other K-8 chapels read (new pop-ups, all "Gym"):** Hispanic Heritage Month, Sep 18,
  "8:05 AM - 8:35 AM"; Jewish High Holy Days, Sep 25, "8:05 AM - 8:30 AM"; Diwali, Nov 6; Veterans
  Day, Nov 13; Blessing of the Cans, Nov 20; Advent, Dec 4 and Dec 11; Sankofa, Feb 26 2027;
  8th Grade, May 28 2027, each "8:05 AM - 8:45 AM". "K-7 Chapel (Moving Up)", Jun 3 2027,
  "10:00 AM - 11:00 AM", "Gym".
- **Eucharist:** still two calendar chapels only (Sep 4 and Oct 30, 2026). Searches for
  "eucharist" and "communion" find no page text. Who may receive: STILL NOT FOUND.
- **Student roles:** no title on any live page. LEAD (old chapel page, Wayback 2026-07): "Lower
  School and Middle School students actively participate in chapel services by reading scripture,
  prayers, leading of the children's creed, performing skits, and leading in music." The same
  page: "Accordingly, we have had outside chapel speakers from Judaism, Islam, Hinduism, and Bahai,
  as well as from various Christian denominations." and Greet the Week "in Jamie’s Courtyard"
  (the live calendar says "Courtyard").
- **A 2026-27 chapel theme:** STILL NOT FOUND.
- **Parents at chapel:** no page invites parents to chapel or says chapel is closed to them. The
  one chapel built around visitors is "K-8 Chapel (Grandfriends' Day)", May 7 2027,
  "10:30 AM - 11:15 AM", "Gym" (pop-up), on a "Grandfriends' Day / Half Day" (Academic Calendar
  PDF). INFERENCE: grandfriends attend that chapel; the PA page says only "When Trinity
  grandfriends visit each May". LEAD (old site, Wayback 2018): "Community Chapel: We end the week
  together with faculty, staff, students and parents in an all-school gathering in the Gymnasium
  each Friday morning." — `/community-life/spirituality/`. No current page repeats the word
  "parents" for chapel.
- **Maundy Thursday, re-checked 2026-11-30:** the March 2027 month grid still shows "Half-Day
  Dismissal" and the K-2, 3-5 and 6-8 dismissal times on Thursday, March 25, 2027, and no chapel.
  The Academic Calendar PDF is unchanged ("25 - Maundy Thursday Chapel / Half Day"). The conflict
  stands.
- **Chapel Music Affinity Group:** still only the Feb 2026 news post. No page describes the
  Profile's "Spirituality and Chapel Music" club.

### Gap 4. Retreats and groups

- **6th-grade Kanuga retreat:** no new text. Neither the calendar nor the site search
  shows it (the search does not index photo captions). The one related entry is "Rising 6th Grade
  Parent Meeting", Jan 14 2027, "8:00 AM - 9:00 AM", "Dickson Dining Hall" (pop-up; no agenda).
  What it includes, who goes and whether it is in tuition: STILL NOT FOUND.
- **Koinonia retreat:** nothing beyond the first pass's calendar entry. INFERENCE (from its title,
  "Middle School Koinonia Community Builder Retreat"): it is for the whole Middle School. No page
  says so. LEAD (superseded, Wayback 2008 copy of a 2005-06 page): "All Middle School students
  and faculty attend this overnight adventure." That was an overnight retreat to bond "as a
  koinonia"; the 2026-27 calendar entry is a single day, "8:30 AM - 3:00 PM".
- **Who leads a Koinonia group (new source, dated):** "In addition to teaching 6th and 7th Grade
  Science, Hicks was a regular speaker at Middle School Chapel, delivering dynamic messages that
  drew on science and faith, and led his “Hicks’ Chicks” Koinonia group." — *The Voice* Fall 2026,
  "2026 Retirements". So teachers lead Koinonia groups, which fits /academics/middle-school
  ("deeper relationships with peers and teachers in their Koinonia advisory groups").
  INFERENCE: every group has a teacher as its leader; the live pages give one example only.
- LEAD (old Middle School Enrichments page, Wayback 2025-10): "In Middle School, each student
  belongs to a Koinonia with 10-12 other Middle School students and one adult leader." "Koinonia
  is a Greek word for “fellowship” or “communion” often appearing in the New Testament in
  reference to the disciples of the early church who gathered in small groups to tend to the
  social/emotional needs of one another and build community." "Koinonia groups gather every
  morning for check-in and twice a week for activities that include team-building games; tasks
  that help develop group identity; lessons around diversity, belonging and identity; intramural
  sports, challenges between Koinonias, and discussions specific to the needs of our Middle School
  community." It names no prayer or Bible content. No live page carries this text.
- **K–5 retreat:** none on any page or the calendar. **RISE** is a 5th-grade program under
  "Physical Education and Wellness", in the last trimester, in small groups, "to develop personal
  leadership skills that build confidence for the transition to Middle School." No faith element
  is stated. — Lower School tile (`/fs/elements/4329`, post 40)
- **"Spirituality and Chapel Music" club:** no description anywhere public.
- **Spirituality Award:** *The Voice* Fall 2026 and the Jun 2026 post say only that "Twelve 8th
  Grade students were nominated by their classmates for special awards". What it recognizes:
  STILL NOT FOUND.

### Gap 5. Episcopal ties and the sponsoring church

- **Founding (new, linked document, dated Spring 2025):** "This surge of First Ward redevelopment
  caught the attention of a group of families looking to open an Episcopal School in Charlotte that
  represented the community’s diversity. In 1997, they approached the city to purchase the
  property at 9th and McDowell Streets," (cut short). The article quotes "Trinity’s founding Board
  of Trustees chairman" before the City Council. No parish, church or diocese is named as a
  founder. — "LANGSTON HUGHES SLEPT HERE", linked from the Feb 12 2026 news post.
- **No live page names a sponsoring parish, a diocesan role, the bishop's role, clergy-trustee
  rules or board composition.** The searches for "diocese", "parish" and "bishop" return nothing,
  and "church" returns only the five known mentions of the Episcopal Church. The bishop's parent
  coffee pop-up still has no place or description.
- **NAES:** the footer link goes to the NAES site. No page states the membership's terms beyond the
  first pass's wording.
- LEAD (old site, Wayback 2021, the clearest statement found): "While Trinity has its spiritual
  roots within the Christian Episcopal tradition, no bishop or diocese established formal links to
  the national denomination of The Episcopal Church. Thus, being “episcopal” is not strictly to do
  with any denominational affiliation, but rather with its broader ethos of being both Christian
  yet embracing of people of all world faiths or none." — `/spirituality/school-chaplain`. No
  current page says this. Ask the school.
- LEAD (old news post, Dec 06 2024, Wayback): "Curry has been associated with Trinity since its
  founding in 2000, when Curry served as bishop of the Diocese of North Carolina. Over the years,
  he has been present for key moments in the school's history, including the blessing of the
  school's First Ward property and its main building, and Head of School installations." and
  "Following the Chapel service, Bishop Curry met with a group that included Trinity founders and
  local Episcopal clergy." The same post names the founding head of school as "Louis “Smokey”
  Oats".
- LEAD (Spring 2025 article, Wayback): "The Episcopal identity statement, first written in 2013
  and updated in 2020," (cut short). This is the only source for when the identity statement was
  adopted.

### Gap 6. Staff

- **Chaplain emails, resolved (re-read 2026-11-30):** the three directory profile pop-ups decode
  (`FS.util.insertEmail`, reversed) to `lpeery@tescharlotte.org` (Lindsey Peery, "Head Chaplain"),
  `mmoorman@tescharlotte.org` (Matt Moorman, "Middle School Chaplain, Music Chaplain") and
  `sthomas@tescharlotte.org` (Sarah Barton Thomas, "Lower School Chaplain, Lower School Dean of
  Community Life"). /spirituality, re-rendered the same day, still links all three email icons to
  `mailto:lpeery@tescharlotte.org` (three identical anchors). Each person's own address is the
  directory's.
- **Chaplain bios:** none on any page. Only Sarah Barton Thomas's profile lists degrees.
- **Father Mitchell Felton:** not in the directory (re-read 2026-11-30) and not in the search
  index ("felton": 0 results). He stays a 2025-26 LEAD.
- **Service-learning coordinator:** no such title in the directory or any posting. The Head of
  Lower School posting includes "maintaining service learning partnerships for each grade level"
  among that leader's duties (339931).
- **Open leadership post (context):** the Head of Lower School search is open (posting 339931).
  The calendar has "Head of Lower School Candidate Coffee" entries (Aug 28, Oct 23, Nov 13 2026,
  plus "Parent Coffee w/ Head of Lower School Candidate", Sep 25),
  and the directory lists the Head of School as "Interim Head of Lower School".
- LEAD (Spring 2025 article, Wayback): the Head Chaplain was then "The Rev. Lindsey Peery, Trinity’s
  Interim Head Chaplain", and a caption calls her "Head Chaplain and Dean of Commuity Life" (sic).

### Gap 7. Parents

- **No parent Bible study, prayer group or parent worship** on any page, posting or the calendar.
  The PA page (unchanged) states no faith role.
- **Grandparents' Coffee** (new pop-up), Nov 13 2026, "9:00 AM - 10:00 AM", "Dickson Dining Hall".
  The same morning's "K-8 Chapel (Veterans Day)" is "8:05 AM - 8:45 AM", "Gym". No page links the
  two.
- **Grandfriends' Day chapel:** May 7 2027, "10:30 AM - 11:15 AM", "Gym" (Gap 3).
- **Bishop's coffee:** no new detail. The pop-up still gives only the title and "9:00 AM - 9:30 AM".
- **"Good News" archive:** no current public archive. One old-site category is a LEAD (Sources).

### Gap 8. Service

- **Service-hour rule:** STILL NOT FOUND. The search for "service hours" finds no rule.
- **4th-grade tab:** its full text is the partner line plus "Service Learning Theme: Learn about
  the developmental stages of preschoolers, understand the nature of bilingual education, and model
  what it looks like to be active learners." There is no activity paragraph. LEAD (old site,
  Wayback 2026-06): "Our 4th graders will build relationships over the course of the year with
  students at The Epiphany School of Charlotte." That partner is superseded on the live tab.
- **A school-wide service day:** STILL NOT FOUND. The only service-themed school-wide events on
  the calendar are the two chapels the first pass found ("Service Learning and Eucharist", Sep 4; "Blessing of the Cans",
  Nov 20, "8:05 AM - 8:45 AM", "Gym").
- **"10" partners, recounted:** the distinct organizations named on the nine tabs are Nourish Up
  (K, 1st, and 6th as "NourishUp"), InReach, Roof Above (Urban Ministry), Children of the World
  Learning Center, Galilee Ministries of East Charlotte, 8th Street Friendship Garden, Charlotte
  Community ToolBank, Crisis Assistance Ministry, Hope Haven and First Ward Child Development
  Center. That is exactly ten. The 8th-grade tab names a theme and the Washington trip but no
  partner organization. Still an INFERENCE (no page lists "the ten").

### Gap 9. The first pass's INFERENCE and LEAD lines

INFERENCEs:
1. "biweekly" means every other week: still an inference. The calendar pattern holds (K-2 on 13
   Tuesdays, 3-5 on 11 Thursdays, with gaps around holidays). LEAD: the old chapel page used
   "biweekly K-2nd, 3rd-5th or 6th-8th grade chapels".
2. The Middle School Chaplain teaches or shapes Middle School Faith Studies: still an inference,
   now with more support (Gap 2). LEAD: a 2018 page of the old site said the K-8 classes were
   "led by our Chaplains".
3. The "10" partners are the distinct organizations on the tabs: the count is exactly ten (Gap 8).
   Still an inference.
4. The Blessing of the Cans relates to the 1st-grade November food drive: still an inference. The
   pop-up gives only the time and the Gym.
5. Grandfriends' Day chapel at 10:30 a.m.: **confirmed** by the pop-up, "10:30 AM - 11:15 AM",
   "Gym".

LEADs:
1. Father Mitchell Felton: stays a 2025-26 LEAD (Gap 6).
2. The NAES self-study: no current page. Stays LEAD.
3. The Chapel Music Affinity Group: no current page. Stays LEAD.
4. St. John's Episcopal Church in the Impact Report: no current page states a relationship.
   Stays LEAD.
5. The dated 2025-26 news: unchanged, still dated.

---

## Method: gap verdicts

| Gap | Verdict |
|---|---|
| 1. Family faith requirement and taking part | **PARTLY.** No faith requirement for families on any public page; staff are asked to commit to the school's values, not to a faith (new: four of the eight postings carry the clause, and none asks for a faith). Whether chapel or Faith Studies is required or can be skipped is STILL NOT FOUND ON PUBLIC PAGES; the application form is behind a login. |
| 2. Faith Studies detail | **PARTLY.** It is an enrichment class, and the chaplains work with the division heads on it (postings). Who teaches each grade, minutes, texts and the three Middle School course descriptions are STILL NOT FOUND ON PUBLIC PAGES (LEADs only: 2024-25 units, and a 2018 page saying the chaplains lead the classes). |
| 3. Chapel | **PARTLY.** Lower School rooms (CCA), two K-8 chapels outside the Gym and the Grandfriends' Day time are closed from pop-ups. Attendance rule, who may receive communion, the Eucharist's frequency, student role titles and a 2026-27 theme are STILL NOT FOUND. Maundy Thursday conflict re-checked and stands. |
| 4. Retreats and groups | **PARTLY.** Teachers lead Koinonia groups (*The Voice*, one example). RISE is a 5th-grade leadership program with no stated faith element. The Kanuga retreat's content, the Koinonia retreat's audience, the club and the Spirituality Award's criteria are STILL NOT FOUND (Koinonia detail is a LEAD). |
| 5. Episcopal ties / sponsoring church | **PARTLY.** The founding by "a group of families" in 1997 is now sourced from a linked document; no parish is named. Any sponsoring body, diocesan role or board rule is STILL NOT FOUND ON PUBLIC PAGES. The old site's "no bishop or diocese established formal links" and the bishop's tie since 2000 are LEADs. |
| 6. Staff | **PARTLY.** The email conflict is CLOSED (directory pop-ups re-read; each chaplain's own address is the directory's). Chaplain bios, a Faith Studies title and a service-learning coordinator are STILL NOT FOUND. Felton stays a LEAD. |
| 7. Parents | **STILL NOT FOUND ON PUBLIC PAGES** for any parent faith program. Only the Grandfriends' Day chapel and the Grandparents' Coffee (times and rooms) are new. |
| 8. Service | **PARTLY.** The ten-partner count checks out and the 4th-grade tab's full text is recorded. A service-hour rule and a school-wide service day are STILL NOT FOUND. |
| 9. INFERENCEs and LEADs | One inference confirmed (Grandfriends' Day time); four remain inferences; all five LEADs remain LEADs. |

**Page-id walk.** `/fs/pages/520`–`640` were each requested 6 or more seconds apart and the
final URL recorded: 520–622 with `curl -L`, then 623–640 with `curl -IL` (headers only) because
the Finalsite style-guide pages were slow to serve. The walk stopped at 640. The ids the site's
own links use above that (663–674) are the giving pages the first pass already read. Of 121
ids, 98 resolved (HTTP 200), 21 were 404 and 2 were 403 (both redirects off the site, to
LinkedIn and sais.org). Apart from the site's own menu pages and external links, the hits were
template and test pages: 38 under `/fed-testing/` (a Finalsite style guide), `/enhancements`,
`/enhancements/image-buttons`, `/production`, `/test-pages`, `/news` and `/forms-landing-page`
(both empty). The last five were rendered and hold no faith text. No hidden page on
spiritual life, admissions or families turned up.

### Quotes re-checked against the raw downloads

Each was searched for, whitespace normalized, in the download it is attributed to, and matched:

1. "Trinity lives into its Episcopal identity by creating a culture of belonging for all students, families, faculty and staff." — K-8 Advantage tile, post 26
2. "Familiarity with and a commitment to the mission of independent schools and Trinity Episcopal School, and a commitment to our three primary values of scholarship, diversity, and spirituality, is a must" — posting 339931
3. "The ideal candidate must share a love for children, take initiative while being flexible, and commit to our three primary values of scholarship, diversity and spirituality." — posting 264261
4. "Assignments are available in grades K-8 and can include self-contained classroom placements as well as enrichment classes such as music, faith studies, art, foreign languages, and physical education." — posting 264261
5. "Spirituality – Collaborate with the Chaplains to develop the spiritual life of the students and the school community through chapel services, faith studies, and service learning." — posting 339931
6. "K-8 Chapel (Blessing of the Pets)" / "8:05 AM - 8:45 AM" / "Trinity Field" — event pop-up, Oct 2 2026
7. "K-8 Chapel (Palm Sunday)" / "Courtyard and Gym" — event pop-up, Mar 19 2027
8. "K-8 Chapel (Grandfriends' Day)" / "10:30 AM - 11:15 AM" / "Gym" — event pop-up, May 7 2027
9. "K-2 Chapel" / "8:05 AM - 8:30 AM" / "CCA" — event pop-ups Aug 25 2026, Jan 12 and May 4 2027; "3-5 Chapel" / "CCA" — Aug 27 2026, Jan 14 2027
10. "This surge of First Ward redevelopment caught the attention of a group of families looking to open an Episcopal School in Charlotte that represented the community’s diversity." — campus-history article PDF (`pdftotext -raw`)
11. "In addition to teaching 6th and 7th Grade Science, Hicks was a regular speaker at Middle School Chapel, delivering dynamic messages that drew on science and faith, and led his “Hicks’ Chicks” Koinonia group." — *The Voice* Fall 2026 (`pdftotext -raw`)
12. "Service Learning Theme: Learn about the developmental stages of preschoolers, understand the nature of bilingual education, and model what it looks like to be active learners." — /spirituality/service-learning (4th Grade panel)
13. "to develop personal leadership skills that build confidence for the transition to Middle School." — Lower School tile, post 40
14. "While Trinity has its spiritual roots within the Christian Episcopal tradition, no bishop or diocese established formal links to the national denomination of The Episcopal Church." — Wayback `/spirituality/school-chaplain` (LEAD)
15. "In Middle School, each student belongs to a Koinonia with 10-12 other Middle School students and one adult leader." — Wayback `/academics/middle-school-enrichments.cfm` (LEAD)
16. "Curry has been associated with Trinity since its founding in 2000, when Curry served as bishop of the Diocese of North Carolina." — Wayback news post, Dec 06 2024 (LEAD)
17. "The Episcopal identity statement, first written in 2013 and updated in 2020," — Wayback Spring 2025 article (LEAD)
18. "Our 4th graders will build relationships over the course of the year with students at The Epiphany School of Charlotte." — Wayback `/spirituality/service-learning.cfm` (LEAD)
19. Chaplain emails `lpeery@`, `mmoorman@`, `sthomas@tescharlotte.org` — profile pop-ups 2996, 2986, 3010, `insertEmail` arguments reversed; and three `mailto:lpeery@tescharlotte.org` anchors on /spirituality (2026-11-30)

A script then checked 57 quoted passages in this file, each against the one download it is
attributed to. That covers every school quote in Findings and Sources, the Wayback leads and
each pop-up's time-and-room line. It normalized whitespace and stripped tags both with and
without a space, because a Finalsite pop-up splits "10:30 AM" across `<span>` tags. All 57
matched. A whole-file sweep of every straight-quoted passage against all downloads flagged only
search terms, headings, two-line titles, and quote pairs thrown off by a quoted word inside a
sentence. Each of those was checked by hand.

---

## Corrections to the first-pass file

- "Job postings: the Paycom board embedded on /about-us/career-opportunities listed no open
  positions on 2026-11-29" → on 2026-11-30 the same board lists "8 Results". Their values clause
  ("a commitment to our three primary values of scholarship, diversity, and spirituality, is a
  must") is the published staff expectation. "No faith requirement for staff is stated; no job
  posting was open to read" → no faith requirement for staff is stated, and the postings now show
  that. One posting (234441) still names "the 2025-26 academic year", so the board carries at
  least one stale posting.
- "Site search: not used" → used: 28 queries and two full sweeps. It indexes page text only and
  holds six unlinked pages (LEADs, none with new faith text).
- "INFERENCE from the UTC time stamp: 10:30 a.m." (Grandfriends' Day chapel) → **confirmed**:
  "10:30 AM - 11:15 AM", "Gym" (pop-up).
- "Pop-ups: "8:05 AM - 8:30 AM" (K-2, Sep 8; 3-5, Sep 10), no room given" and "Rooms for the K-2
  and 3-5 chapels" (Not found) → "CCA" on six Lower School pop-ups (Gap 3). The two the first pass
  happened to read are among those that give no room.
- "K-8 Chapel: … "Gym"" and Conflict 6 ("Every Friday, in the Gym?") → add two room exceptions:
  Blessing of the Pets on "Trinity Field" and Palm Sunday in the "Courtyard and Gym".
- "4th Grade: "Service Learning Partner: Children of the World Learning Center"." → the tab also
  carries a theme line (quoted in Gap 8). It still has no activity paragraph.
- "The founders' church ties or any founding parish" (Not found) → the school's linked campus
  history says "a group of families looking to open an Episcopal School" approached the city in
  1997; no parish is named. Any church tie stays not found on public pages (old-site LEADs in
  Gap 5).
- "When the mission or the four formation questions were adopted" (Not found) → still not on a
  live page. LEAD: the Episcopal identity statement was "first written in 2013 and updated in
  2020" (Spring 2025 article, Wayback).
- "How Koinonia groups are formed, how often they meet" (Not found) → teachers lead the groups
  (*The Voice* Fall 2026 gives one example). Size, schedule and activities are LEADs from the old
  site, which names no prayer or Bible content (Gap 4).
- "Who teaches Faith Studies in each grade" (Not found) → still not on a live page; the postings
  tie it to the chaplains, and LEAD (old site, 2018): classes "led by our Chaplains".
- "A parent Bible study, prayer group, parent worship service, or invitation for parents to attend
  chapel" (Not found) → still none on a live page. LEAD (old site, 2018): the Friday chapel
  gathered "faculty, staff, students and parents".
- "Any retreat for grades K–5" (Not found) → still none. RISE (5th grade) is a leadership program
  under PE and Wellness with no faith element stated.
- **Confirmed inferences:** the Grandfriends' Day time (above). The ten-partner count is exactly
  ten distinct organizations (still an inference, now counted).
- **Conflict 1 (chaplain email links)** → re-checked 2026-11-30, unchanged. The directory
  pop-ups are the source for each chaplain's own address.
- **Conflict 5 (Maundy Thursday)** → re-checked 2026-11-30, unchanged on both the PDF and the
  online calendar.
- **New wording differences between the school's own pages:**
  1. The staff postings name "three primary values of scholarship, diversity, and spirituality";
     the mission page names "creating scholars, nurturing spirituality, and embracing diversity"
     (different order and wording, same three values).
  2. Greet the Week's place: "Courtyard" (calendar pop-up) and, LEAD, "Jamie’s Courtyard" (old
     chapel page).
- **Names spelled two ways:** "Nourish Up" (K and 1st tabs) and "NourishUp" (6th tab).
  "Greet The Week" (Profile) and "Greet the Week" (calendar). The Head Chaplain was "Interim Head
  Chaplain" and, in a caption, "Head Chaplain and Dean of Commuity Life" (sic) in the Spring 2025
  article (LEAD). The 2026-27 pages say "Head Chaplain". "Grandfriends' Day" (calendar, PA page)
  and "Grandparents' Coffee" (calendar) are two different events, not a spelling variant.
