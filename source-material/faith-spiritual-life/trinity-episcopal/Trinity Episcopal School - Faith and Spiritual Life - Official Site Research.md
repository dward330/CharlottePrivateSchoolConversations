# Trinity Episcopal School — Faith & Spiritual Life — Official Site Research

**Provenance.** Claude Code /faith-life first pass, 2026-11-29. Every page on the school's
site map, plus the four giving pages the site map omits, the homepage and all 15 posts on the
news board, was rendered fresh today in headless Chromium (Playwright) and saved as HTML and
text; hidden tab and accordion panels were read from the saved HTML. Finalsite click-to-open
tiles were read through their pop-up endpoints (`/fs/elements/<id>?is_popup=true&post_id=<n>&show_post=true`).
The faculty and staff directory (element 2822) and five profile pop-ups, the school calendar
(element 2820) month by month from August 2026 to June 2027, and 17 calendar event pop-ups were
read with `curl`. The documents the site links (the 2026-2027 School Profile, the 2026-27
Academic Calendar, the Impact Report 25-26, the Fall 2026 issue of *The Voice*) were downloaded
and read with `pdftotext`. Requests to the school's site were spaced at least 6 seconds apart. An
orientation crawl of 2026-11-14 (`reports/trinity-site-2026-11-14/`) was used only to find pages;
no fact below comes from it.

**The school.** Trinity Episcopal School, Charlotte, NC, grades K–8. Confirmed by the site
footer on every page, "750 E. 9th Street Charlotte NC 28202 Phone: 704.358.8101", and by the
2026-2027 School Profile: "Location: 750 E. 9th Street, Charlotte, NC 28202; First Ward Garden
District of Charlotte’s Center City". /about-us: "Trinity Episcopal School, an independent K-8
school in the First Ward neighborhood of uptown Charlotte, North Carolina". Only
`tescharlotte.org` was used; schools of the same name in Richmond, Austin, New Orleans and
Galveston were not touched.

**Names.** No student is named in this file. Sources that name a student or former student:
/about-us/the-honor-code (two alumni quotes, one of them the Honor Code's student co-author),
/admissions, /belonging, /academics/beyondclassroom, /spirituality/service-learning,
/community/alumni and /admissions/the-k-8-advantage and five of its tiles (alumni quotes), the
homepage (alumni video tiles), the June 1, 2026 commencement news post and *The Voice* Fall 2026
(award recipients, including the Spirituality Award, student reflections, the commencement
speaker, graduates' high school choices, alumni notes), and the Impact Report 25-26 donor lists
(which include an alumna): all withheld. Adults in adult roles (chaplains, head of school,
trustees, staff) are named as the school publishes them, with their published school email only.

**Kept out on purpose.** Exact travel dates and trip prices (season and year only). Personal
staff detail: the Impact Report's donor lists show which staff and clergy gave, and the
commencement pages let a reader connect staff to students by surname; none of that is recorded.
One visiting chaplain is described in a news post with a family tie to the school; the tie is
left out. A nondiscrimination statement in *The Voice* lists categories this file does not
quote, by the site's E-for-everyone rule; it is noted only as existing (section 6).

Base for every relative URL below: `https://www.tescharlotte.org`. A
`/fs/resource-manager/view/<id>` path is a document the school's site links to.

## Source URLs

### Pages read (all 2026-11-29, base `https://www.tescharlotte.org`)

| URL | Title | Holds |
|---|---|---|
| /spirituality | Spirituality | Episcopal roots; welcomes students "from a certain faith tradition or no faith background"; the three School Chaplains with titles (the four section tiles under it carry placeholder text, not content) |
| /spirituality/our-episcopal-identity | Our Episcopal Identity | Founding on "the teachings and example of Jesus"; "Formation is exploration, not indoctrination"; welcome of diverse religious backgrounds |
| /spirituality/chapel | Chapel | K-8 Chapel every Friday in the Gym; who speaks; student roles; liturgical and multi-faith services; Lower School biweekly and Middle School Wednesday chapels |
| /spirituality/faith-studies | Faith Studies | Faith Studies weekly in every grade; Bible and world faiths; the four formation questions |
| /spirituality/service-learning | Service Learning | One partner organization per grade, K–8, with themes (nine hidden tabs, read from the HTML) |
| /about-us | About Us | "committed to the breadth of the Episcopal tradition in both its unity and diversity" |
| /about-us/our-mission-core-values | Our Mission & Core Values | Mission (four paragraphs); core values, including "Nurturing Spirituality" |
| /about-us/the-honor-code | The Honor Code | Honor Code text; Middle School Pledge ("As a child of God…"); Honor Council (alumni names withheld) |
| /about-us/school-leadership | School Leadership | Head Chaplain on the senior leadership list; Board of Trustees 2026-27, one clergy trustee |
| /about-us/staculty + `/fs/elements/2822` profile pop-ups (`?const_id=<id>&show_profile=true`, 5 people) | Staculty (directory, 83 entries, one page) | Three chaplains and a Lower School Chapel Music Assistant, with published emails |
| /about-us/trinity-at-a-glance | Trinity At a Glance | "10 Service-learning partners"; founding year 2000 |
| /about-us/calendar, /calendar + `/fs/elements/2820?cal_date=2026-08-01 … 2027-06-01` (11 months) | Calendar | Every chapel by division, Greet the Week, liturgical chapels, the bishop's parent coffee, the Koinonia retreat, Baccalaureate |
| `/fs/elements/2820?occur_id=<id>&show_event=true` (17 events) | Calendar event pop-ups | Times and rooms only; no descriptions |
| /about-us/career-opportunities + its embedded Paycom job board | Career Opportunities | "nurturing spirituality" in the staculty definition; no open positions listed today |
| /about-us/news (board element 2816, `?start_row=0`, `9`, `18`) and all 15 posts | News | State of the School (Feb 2026), Light the Fire grants (Mar 2026), commencement (Jun 2026), 9/11 history (Sep 2026), 8th-grade panel (Jan 2026), AI task force (Jun 2026), Walk for Peace (Jan 2026) |
| /academics | Academics | "Academic excellence is a hallmark of Episcopal schools." |
| /academics/lower-school + tiles `/fs/elements/4328` and `4329` (posts 31–41) | Lower School | Faith Studies tile; 12 Tribes of Trinity tile; ensembles perform at chapels |
| /academics/middle-school + tiles `/fs/elements/4981` and `4985` (posts 49–64) | Middle School | Koinonia advisory groups; Middle School Faith Studies tile (worship three times a week, Book of Common Prayer, Revised Common Lectionary); Social Issues Seminar |
| /academics/student-support | Student Support | Counselors work "alongside our teachers, chaplains, and Learning Catalysts" |
| /academics/beyondclassroom | Beyond the Classroom | "6th Grade retreat to Camp Kanuga in Hendersonville" (photo caption); other grade trips |
| /admissions, /admissions/applying-to-trinity, /admissions/tuition-financial-support, /admissions/admission-events-tours, /admissions/the-k-8-advantage + tiles `/fs/elements/4123` (posts 23–28) | Admissions | Application steps (no faith item); open-house framing; students "lead grade-level and schoolwide services" |
| /belonging, /belonging/our-essential-questions, /belonging/celebrating-diversity | Belonging | "Creator God"; four "we believe" statements; the essential questions framed in Scripture; Freedom Fete |
| /community, /community/parents-association, /community/alumni (with the embedded *Voice*), /community/athletics, /community/trinity-extended-day, /community/wildcat-summer-camp | Community | Parents' Association (no faith role stated); *The Voice* Fall 2026 embed |
| /give, /give/trinity-fund (+2 subpages), /give/true-north (+1), /give/ways-to-give, /give/ways-to-give/angel-fund, /give/ways-to-give/staculty-appreciation-fund | Giving | Nothing on faith beyond the mission; the Angel Fund is an emergency fund |
| / (homepage), /quick-links, /site-map, /accessibility-statement, /privacy-policy | Site chrome | Footer address; NAES, NCAIS, SAIS and NAIS logos in the footer |

### Linked documents read

| Link on the school site → file | Document | Date on it |
|---|---|---|
| /fs/resource-manager/view/580132e3-7a1d-4fe7-b44e-a086ea994817 (the "School Profile" button on /about-us/trinity-at-a-glance) → `26-27SchoolProfile.pdf` | 2026-2027 School Profile | "2026-2027"; byte-identical to the 2026-11-14 copy |
| /fs/resource-manager/view/a87b821d-0990-478b-bd01-6d05b4ad1ca3 ("2026-2027 Printable Calendar" on /about-us/calendar) → `26-27AcademicCalendar-UpdatedJuly2026.pdf` | 2026-27 Academic Calendar | "Updated 7/31/2026 (Dates subject to change)"; byte-identical to the 11-14 copy |
| `https://drive.google.com/file/d/117dozl5K3V5Sn8rPanAG_RjK0cYUA8_5/view` (the news board's "Impact Report for 25-26 Trinity Fund and True North Campaign", Oct 1 2026) | Impact Report ’25-’26 | 2025-26; text identical to the 11-14 copy |
| `https://heyzine.com/flip-book/947906b388.html`, embedded on /community/alumni under "Fall 2026" → its PDF on the heyzine CDN | *The Voice*, Fall 2026, "Vol. 13 2026" | Fall 2026 (PDF made Nov 12, 2026). Has a text layer, so quoted |
| /fs/resource-manager/view/7ab82e83-…, 6f3aab37-…, a83bab33-… | Aquaponics article (*The Voice* 2026); WiredforTechnology.pdf; DiverseLearners.pdf ("A Welcome Place for Diverse Learners") | No faith content (checked) |

### Could not read

- **Online inquiry and application** (FACTS admission portal, from /admissions and /admissions/applying-to-trinity): login required. Whether any application form asks about religion is unseen.
- **FACTS Family Portal** (`tesc-nc.client.renweb.com`, Quick Links): login required. Any family handbook, enrollment contract or parent agreement would be there or nowhere public; none is linked on the public site.
- **"Good News"**, the weekly parent email named on /community/parents-association: no public archive is linked. `/email-archive` and `/good-news` return 404 (guessed addresses, not school links).
- **`/sitemap.xml`**: 404. The /site-map page was used instead.
- **Job postings**: the Paycom board embedded on /about-us/career-opportunities listed no open positions on 2026-11-29. (second pass) On 2026-11-30 the same board lists "8 Results"; their staff expectations are recorded in the second-pass file, Gap 1. One posting (234441) still names "the 2025-26 academic year".
- **Videos**: the homepage "TES-timonies" parent and alumni videos have no transcript.
- **Calendar event pop-ups** give time and room only; none describes a service.
- **Site search**: not used in this pass. (second pass) Used: 28 queries and two full sweeps. It indexes page text only and holds six unlinked pages (LEADs, none with new faith text).
- Not read as off-topic: the Clarity financial-aid guide and the tuition refund plan (Google Drive), the FLIK menu and the Spirit Shack store.

### LEADS only (dated, superseded, or not a card source)

- **A Lower School chaplain named in 2025-26 who is not on the 2026-27 pages.** "Head Chaplain Lindsey Peery shared updates on Trinity’s spirituality core value, including the hiring of Lower School Chaplain Father Mitchell Felton, and the creation of a Chapel Music Affinity Group in Middle School, and the school’s self-study through the National Association of Episcopal Schools as part of Trinity’s accreditation." — news, Feb 11 2026, "Building the Next Chapter". The June 1, 2026 commencement post names him again among the chaplains. The live /spirituality page and the directory list Sarah Barton Thomas as Lower School Chaplain and do not list him. LEAD: dated; treat him as 2025-26 staff.
- **The NAES self-study** (same Feb 2026 post): dated; no 2026-27 page says where it stands.
- **The Chapel Music Affinity Group** (same post): dated; the 2026-27 School Profile lists a "Spirituality and Chapel Music" club, which may or may not be the same group.
- **St. John's Episcopal Church in the Impact Report** donor lists ("St. John's Episcopal Church (8)") and under "Restricted Gifts". The report's legend explains only `*` (first-time donors) and `+` (faculty and staff donors); what "(8)" means is not stated. LEAD: a donor listing, not a stated relationship.
- **Dated news used as dated facts below**: the commencement (Jun 1 2026), State of the School (Feb 11 2026), Light the Fire (Mar 10 2026), Walk for Peace (Jan 15 2026) and the 8th-grade panel (Jan 8 2026) describe 2025-26. They are marked with their dates.

---

## Findings

### 1. Chapel and worship

- "Chapel services at Trinity highlight that we are all God's children and are accorded with dignity and worth." — /spirituality/chapel
- **All-school chapel, Fridays:** "The entire Trinity Episcopal School community gathers in the Gym every Friday for K-8 Chapel—a special time of connection that includes music, Scripture, and a message from our School Chaplains, staculty members, and visiting clergy from the Episcopal Church and other faiths." — /spirituality/chapel
- **Students lead:** "Students are active participants in Chapel, leading us in prayers, reading scripture, and music." — /spirituality/chapel. "Trinity students lead grade-level and schoolwide services, building their confidence in public speaking and building relationships with others." — K-8 Advantage tile "Leadership Opportunities Come Early" (`/fs/elements/4123`, post 25)
- **The church year and other faiths:** "Special chapel services are in keeping with the Episcopal Church's liturgical calendar, such as Epiphany and All Saints' Day. K-8 Chapels are also an opportunity to celebrate the diversity of our Trinity community and the broader world through services for Hispanic Heritage Month, Black History Month, the Jewish High Holy Days, and others." — /spirituality/chapel
- **Division chapels:** "In addition to the K-8 Chapel, Lower School students attend biweekly chapel services during the week, and Middle School attends weekly chapel on Wednesdays." — /spirituality/chapel. Profile: "Chapel: K-2 & 3-5 Bi-Weekly Chapel; 6-8 Weekly Chapel; K-8 Weekly Chapel".
- **Middle school, three times a week, and the liturgy:** "Students participate in a worship experience three times a week: Greet the Week on Mondays, a division-level chapel on Wednesdays, and a community chapel every Friday morning where the entire school gathers together. Guest preachers and presenters who represent a variety of religious traditions and expressions are part of the chapel experience. We are guided by the “Book of Common Prayer” for our worship format and the Revised Common Lectionary and other resources for daily worship." — Middle School Faith Studies tile (`/fs/elements/4985`, post 57)
- **Greet the Week (Mondays):** "Greet The Week: Monday mornings, the school gathers as a community to begin the week with songs, Bible verses, the Lord’s Prayer and announcements." — 2026-2027 School Profile. Calendar: "Greet the Week" on 30 Mondays, 8:05–8:30 AM, "Courtyard" (event pop-up, Sep 14 2026).
- **Days, times and rooms on the 2026-27 calendar** (event pop-ups read for one of each kind):
  - K-8 Chapel: 30 entries, 28 on Fridays; "8:05 AM - 8:45 AM", "Gym" (Sep 11, Aug 28, Sep 4, Apr 9). (second pass) Two leave the Gym: "K-8 Chapel (Blessing of the Pets)", Oct 2, "Trinity Field"; "K-8 Chapel (Palm Sunday)", Mar 19 2027, "Courtyard and Gym".
  - Middle School Chapel: 31 entries, all Wednesdays; "8:05 AM - 8:30 AM", "CCA" (Sep 2 2026). (CCA is the Center for Community and the Arts, named on /admissions/admission-events-tours.)
  - K-2 Chapel: 13 entries, all Tuesdays; 3-5 Chapel: 11, all Thursdays (plus one "3-4 Chapel", Sep 24); K-5 Chapel: 4 (Aug 21 "Opening Chapel", Oct 6, Nov 17, Feb 5). Pop-ups: "8:05 AM - 8:30 AM" (K-2, Sep 8; 3-5, Sep 10), no room given (second pass: six other Lower School pop-ups give "CCA", and K-5 on Feb 5 2027 gives "Gym"); the K-5 Opening Chapel "8:05 AM - 8:45 AM".
  - INFERENCE: "biweekly" means every other week. K-2 and 3-5 chapels fall about every second week on the calendar, with gaps around holidays.
- **Named chapels in 2026-27** (calendar): "K-5 Chapel (Opening Chapel)" Aug 21; "K-8 Chapel (Opening Convocation/Honor Code Chapel)" Aug 28; "K-8 Chapel (Service Learning and Eucharist)" Sep 4; "(Hispanic Heritage Month)" Sep 18; "(Jewish High Holy Days)" Sep 25; "(Blessing of the Pets)" Oct 2; "(All Saints Day with Eucharist)" Oct 30, "8:05 AM - 9:00 AM", Gym; "(Diwali)" Nov 6; "(Veterans Day)" Nov 13; "(Blessing of the Cans)" Nov 20; "(Advent)" Dec 4 and Dec 11; "(Lessons and Carols)" Dec 18, "10:00 AM - 11:00 AM", Gym; "(MLK Chapel)" Jan 15; "K-8 Freedom Fete Chapel" Wed Jan 27, "8:05 AM - 8:30 AM"; "K-8 Chapel (Ash Wednesday)" Wed Feb 10, "8:05 AM - 8:30 AM", "CCA"; "(Sankofa)" Feb 26; "(Palm Sunday)" Mar 19; "(Easter)" Apr 9; "(Grandfriends' Day)" May 7; "(8th Grade)" May 28; "8th Grade Baccalaureate and Commencement" Wed Jun 2, 2027, "10:00 AM - 11:00 AM", Gym; "K-7 Chapel (Moving Up)" Thu Jun 3, 2027, "10:00 AM - 11:00 AM", Gym.
- **Eucharist:** two calendar chapels carry the word: "Service Learning and Eucharist" (Sep 4, 2026) and "All Saints Day with Eucharist" (Oct 30, 2026). No page describes who may receive communion.
- **Academic Calendar PDF:** "18 - Lessons & Carols Chapel / Half Day" (December); "25 - Maundy Thursday Chapel / Half Day" (March); "26 - Good Friday (School Closed)"; "2 - Baccalaureate/Commencement" (June). See Conflicts on Maundy Thursday.
- **Music in chapel:** "Ensembles perform at chapels, commencement, and venues outside of school." — Lower School tile "Performing Arts and Music Education" (post 38); "Ensembles may perform at chapels, commencement and various venues outside of school." — Middle School tile "Performing Arts" (post 55). A "Lower School Chapel Music Assistant" is on the staff (section 4). Profile club list: "Spirituality and Chapel Music".
- **Commencement (dated, Jun 1 2026 news):** "As the Trinity Class of 2026 processed into the Gym for their Baccalaureate and Commencement on June 1, 2026" … "student reflections shared at 8th Grade Chapel service prior to commencement." Graduates received certificates, "followed by a blessing from Trinity chaplains Rev. Lindsey Peery, Chaplain Matt Moorman, and Father Mitchell Felton." *The Voice* Fall 2026 says "followed by a blessing from the Trinity chaplain team."
- **A chapel speaker (dated):** a retired Middle School science teacher "was a regular speaker at Middle School Chapel, delivering dynamic messages that drew on science and faith" — *The Voice* Fall 2026, "2026 Retirements".
- **Purpose of chapel and Faith Studies:** "This is the central emphasis of our chapel services and faith studies classes on all grade levels – that we are each made in the image of God and are called to a higher purpose." — /belonging/our-essential-questions

Not found in this research:
- Whether chapel attendance is required, or whether a family may opt a child out. Every page describes all students attending ("The entire Trinity Episcopal School community gathers"), but no rule is stated.
- Rooms for the K-2 and 3-5 chapels. (second pass) PARTLY CLOSED: "CCA" on every Lower School pop-up that names a room (second-pass file, Gap 3). INFERENCE: the K-2 and 3-5 chapels meet in the CCA.
- Who may receive communion at a Eucharist, and how often the Eucharist is celebrated beyond the two calendar entries.
- A student worship team or acolyte program by name (students lead prayers, readings and music; no title is given).
- A chapel theme or series for 2026-27.

### 2. Bible, theology or religion classes

- "Religious education and spiritual formation go hand-in-hand." "The stories of Scripture and the experience of worship encourage children to connect the faith that is growing within them to the life they are living." — /spirituality/faith-studies
- **Every grade, every week:** "All Trinity students in every grade receive instruction in Faith Studies in the classroom each week." — /spirituality/faith-studies
- **What it covers:** "Faith Studies includes knowing factual information about the Bible and the essence and background of world faiths. But Faith Studies is not just academic; it also includes providing children with practices, experiences, and relationships that develop and strengthen their faith in God." — /spirituality/faith-studies. Profile: "K- 8 Faith Studies: Bible lessons, study of world religions, etc." (pdftotext reads it "K-8 Faith Studies" in plain order).
- **Lower School (K–5):** "Faith Studies classes, an integral part of Trinity’s overall curriculum, ask our students to be reflective servants, thoughtful stewards, and critical thinkers. All Lower School Faith Studies classes hear and discuss the stories of the Bible and students make connections to their own stories, as well as stories from other faith traditions. This complements and reflects our belief that all of life has a spiritual dimension. During Faith Studies, there is also time for connections and reflections on service learning, as well as discussions about embracing diversity in our community and world." — Lower School tile "Faith Studies" (`/fs/elements/4329`, post 36). Profile lists Faith Studies among Lower School "Weekly Enrichments".
- **Middle School (6–8), by grade:** "Middle School- Art, PE, Hebrew Scriptures (6), Christian Narratives (7), World Religions (8), …" — Profile, "Weekly Enrichments". No page describes the three courses beyond their names.
- **Middle School framing:** "The School’s chaplains work in concert with faculty to integrate faith coursework and service to the community into other subjects. This complements and reflects our belief that all of life has a spiritual dimension. We embrace the religious diversity that exists within our community and affirm our willingness to listen to, honor and learn from those whose perceptions of God’s mystery differ from our own." — Middle School Faith Studies tile (post 57)
- **The goal by 8th grade, four formation questions:** "By the time a Trinity Episcopal School student completes 8th Grade, their journey of discovery through Faith Studies and other experiences will allow them to answer four formation questions:" then, as printed: `“Who am I?”` / "I am a child of God." ; `“Who are you?"` / "I recognize your differences and your gifts." ; `“Who are we together?”` / "We care for each other as one people." ; `“What are we called to do?”` / "As God’s servants, our purpose is to seek justice, practice kindness and walk humbly." (each question as served, in a code span because the second mixes a curly and a straight quote) — /spirituality/faith-studies (the page prints the third question a second time with "(Belonging)" after it).
- The same four questions frame the 8th Grade Social Issues Seminar: "Seminar is framed around Trinity’s Embracing Diversity essential questions - Who am I?, Who are you?, Who are we together? What are we called to do? -" (cut short) — tile post 58.
- "It is our desire that each Trinity student grows in their relationship with God and knows the power God has them to change the world." — /spirituality/faith-studies (wording as printed)
- Faith studies curriculum and the chaplain's pilgrimage (dated, Mar 10 2026 news): "Chaplain Moorman will travel to Scotland on a pilgrimage that will allow time for retreat and research of Scotland’s religious history. He will weave the experience into the Middle School’s faith studies curriculum and the school’s wider spiritual life, including Chapel." INFERENCE: the Middle School Chaplain teaches or shapes Middle School Faith Studies; no page says who teaches each grade.
- Texts: "the Revised Common Lectionary and other resources" for worship (above). No Bible translation or curriculum publisher is named for class.

Not found in this research:
- Who teaches Faith Studies in each grade (no directory title in the 83-entry list names Faith Studies). (second pass) Still not on a live page. The Head of Lower School posting ties it to the chaplains ("Collaborate with the Chaplains … through chapel services, faith studies, and service learning"); LEAD (old site, 2018): classes "led by our Chaplains".
- How many minutes or sessions a week Faith Studies meets beyond "each week".
- Course descriptions for Hebrew Scriptures (6), Christian Narratives (7) and World Religions (8).
- The Bible translation and any published curriculum.
- Whether any student may be excused from Faith Studies. (Credits and a late-joiner rule do not apply to a K–8 school with no transcript credits; neither is stated.)

### 3. Retreats and small groups

**Retreats**

- **6th grade:** "6th Grade retreat to Camp Kanuga in Hendersonville" — photo caption on /academics/beyondclassroom. No page says what the retreat includes, how long it is, or whether it has faith content.
- **Middle School Koinonia retreat:** calendar, "Middle School Koinonia Community Builder Retreat", August 2026, "8:30 AM - 3:00 PM", "Crowders Mountain" (event pop-up). One school day; no description.
- **Overnight trips by grade (context, not described as retreats):** "Beginning in 4th Grade, students take overnight trips that align with their curriculum." Captions: "4th Grade visits Earthshine in Lake Toxaway, North Carolina each spring."; "5th Grade exploring caves at Green River Preserve"; "7th Grade visits the Legacy Museum in Montgomery, Alabama during its class trip."; 8th grade to Washington, D.C. — /academics/beyondclassroom. *The Voice* cover (Fall 2026): students "admiring the stained-glass windows of the Washington National Cathedral during the 8th Grade trip in May 2026."
- **Grades 5–8, WOW Week:** "a three-day program that offers special learning experiences on and off campus" — /academics/beyondclassroom (no faith content stated).

**Small groups**

- **12 Tribes of Trinity (grades 3–5):** "Based on the Biblical 12 Tribes of Israel, Trinity Tribes are co-ed groups of students in grades 3-5 that provide the opportunity for students from different grade levels to get to know one another, engage in meaningful activities together, and build relationships. Each Tribe is led by 2 adult staculty members." — Lower School tile (`/fs/elements/4329`, post 41)
- **Koinonia (grades 6–8):** "Students step into greater leadership roles and deeper relationships with peers and teachers in their Koinonia advisory groups." — /academics/middle-school. Profile: "Community Life Groups: 12 Tribes of Trinity (Gr. 3-5) & Koinonia (Gr. 6-8)". Alumni "stay in touch with their teachers, Koinonia leaders, and especially their Science Buddies!" — /community/alumni.
- **8th-grade Koinonia leaders (dated, Jun 1 2026):** "Continuing a commencement tradition, 8th Grade leaders from Middle School Koinonia groups presented the graduating class's banner to be hung from the Gym rafters." and "The students' Koinonia leaders presented their own traditional gift to the graduating students: a personalized wooden box" (cut short) — commencement news post. The Profile lists "Koinonia Representatives" among Middle School clubs.
- **Faith-related student groups (Profile club list):** "Spirituality and Chapel Music" (Middle School). Also "Honor Council" and "Invisible Differences" (calendar: three Tuesday meetings); neither is described as a faith group.
- **Honor Council:** "Each fall, Middle School students elect their peers to serve on the Honor Council, which is responsible for encouraging integrity" (cut short) — /about-us/the-honor-code
- **Spirituality Award (dated):** at the June 2026 commencement, "Twelve 8th Grade students were nominated by their classmates for special awards"; one of the four is the "Spirituality Award" (three recipients; names withheld). — commencement news post; *The Voice* Fall 2026.

Not found in this research:
- What the 6th-grade Kanuga retreat includes, whether every 6th grader goes, and whether it is in tuition.
- Whether the Koinonia retreat is for all middle schoolers.
- How Koinonia groups are formed, how often they meet, and whether they include prayer or faith content. (second pass) PARTLY: teachers lead the groups (*The Voice* Fall 2026 gives one example, a retired science teacher who "led his … Koinonia group"). Size, schedule and activities are LEADs from the old site, which names no prayer or Bible content.
- Any retreat for grades K–5. (second pass) Still none. RISE (5th grade) is a leadership program under PE and Wellness with no faith element stated.
- Student Bible studies, a student vestry, or a student chaplain role.
- What the Spirituality Award recognizes.

### 4. Spiritual life staff

Titles from /spirituality ("School Chaplains") and /about-us/staculty; emails from the directory list and each person's profile pop-up (`/fs/elements/2822?const_id=<id>&show_profile=true`, read from `FS.util.insertEmail`, reversed).

| Name as printed | Published title | Published email | Other source |
|---|---|---|---|
| The Rev. Lindsey Peery (directory: "Lindsey Peery") | Head Chaplain | lpeery@tescharlotte.org | /about-us/school-leadership lists "The Rev. Lindsey Peery" with "Head Chaplain" among the senior leaders |
| The Rev. Matt Moorman (directory: "Matt Moorman") | "Middle School and Music Chaplain" (/spirituality); "Middle School Chaplain, Music Chaplain" (directory) | mmoorman@tescharlotte.org | See Conflicts on the title |
| Sarah Barton Thomas | "Lower School Chaplain and Dean of Community Life" (/spirituality); "Lower School Chaplain, Lower School Dean of Community Life" (directory) | sthomas@tescharlotte.org | Profile pop-up degrees: "BS, Music Education, Northwest Missouri State University"; "MS.Ed., Johns Hopkins University". No "The Rev." on any page |
| Sarah Sauder | 4th Grade Instructional Assistant, Lower School Chapel Music Assistant | ssauder@tescharlotte.org | — |
| Imana Sherrill | Head of School, Interim Head of Lower School | isherrill@tescharlotte.org | Profile; leadership page |
| Tracy Onze | Head of Middle School | tonze@tescharlotte.org | — |

- On /spirituality the email icon under all three chaplains links to `lpeery@tescharlotte.org` (see Conflicts).
- Counselors and chaplains: "School Counselors work alongside our teachers, chaplains, and Learning Catalysts to support the social-emotional needs of students" (cut short) — /academics/student-support.
- Board: the 2026-27 Board of Trustees on /about-us/school-leadership (19 trustees and three ex officio members) includes one clergy member, "The Rev. Joshua Case". No page says which church he serves. *The Voice* Fall 2026 prints the same board list.
- Visiting clergy: the Sep 10 2026 news post describes "the Rev. Dr. Stuart Hoke" as a "visiting chaplain" (his family tie to the school is not recorded). The chapel page names "visiting clergy from the Episcopal Church and other faiths" without names.
- Dated (LEAD): "Lower School Chaplain Father Mitchell Felton" (Feb 2026 news; June 2026 commencement). Not on the 2026-27 directory.

Not found in this research:
- Bios for any chaplain on the site (only Sarah Barton Thomas's degrees appear).
- A Faith Studies teacher by title, for any grade.
- A service-learning coordinator by title.
- Any faith qualification for trustees, or how trustees are chosen.

### 5. What the school believes

- **Mission** (/about-us/our-mission-core-values, "Our Mission", four paragraphs in page order):
  1. "Trinity Episcopal School is committed to the breadth of the Episcopal tradition in both its unity and diversity."
  2. "A student of Trinity Episcopal School is challenged to academic excellence while honored as an individual with unique potential."
  3. "As faculty and families influence young lives, students themselves are affirmed as ambassadors of grace, and as citizens who live and teach an ethic of service and respect for others."
  4. "A student of Trinity Episcopal School is trained in the example of Christ and toward stewardship of a healthy body, lively soul, and discerning mind."
  (The School Profile prints a different wording; see Conflicts.)
- **Core values:** "Each of our core values - creating scholars, nurturing spirituality, and embracing diversity - guides Trinity in all we do." "Nurturing Spirituality": "Spirituality is an integral dimension of a child’s development, preparing them to share their intellectual and creative talent for the fulfillment of God’s purpose. We observe the cherished rites of the Episcopal Church, including its tradition of reason, openness, and acceptance. Our responsibility as children of God affirms our commitment to outreach and service to others." — /about-us/our-mission-core-values
- **Episcopal identity** (/spirituality/our-episcopal-identity):
  - "Trinity Episcopal School was founded upon the teachings and example of Jesus, and the rich educational tradition of the Episcopal Church."
  - "The Episcopal tradition has long held that human reason and creativity are powerful ways to discern meaning and purpose in all aspects of life."
  - "Formation is exploration, not indoctrination. Our mission is not to convert but rather to expand students' horizons and embolden them to think deeply, welcome broadly, and live nobly."
  - "Students are encouraged to take pride in who they are, where they come from, and what they believe. All members of the Trinity community are invited to seek clarity about their own beliefs and to honor those commitments more faithfully in their lives."
  - "As an institution modeled on God's grace and love, Trinity values the variety of human experience and embraces families from diverse religious, cultural, and economic backgrounds. Jesus saw all people as worthy of love and care."
  - "Students are equipped for a lifelong commitment to promote justice and peace among all people and to respect the dignity of every human being."
- **Spirituality landing page:** "As an Episcopal school, Trinity nurtures the spiritual development of each person and welcomes all to our community." and "Trinity's educational and spiritual roots are in the Episcopal Church, providing students with a compass as they ponder their place in the world. We nurture students' spirituality—whether they come from a certain faith tradition or no faith background—through school worship, religious studies, an inclusive community, and service to our neighbors." — /spirituality
- **Belonging, as beliefs in the school's own words** (/belonging): "Trinity's core value of Embracing Diversity is rooted in our Episcopal identity." "As an Episcopal school, we cherish our differences because that is where we discover the grandness of our Creator God and the uniqueness of our cultures, backgrounds, and outlooks." Then "In our work of embracing diversity at Trinity, we believe:" (four items, page order):
  1. "Identity is the dignity provided to all and is about treating everyone as a child of God"
  2. "Diversity is about the variety of people and perspectives from different backgrounds"
  3. "Belonging is about creating a welcoming community where all people feel they belong"
  4. "Equity is about fairness and supporting each person in the manner that he or she need" (the page's own wording)
- **Essential questions, in Scripture's terms** (/belonging/our-essential-questions): "The first question is about dignity, urging our young people to value themselves as made in the image of God and as unique parts of God’s creation in the world." "The second question has to do with the diversity and how both the Hebrew Bible and the New Testament call us to love our neighbors as ourselves." "We hope that by interrupting this natural process, our students will be better able to love their neighbors in the manner God has intended for all of us."
- **The Honor Code** (adopted 2003): "As a member of the Trinity Episcopal School community, I pledge to:" "Be responsible for my actions" / "Always do my best as an individual and as part of a team" / "Respect the uniqueness and gifts of others" / "Practice kindness and consideration" / "Celebrate the joyful, beautiful, and enduring" / "Not lie, cheat, or steal" / "I will follow this Honor Code and help others do the same as ambassadors of God's grace and everlasting love." — /about-us/the-honor-code
- **Statement of faith or creed:** none is published. No page prints a doctrinal statement, a creed or a list of articles of belief.
- **Denomination and memberships:** Episcopal (above). The footer on every page shows logos linking to the "National Association of Episcopal Schools", "North Carolina Association of Independent Schools", "Southern Association of Independent Schools" and "National Association of Independent Schools". *The Voice* Fall 2026: "Trinity is accredited by the Southern Association of Independent Schools, and is a member of the National Association of Independent Schools, North Carolina Association of Independent Schools, and National Association of Episcopal Schools." Profile: "Accreditation: Southern Association of Independent Schools (SAIS)".
- **Sponsoring church:** no school page names a sponsoring parish, diocese or church, or any church role in governance. What the school's own pages do say about the Episcopal Church: its "educational and spiritual roots are in the Episcopal Church" (/spirituality); chapel follows "the Episcopal Church's liturgical calendar" and hosts "visiting clergy from the Episcopal Church and other faiths" (/spirituality/chapel); "Parent Coffee with Bishop Sam Rodman", Oct 30, 2026, "9:00 AM - 9:30 AM" (calendar; no diocese or place given); one clergy trustee (section 4); St. John's Episcopal Church as a donor (Impact Report, LEAD). The 5th-grade partner, Galilee Ministries, is "a special mission of the Episcopal Diocese of North Carolina" (/spirituality/service-learning), which is a statement about a partner, not about the school.
- **Who the families are (2026-27):** Profile, "Religious Affiliation:" "Christian- 75%" (with "Christian, Baptist- 4%", "Christian, Episcopalian- 14%", "Christian, Mormon- <1% (Latter Day Saints)", "Christian, Lutheran- <1%", "Christian, Methodist- 6%", "Christian, Presbyterian- 17%", "Christian, Pentecostal- <1%", "Christian, Roman Catholic- 5%", "Christian, Non-denominational- 15%", "Christian, No denomination specified - 10%", "Christian, Other- 1%"), "Hinduism/Buddhism- <1%", "Judaism- 1%", "Muslim- <1%", "Other- 2%", "None- 4%", "Not Reported- 16%".

Not found in this research:
- Any creed or doctrinal statement (the Book of Common Prayer is named only as the worship format).
- A sponsoring or founding parish, or any diocesan role in the school.
- When the mission or the four formation questions were adopted. (second pass) Still not on a live page. LEAD: the Episcopal identity statement was "first written in 2013 and updated in 2020" (old-site article, Wayback).

### 6. What it asks of families and students

- **No faith requirement is stated for families.** The admissions pages ask for: an online application and "$100 application fee"; a standardized assessment ("WPPSI-IV" K–1, "WISC-V" 2–4, "ISEE" 5–8); "Teacher recommendations are required for all K-8 applicants."; transcripts for grades 1–8; a visit day or observation; a follow-up conference. — /admissions/applying-to-trinity. No clergy reference, statement of faith, testimony, church membership or signed belief statement appears on any public page. NOT STATED: whether the online application itself asks about religion (behind a login).
- **Welcome of all faiths and none:** "whether they come from a certain faith tradition or no faith background" (/spirituality); "welcomes all to our community" (/spirituality); "Our mission is not to convert" (/spirituality/our-episcopal-identity); "embraces families from diverse religious, cultural, and economic backgrounds" (same page).
- **Nondiscrimination naming religion:** "Trinity Episcopal School admits students of any race, color, religion, national and ethnic origin to all the rights, privileges, programs and activities generally accorded or made available to students at the School. It does not discriminate on the basis of race, color, religion, national and ethnic origin in administration of its educational and admissions policies, scholarship and loan programs, and athletic and other school-administered programs." — 2026-2027 School Profile. A longer inclusion statement appears on p. 2 of *The Voice* Fall 2026; it is not quoted here, by the site's E-for-everyone rule.
- **What every student takes part in:** Faith Studies "in every grade … each week" (/spirituality/faith-studies); the Friday K-8 Chapel for "The entire Trinity Episcopal School community" (/spirituality/chapel); for middle schoolers "a worship experience three times a week" (tile post 57). NOT STATED: an opt-out for either.
- **Conduct:** "The Honor Code is the foundation for living and working in the Trinity Episcopal School community." "Written by a group of Middle School students and adopted in 2003, the Honor Code is the only code of conduct the Trinity community has ever known and lived by." "Students are taught the purpose and expectations of the Honor Code starting in Kindergarten." Middle School Pledge: "As a child of God, I pledge that I have not cheated by giving or receiving help on this work, including plagiarizing. Moreover, I am unaware of any violation of this pledge by other students." — /about-us/the-honor-code
- **Financial support has no stated faith condition:** "All qualified families may apply for financial support through Clarity. Financial awards are based on demonstrated need as assessed by Clarity. The application for financial support has no bearing on admission." — /admissions/tuition-financial-support. No church-member discount is mentioned.
- **Staff, as contrast:** "Rather than draw boundaries around what it means to be faculty or staff, “staculty” is an inclusive reflection of our shared work of creating scholars, nurturing spirituality, and embracing diversity." — /about-us/career-opportunities. No faith requirement for staff is stated; no job posting was open to read. (second pass) The postings open on 2026-11-30 ask for "a commitment to our three primary values of scholarship, diversity, and spirituality", and none asks for a statement of faith, church membership or a denomination (second-pass file, Gap 1).
- **Trustees, as contrast:** no faith requirement or church appointment is stated (/about-us/school-leadership).

Not found in this research:
- Any faith question on the application, or any parent interview about faith (the "Follow-Up Conference" is described as sharing what the school learned about the child).
- A family handbook, enrollment contract or parent agreement on the public site.
- An attendance or opt-out rule for chapel or Faith Studies.
- A faith requirement for staff or trustees. (second pass) Staff: none in the eight open postings (2026-11-30). Trustees: still not stated.

### 7. Service and missions

- "Trinity students are becoming good citizens of the world as they answer the call to love their neighbors." "Each grade partners with a community organization whose mission and services are related to curricular goals. Our students address real community needs in ways that are connected to and informed by their classroom learning." — /spirituality/service-learning
- Faith framing: "Service learning is integral to this work. The calling, however, transcends any program or curriculum and even one's years at Trinity." — /spirituality/our-episcopal-identity. "Our responsibility as children of God affirms our commitment to outreach and service to others." — core values. "Our service learning program matches each grade level to a service partner" (cut short) — /belonging/our-essential-questions.
- **Partners by grade** (/spirituality/service-learning, tab panels):
  - Kindergarten: "Service Learning Partner: Nourish Up". "Kindergarten students will participate in the Meals on Wheels program each week as they deliver nutritious meals to individuals in the community who are unable to obtain or prepare their meals because of age or infirmity."
  - 1st Grade: "Service Learning Partner: Nourish Up". "During the year, students will have an opportunity to visit the Nourish Up Food Pantry at First Presbyterian Church and help to stock the shelves for those in need." First graders "will lead Trinity in a Food Drive in November."
  - 2nd Grade: "Service Learning Partner: InReach". Students "will build relationships with differently-abled adults involved in the self-advocacy class at the Baxter St. community center location and at Covenant Presbyterian Church." "InReach customers will visit Trinity once a month".
  - 3rd Grade: "Service Learning Partner: Roof Above". "Each month, they walk a mile to the Urban Ministry Center where they work with our homeless neighbors in Charlotte."
  - 4th Grade: "Service Learning Partner: Children of the World Learning Center". (second pass) The tab also carries a theme line: "Service Learning Theme: Learn about the developmental stages of preschoolers, understand the nature of bilingual education, and model what it looks like to be active learners." It has no activity paragraph.
  - 5th Grade: "Service Learning Partner: Galilee Ministries of East Charlotte". "Housed in the former St. Andrew’s Episcopal Church on Central Avenue, Galilee Ministries is a special mission of the Episcopal Diocese of North Carolina and works with other non-profits to provide services to refugees, immigrants, migrants, and neighbors in East Charlotte."
  - 6th Grade: "Service Learning Theme: Feeding Our Neighbors"; "Service Learning Partner: 8th Street Friendship Garden, Charlotte Community ToolBank, and NourishUp."
  - 7th Grade: "Service Learning Theme: Understanding Our Neighbors"; "Service Learning Partner: Crisis Assistance Ministry, Hope Haven, First Ward Child Development Center".
  - 8th Grade: "Service Learning Theme: Advocacy and Social Action"; year-long advocacy "culminating in a capstone advocacy trip to Washington, DC." (spring; the Social Issues Seminar tile says "in May").
- **Count:** "10" over "Service-learning partners" — /about-us/trinity-at-a-glance. INFERENCE: the ten are the distinct organizations on the tabs, counting Nourish Up once.
- **Chapel tie-ins (calendar):** "K-8 Chapel (Service Learning and Eucharist)", Sep 4, 2026; "K-8 Chapel (Blessing of the Cans)", Nov 20, 2026. INFERENCE: the Blessing of the Cans relates to the 1st-grade November food drive; no page says so.
- **Parents help:** "Room parents and grade coordinators keep families up-to-date on classroom activities and opportunities to volunteer, including driving students to their service-learning partners." — /community/parents-association
- **Leadership through service:** "It begins in Lower School with service-learning partnerships that teach students about real needs in the community — food insecurity, housing, etc., — and their roles in helping neighbors." — K-8 Advantage tile (post 25)
- **Profile:** "K- 8 Service Learning: Curriculum & Community Partnerships, Community Garden and Aquaponics Program".
- **Partners in the news (dated, Jan 8 2026):** an 8th-grade panel included "Joe Hamby, Director of Community Education at Roof Above, a service-learning partner of Trinity’s 3rd Grade" and "The Rev. Emily Parker, executive director of Galilee Ministries of East Charlotte, a service-learning partner of 5th Grade that offers space for community organizations and houses a Nourish Up food pantry."
- **History of service:** see section 9 (the 2001 banners for St. Paul's Chapel).

Not found in this research:
- Any service-hour requirement or count.
- Mission trips (none described; the 8th-grade trip is advocacy).
- Activities for the 4th-grade tab beyond its theme line (the tab has no activity paragraph; confirmed in the second pass).
- Whether any service day is school-wide.

### 8. Parent spiritual life

- **Bishop's parent coffee:** "Parent Coffee with Bishop Sam Rodman", Friday, Oct 30, 2026, "9:00 AM - 9:30 AM" (calendar event pop-up; no place, no description). It follows that morning's "K-8 Chapel (All Saints Day with Eucharist)", 8:05–9:00 AM, Gym.
- **Grandfriends' Day:** "K-8 Chapel (Grandfriends' Day)", Friday, May 7, 2027 (calendar). (second pass) CONFIRMED from its pop-up: "10:30 AM - 11:15 AM", "Gym" (the first pass had inferred 10:30 a.m. from the UTC time stamp). "When Trinity grandfriends visit each May, parents help with check-in, coordinating parking, and photographing the special day." — /community/parents-association. Also "Grandparents' Coffee", Nov 13, 2026 ((second pass) "9:00 AM - 10:00 AM", "Dickson Dining Hall").
- **Parents' Association:** "As a Trinity Episcopal School parent, you are automatically a member of the Parents' Association!" "The PA holds its monthly meetings on the first Thursday of each month at 8:00 a.m., in the Trinity Extended Day room." "Be sure to read Good News each week for PA news." — /community/parents-association. No prayer or faith role is stated.
- **Service with children:** first graders "and their parents will have the opportunity to deliver groceries to our neighbors who are unable to obtain food because of age or infirmity." — /spirituality/service-learning (1st Grade tab)
- **Open house framing:** "learn more about Trinity's core values of creating scholars, nurturing spirituality, and embracing diversity." — /admissions/admission-events-tours
- **State of the School (dated, Feb 11 2026):** a webinar for parents with "updates on Trinity’s governance, finances, admissions, and core values of academics, diversity, and spirituality", including the Head Chaplain's report (see LEADS). The 2026-27 calendar lists "State of the School" on Feb 4, 2027.

Not found in this research:
- A parent Bible study, prayer group, parent worship service, or invitation for parents to attend chapel. (second pass) Still none on a live page. LEAD (old site, 2018): the Friday chapel gathered "faculty, staff, students and parents".
- A public archive of the weekly "Good News" email.
- What the bishop's coffee is about, or where it is held.

### 9. History of the faith identity

- "Founded: 2000" — Profile; "2000" over "Year of Trinity's founding" — /about-us/trinity-at-a-glance. "Trinity graduated its first eighth-grade class in June 2004." — Profile.
- **Founding head of school, a priest:** "Oats, Trinity’s founding head of school" and "Father “Smokey” Oats" — news, Sep 10 2026, "25 Years After 9/11, Trinity's Hands Still Touch Ground Zero". In 2001 (the school's second year) "The school was still operating out of “learning cottages” and could only pick up one TV channel."
- **The 9/11 banners (2001):** "Three days after the attacks, Trinity students and families gathered on the field and outdoor court—where the main school building now stands—to paint messages of hope, love, and support on large canvas banners." "Trinity’s banners were among the first to be delivered to St. Paul’s Chapel near Ground Zero." "That banner is still in place at St. Paul’s in a permanent memorial to the attacks." "As a school whose Episcopal identity calls its community to action, Trinity looked for ways to help." — same post
- **Honor Code, 2003:** "Written by a group of Middle School students and adopted in 2003" — /about-us/the-honor-code
- **25th anniversary:** the True North campaign's public phase began "in September 2025 to coincide with the 25th anniversary of Trinity’s ribbon-cutting ceremony." — *The Voice* Fall 2026

Not found in this research:
- The founders' church ties or any founding parish. (second pass) PARTLY: the school's linked campus history (Spring 2025 *Voice* article "LANGSTON HUGHES SLEPT HERE", linked from the Feb 12 2026 news post) says "a group of families looking to open an Episcopal School in Charlotte" approached the city in 1997. No parish is named.
- When the Faith Studies program or the chaplaincy took its present form.

### 10. Anything else

- **Interfaith experience (dated, Jan 15 2026):** students in grades 2–8 watched the Walk for Peace, "the group of Buddhist venerable monks", pass near school; "One venerable monk, noticing a group of Trinity students, broke away from his group to bless the students as he moved along the route." — news, "Students Witness Walk for Peace During Charlotte Visit"
- **The chaplain on the AI task force (dated, Jun 8 2026, reprinted from *The Voice* spring 2026):** "As a chaplain, Moorman feels a responsibility to bring that theological grounding to the task force discussions, even if he concedes that he “may be swimming against the current.”" The post calls him "Middle School and Musical Chaplain".
- **Staff grant (dated, Mar 10 2026):** the Light the Fire grant went to "Middle School and Music Chaplain Matt Moorman" for a pilgrimage to Scotland (section 2). Season and year only.
- **Academics framing:** "Academic excellence is a hallmark of Episcopal schools." — /academics. "Trinity’s academic program brings all members of the school community to a richer intellectual, spiritual, social, physical, and aesthetic awareness" (cut short) — /academics. "Middle School is a time of profound growth and transition for children intellectually, physically, socially, emotionally, and spiritually." — /academics/middle-school. Middle School electives "cultivate our missional goal of stewarding healthy bodies, lively souls, and discerning minds." — tile post 64.
- **Belonging events tied to chapel:** "Freedom Fete is an annual celebration, occurring around Martin Luther King, Jr. Day in January, dedicated to celebrating the work of those who lead the struggle for social justice" (cut short) — /belonging/celebrating-diversity; calendar pairs it with "K-8 Freedom Fete Chapel" (Jan 27, 2027) and a "K-8 Chapel (MLK Chapel)" (Jan 15, 2027).
- **Episcopal Identity on the homepage:** "Trinity instills a sense of belonging and purpose within the hearts and minds of our young people." and "Rooted in our Episcopal Identity, Trinity's core value of Embracing Diversity welcomes and celebrates the differences in our community and the broader world." — homepage tiles.
- **Placeholder copy:** the four tiles on /spirituality (Our Episcopal Identity, Faith Studies, Chapel, Service Learning) and the three on /about-us all carry the same sentence, "Our collaborative, experiential classrooms utilize the workshop model to give students voice and choice." It is template text, not a description of those pages, and should not be quoted as one.
- **Enrollment for context:** "419" over "Total 26-27 enrollment (K-8)" — /about-us/trinity-at-a-glance; "Enrollment: 419" — Profile.

---

## Conflicts between the school's own pages

1. **Chaplain email links.** On /spirituality the email icon under "The Rev. Matt Moorman" and under "Sarah Barton Thomas" links to `mailto:lpeery@tescharlotte.org`, the same address as the Head Chaplain's. The directory list and profile pop-ups give `mmoorman@tescharlotte.org` and `sthomas@tescharlotte.org`. The directory is the source for each person's own address; the /spirituality links look like a copied template.
2. **The Middle School Chaplain's title, three ways.** "Middle School and Music Chaplain" (/spirituality; news Mar 10 2026), "Middle School Chaplain, Music Chaplain" (directory and profile pop-up), "Middle School and Musical Chaplain" (news Jun 8 2026). The Lower School chaplain is "Lower School Chaplain and Dean of Community Life" on /spirituality and "Lower School Chaplain, Lower School Dean of Community Life" in the directory. The Head Chaplain is "The Rev. Lindsey Peery" (/spirituality, leadership), "Lindsey Peery" (directory) and "Rev. Lindsey Peery" (commencement news).
3. **Who is the Lower School Chaplain.** "the hiring of Lower School Chaplain Father Mitchell Felton" (news, Feb 11 2026) and a commencement blessing from "Rev. Lindsey Peery, Chaplain Matt Moorman, and Father Mitchell Felton" (news, Jun 1 2026), versus Sarah Barton Thomas as "Lower School Chaplain" (/spirituality and the directory, 2026-27). Probably a staff change between years; no page says so. Worth asking.
4. **Mission wording.** Page: "As faculty and families influence young lives, students themselves are affirmed as ambassadors of grace, and as citizens who live and teach an ethic of service and respect for others." and "trained in the example of Christ and toward stewardship of a healthy body, lively soul, and discerning mind." Profile: "As faculty and families together influence young lives, students themselves will be affirmed as ambassadors of grace, citizens who live and teach an ethic of service and respect for others." and "trained in the example of Christ and toward a stewardship of healthy body, lively soul and discerning mind." The Profile also joins the first two paragraphs ("A student of Trinity is challenged…").
5. **Maundy Thursday chapel.** The Academic Calendar PDF (updated 7/31/2026) lists "25 - Maundy Thursday Chapel / Half Day" in March 2027. The online calendar shows "Half-Day Dismissal" on Thursday, March 25, 2027 but no chapel.
6. **Every Friday, in the Gym?** /spirituality/chapel puts K-8 Chapel in the Gym every Friday. The 2026-27 calendar holds two K-8 chapels on Wednesdays ("K-8 Freedom Fete Chapel", Jan 27; "K-8 Chapel (Ash Wednesday)", Feb 10, room "CCA"), and some Fridays have no K-8 chapel. Not a real contradiction (the rule has calendar exceptions), but a card should not promise every Friday in the Gym without that note. (second pass) Two more room exceptions: Blessing of the Pets on "Trinity Field" (Oct 2) and Palm Sunday in the "Courtyard and Gym" (Mar 19 2027).
7. **3rd-grade partner's name.** The tab heading says "Service Learning Partner: Roof Above"; its text says students partner "with the Urban Ministry of Charlotte" and walk "to the Urban Ministry Center". The Jan 8 2026 news post calls Roof Above "a service-learning partner of Trinity’s 3rd Grade."
8. **Accreditation.** The Profile lists only "Accreditation: Southern Association of Independent Schools (SAIS)". The Feb 2026 news post describes "the school’s self-study through the National Association of Episcopal Schools as part of Trinity’s accreditation" (dated). *The Voice* calls SAIS the accreditor and NAES a membership.
9. **The Faith Studies page prints its third question twice**, the second time as "“Who are we together?” We care for each other as one people. (Belonging)". A layout slip, not a difference in content.
10. **Outside the topic but seen.** The commencement post's summary on the news board says `including 31 "lifer" students` while the article and *The Voice* say `one of 30 Trinity “lifers"` (code spans, because the served text carries its own straight quotes). The Feb 2026 post gives "Director of Diversity, Equity, and Belonging Ayeola Elias" and "Director of Admission and Financial Support Fé Vivas Patriciu"; the 2026-27 pages give "Assistant Head of School for Belonging and Community Engagement" and "Chief Enrollment Officer". The June 2026 commencement names "Board of Trustees Chair Eugene Brown"; the 2026-27 board lists him as "Past Chair".

---

## Method: card-by-card assessment

Pages were rendered with Playwright (`waitUntil: 'domcontentloaded'` plus a 4-second wait) and saved as HTML and text. The Finalsite tiles are `<button>` launchers, not links, so their text was read from the pop-up endpoints, not by clicking. Hidden tab panels (/spirituality/service-learning) and accordions were read from the saved HTML. The directory (element 2822) holds 83 people on one page, each with a visible email; five profile pop-ups were read to confirm the chaplains' and head's emails from `FS.util.insertEmail`. The calendar was read from element 2820 for August 2026 to June 2027 (253 events), skipping out-of-range day boxes and de-duplicating by occurrence id. Event times in the occurrence ids are UTC; the 17 event pop-ups read show local times (for example 12:05Z = "8:05 AM"). A time given without a pop-up (Grandfriends' Day chapel) was marked INFERENCE; the second pass confirmed it from its pop-up. No page was rate-limited (no 429s).

**Changes since the 2026-11-14 crawl.** The faith pages (/spirituality and its four subpages), the mission page, the Honor Code, School Leadership, the directory and both PDFs are unchanged in content. The news board added one post (Nov 16, 2026, "Local Educators Study Trinity's Literacy Curriculum", no faith content), and the calendar's default view moved by two weeks. *The Voice* Fall 2026 and the Paycom job board were not in the 11-14 crawl.

| Card | Distinct checkable facts | Verdict |
|---|---|---|
| 1. Chapel & Worship | About 20: K-8 Chapel Fridays, Gym, 8:05–8:45; who speaks (chaplains, staculty, Episcopal and other-faith clergy); students lead prayers, readings, music; liturgical and multi-faith services; LS K-2 Tuesdays and 3-5 Thursdays every other week; MS Wednesdays, CCA, 8:05–8:30; Greet the Week Mondays, Courtyard, with the Lord’s Prayer; MS worship three times a week; Book of Common Prayer and Revised Common Lectionary; two Eucharists; Ash Wednesday, Lessons and Carols, Palm Sunday, Easter, All Saints, Advent; Diwali and High Holy Days chapels; Baccalaureate; Moving Up chapel; ensembles at chapel | Stands on its own; the strongest card. Gaps: attendance rule, LS rooms |
| 2. Bible & Faith Classes | About 9: Faith Studies weekly in every grade; Bible plus world faiths; LS content; MS Hebrew Scriptures (6), Christian Narratives (7), World Religions (8); chaplains integrate faith coursework; four formation questions with answers; Seminar uses the same questions; worship texts | Stands on its own, but MS courses are names only. No teacher, translation or opt-out |
| 3. Retreats | About 3: 6th-grade retreat at Camp Kanuga; MS Koinonia Community Builder Retreat (Crowders Mountain, one day, August 2026); 4th–8th overnight trips (not faith retreats) | Thin. Could be a short card only if the two retreats are enough; otherwise fold into Small Groups |
| 4. Small Groups & Discipleship | About 7: 12 Tribes of Trinity (3–5, Biblical name, 2 adults each); Koinonia advisory groups (6–8); 8th-grade Koinonia leaders and their commencement traditions; Koinonia Representatives; Spirituality and Chapel Music club; Honor Council; Spirituality Award | Stands on its own as a short card |
| 5. What the School Believes | About 20: four-paragraph mission; three core values with the Nurturing Spirituality text; Episcopal identity (founded on Jesus' teaching; "not to convert"); welcome of all faiths and none; four Belonging "we believe" items; essential questions in Scripture's terms; Honor Code; NAES, NCAIS, SAIS, NAIS; 2026-27 religious affiliation figures. No statement of faith | Stands on its own. It has no `articles` (no creed); the belonging items fit `tenets`, the formation questions fit `outcomes` |
| 6. Sponsoring Church | About 4, none of them a sponsor: Episcopal roots; bishop's parent coffee; one clergy trustee; St. John's as a donor (LEAD) | Does not stand. The card needs a named church and the school's own relationship sentence, and no page gives one. Omit the card; carry the Episcopal ties on card 5 and the question on Ask |
| 7. What It Asks of Families | About 10: application steps with no faith item; welcome of all faiths and none; "not to convert"; nondiscrimination naming religion; Faith Studies and chapel for every student; Honor Code and MS Pledge; need-based aid with no faith condition; staff and trustee requirements NOT STATED | Stands on its own, mostly as published "no" rows and NOT STATED chips (application form, opt-out, staff, trustees) |
| 8. Service & Missions | About 18: nine grade tabs with partners and themes; faith framing; "10" partners; Galilee Ministries as an Episcopal Diocese mission; church sites used (First Presbyterian, Covenant Presbyterian); service chapel with Eucharist; Blessing of the Cans; parents drive; 8th-grade advocacy trip in May; two partner leaders on the Jan 2026 panel | Stands on its own; strong. Gap: no hour rule, no mission trips |
| 9. Who Leads Spiritual Life | About 6 people: Head Chaplain, MS and Music Chaplain, LS Chaplain and Dean of Community Life, LS Chapel Music Assistant, Head of School, Head of Middle School, with published emails; one clergy trustee; a visiting chaplain | Stands on its own as a list. Title variants and the 2025-26 LS chaplain need dev notes |
| 10. Faith Life for Parents | About 4: bishop's parent coffee (Oct 30, 2026); Grandfriends' Day chapel (May 2027); PA open to every parent (no faith role); parents deliver groceries with 1st graders | Thin. Better folded into card 7 or Ask than shipped alone |
| 11. Ask the School | Not fact-based. Well-grounded questions: is chapel or Faith Studies required, and can a family opt out; does the application ask about religion; who teaches Faith Studies in each grade, and what do Hebrew Scriptures, Christian Narratives and World Religions cover; who may receive communion at a school Eucharist; what the Kanuga retreat includes and whether all 6th graders go; what Koinonia groups do; is there a sponsoring parish or diocesan tie; what the bishop's parent coffee is; who is the Lower School Chaplain this year; are parents welcome at chapel; is there a parent prayer or study group; is Maundy Thursday chapel on the calendar | About 12 questions |

**Material that fits none of the eleven cards.**
- **Greet the Week** is a weekly worship gathering that is not called chapel. It fits card 1 if that card can carry a non-chapel row.
- **The school's religious-affiliation figures** (Profile) describe the families, not the school's beliefs. They would suit a stat tile (for example "Christian, Episcopalian- 14%" and "None- 4%") or a note on card 7.
- **The Honor Code** is a conduct code framed by faith ("ambassadors of God's grace"). It fits card 7 (asks of students) or card 5 (what the school holds). It should go on one, not both.
- **The Episcopal identity without a sponsoring church.** Trinity names the Episcopal Church as its tradition but no parish or diocese as its sponsor. The Sponsoring Church card cannot carry that honestly, so the identity material belongs on card 5.
- **Interfaith and history items** (the Walk for Peace, the 9/11 banners for St. Paul's Chapel, the founding head of school as a priest) have no card. They could be a sentence in the section's lead.

### Quotes re-checked against the raw downloads

Each was searched for, whitespace normalized, in today's download it is attributed to, and matched:

1. "The entire Trinity Episcopal School community gathers in the Gym every Friday for K-8 Chapel…" — /spirituality/chapel
2. "In addition to the K-8 Chapel, Lower School students attend biweekly chapel services during the week, and Middle School attends weekly chapel on Wednesdays." — /spirituality/chapel
3. "Students participate in a worship experience three times a week: Greet the Week on Mondays…" through "…the Revised Common Lectionary and other resources for daily worship." — tile `/fs/elements/4985`, post 57
4. "All Trinity students in every grade receive instruction in Faith Studies in the classroom each week." — /spirituality/faith-studies
5. "As God’s servants, our purpose is to seek justice, practice kindness and walk humbly." — /spirituality/faith-studies
6. "Formation is exploration, not indoctrination. Our mission is not to convert…" — /spirituality/our-episcopal-identity
7. "We nurture students' spirituality—whether they come from a certain faith tradition or no faith background—…" — /spirituality
8. Mission paragraphs 1–4 — /about-us/our-mission-core-values
9. "We observe the cherished rites of the Episcopal Church, including its tradition of reason, openness, and acceptance." — /about-us/our-mission-core-values
10. "Greet The Week: Monday mornings, the school gathers as a community to begin the week with songs, Bible verses, the Lord’s Prayer and announcements." — School Profile PDF (`pdftotext -raw`)
11. "Middle School- Art, PE, Hebrew Scriptures (6), Christian Narratives (7), World Religions (8)…" — School Profile PDF
12. "Based on the Biblical 12 Tribes of Israel, Trinity Tribes are co-ed groups…" and "Each Tribe is led by 2 adult staculty members." — tile `/fs/elements/4329`, post 41
13. "Housed in the former St. Andrew’s Episcopal Church on Central Avenue, Galilee Ministries is a special mission of the Episcopal Diocese of North Carolina…" — /spirituality/service-learning (5th Grade panel)
14. "As a child of God, I pledge that I have not cheated…" — /about-us/the-honor-code
15. "Trinity Episcopal School admits students of any race, color, religion, national and ethnic origin…" — School Profile PDF
16. "the hiring of Lower School Chaplain Father Mitchell Felton" — news, Feb 11 2026
17. "followed by a blessing from Trinity chaplains Rev. Lindsey Peery, Chaplain Matt Moorman, and Father Mitchell Felton." — news, Jun 1 2026
18. "Parent Coffee with Bishop Sam Rodman", "9:00 AM", "9:30 AM" — calendar event pop-up, Oct 30 2026
19. "K-8 Chapel (All Saints Day with Eucharist)" and "K-8 Chapel (Service Learning and Eucharist)" — calendar month grids (Oct and Sep 2026)
20. "25 - Maundy Thursday Chapel / Half Day" — Academic Calendar PDF
21. Staff rows: Peery, Moorman, Thomas, Sauder, Sherrill, Onze titles and emails — directory list; the first five also against their profile pop-ups' `insertEmail` arguments

A script then checked every double-quoted passage in the Findings, Sources and Conflicts sections (369 passages, split at each `…`) against the full set of today's downloads, whitespace normalized. All matched except two short figure labels the script paired wrongly because the figure before each is under six characters ("10" / "Service-learning partners" and "2000" / "Year of Trinity's founding" on /about-us/trinity-at-a-glance); both were then confirmed by hand. Event times were matched against the pop-ups' displayed text, whose `<time>` elements also carry the local offset (for example `2026-09-11T08:05:00-04:00`). Two passages whose served text mixes curly and straight quotes are shown in code spans and were checked by eye.

### Re-verification 2026-11-30 (/faith-life)

A fresh download on 2026-11-30 of the fifteen pages the cards would cite (/spirituality and its
four subpages, Our Mission & Core Values, The Honor Code, School Leadership, Trinity At a Glance,
Middle School, Beyond the Classroom, Applying to Trinity, Tuition & Financial Support, Belonging,
Parents' Association), five pop-up tiles (`/fs/elements/4985` posts 57 and 58, `4329` posts 36 and
41, `4123` post 25), five directory profile pop-ups and the 2026-2027 School Profile PDF. Every
page returned 200, with no 429s. Forty-seven passages the cards would print were checked against
those downloads with whitespace normalized, and all 47 matched: the four mission paragraphs, the
Nurturing Spirituality value, the Episcopal identity lines, the /spirituality welcome, the four
chapel-page sentences, the Middle School worship and liturgy sentences, the Faith Studies lines
and the four formation answers, the 12 Tribes and Koinonia lines, the student-led services line,
the Kanuga caption, the service-learning purpose and the Galilee Ministries line, the "10"
partners label, the four Belonging "we believe" items, the teacher-recommendation and
financial-support lines, the Middle School Pledge, the clergy trustee, the chaplains' titles and
the Parents' Association line. In the PDF: "Chapel: K-2 & 3-5 Bi-Weekly Chapel; 6-8 Weekly Chapel;
K-8 Weekly Chapel", "Greet The Week: Monday mornings…", the Middle School enrichments with Hebrew
Scriptures (6), Christian Narratives (7) and World Religions (8), "Religious Affiliation:" with
"Christian, Episcopalian- 14%" and "None- 4%", and the nondiscrimination statement. The directory
pop-ups decode (`FS.util.insertEmail`, reversed) to lpeery@, mmoorman@, sthomas@, ssauder@ and
isherrill@tescharlotte.org, as recorded. No value moved. The calendar days, times and rooms were
read on 2026-11-29 and 2026-11-30 by the two passes and were not read a third time.
