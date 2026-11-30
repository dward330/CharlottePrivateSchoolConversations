var e=`trinity-episcopal`,t=`faith-spiritual-life`,n=8,r=[{subtopic:`Official Site Research`,source_file:`Trinity Episcopal School - Faith and Spiritual Life - Official Site Research.md`,preview:`# Trinity Episcopal School — Faith & Spiritual Life — Official Site Research site map, plus the four giving pages the site map omits, the homepage and all 15 posts on the news board, was rendered fresh today in headless Chromium (Playwright) and saved as HTML and text; hidden tab and accordion panels were read from…`,text:`# Trinity Episcopal School — Faith & Spiritual Life — Official Site Research

site map, plus the four giving pages the site map omits, the homepage and all 15 posts on the
news board, was rendered fresh today in headless Chromium (Playwright) and saved as HTML and
text; hidden tab and accordion panels were read from the saved HTML. Finalsite click-to-open
tiles were read through their pop-up endpoints (\`/fs/elements/<id>?is_popup=true&post_id=<n>&show_post=true\`).
The faculty and staff directory (element 2822) and five profile pop-ups, the school calendar
(element 2820) month by month from August 2026 to June 2027, and 17 calendar event pop-ups were
read with \`curl\`. The documents the site links (the 2026-2027 School Profile, the 2026-27
Academic Calendar, the Impact Report 25-26, the Fall 2026 issue of *The Voice*) were downloaded
and read with \`pdftotext\`. Requests to the school's site were spaced at least 6 seconds apart. An
orientation crawl of 2026-11-14 (\`reports/trinity-site-2026-11-14/\`) was used only to find pages;
no fact below comes from it.

**The school.** Trinity Episcopal School, Charlotte, NC, grades K–8. Confirmed by the site
footer on every page, "750 E. 9th Street Charlotte NC 28202 Phone: 704.358.8101", and by the
2026-2027 School Profile: "Location: 750 E. 9th Street, Charlotte, NC 28202; First Ward Garden
District of Charlotte’s Center City". /about-us: "Trinity Episcopal School, an independent K-8
school in the First Ward neighborhood of uptown Charlotte, North Carolina". Only
\`tescharlotte.org\` was used; schools of the same name in Richmond, Austin, New Orleans and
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

Base for every relative URL below: \`https://www.tescharlotte.org\`. A
\`/fs/resource-manager/view/<id>\` path is a document the school's site links to.`},{subtopic:`Source URLs`,source_file:null,preview:'### Pages read (all 2026-11-29, base `https://www.tescharlotte.org`) | URL | Title | Holds | |---|---|---| | /spirituality | Spirituality | Episcopal roots; welcomes students "from a certain faith tradition or no faith background"; the three School Chaplains with titles (the four section tiles under it carry…',text:`### Pages read (all 2026-11-29, base \`https://www.tescharlotte.org\`)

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
| /about-us/staculty + \`/fs/elements/2822\` profile pop-ups (\`?const_id=<id>&show_profile=true\`, 5 people) | Staculty (directory, 83 entries, one page) | Three chaplains and a Lower School Chapel Music Assistant, with published emails |
| /about-us/trinity-at-a-glance | Trinity At a Glance | "10 Service-learning partners"; founding year 2000 |
| /about-us/calendar, /calendar + \`/fs/elements/2820?cal_date=2026-08-01 … 2027-06-01\` (11 months) | Calendar | Every chapel by division, Greet the Week, liturgical chapels, the bishop's parent coffee, the Koinonia retreat, Baccalaureate |
| \`/fs/elements/2820?occur_id=<id>&show_event=true\` (17 events) | Calendar event pop-ups | Times and rooms only; no descriptions |
| /about-us/career-opportunities + its embedded Paycom job board | Career Opportunities | "nurturing spirituality" in the staculty definition; no open positions listed today |
| /about-us/news (board element 2816, \`?start_row=0\`, \`9\`, \`18\`) and all 15 posts | News | State of the School (Feb 2026), Light the Fire grants (Mar 2026), commencement (Jun 2026), 9/11 history (Sep 2026), 8th-grade panel (Jan 2026), AI task force (Jun 2026), Walk for Peace (Jan 2026) |
| /academics | Academics | "Academic excellence is a hallmark of Episcopal schools." |
| /academics/lower-school + tiles \`/fs/elements/4328\` and \`4329\` (posts 31–41) | Lower School | Faith Studies tile; 12 Tribes of Trinity tile; ensembles perform at chapels |
| /academics/middle-school + tiles \`/fs/elements/4981\` and \`4985\` (posts 49–64) | Middle School | Koinonia advisory groups; Middle School Faith Studies tile (worship three times a week, Book of Common Prayer, Revised Common Lectionary); Social Issues Seminar |
| /academics/student-support | Student Support | Counselors work "alongside our teachers, chaplains, and Learning Catalysts" |
| /academics/beyondclassroom | Beyond the Classroom | "6th Grade retreat to Camp Kanuga in Hendersonville" (photo caption); other grade trips |
| /admissions, /admissions/applying-to-trinity, /admissions/tuition-financial-support, /admissions/admission-events-tours, /admissions/the-k-8-advantage + tiles \`/fs/elements/4123\` (posts 23–28) | Admissions | Application steps (no faith item); open-house framing; students "lead grade-level and schoolwide services" |
| /belonging, /belonging/our-essential-questions, /belonging/celebrating-diversity | Belonging | "Creator God"; four "we believe" statements; the essential questions framed in Scripture; Freedom Fete |
| /community, /community/parents-association, /community/alumni (with the embedded *Voice*), /community/athletics, /community/trinity-extended-day, /community/wildcat-summer-camp | Community | Parents' Association (no faith role stated); *The Voice* Fall 2026 embed |
| /give, /give/trinity-fund (+2 subpages), /give/true-north (+1), /give/ways-to-give, /give/ways-to-give/angel-fund, /give/ways-to-give/staculty-appreciation-fund | Giving | Nothing on faith beyond the mission; the Angel Fund is an emergency fund |
| / (homepage), /quick-links, /site-map, /accessibility-statement, /privacy-policy | Site chrome | Footer address; NAES, NCAIS, SAIS and NAIS logos in the footer |

### Linked documents read

| Link on the school site → file | Document | Date on it |
|---|---|---|
| /fs/resource-manager/view/580132e3-7a1d-4fe7-b44e-a086ea994817 (the "School Profile" button on /about-us/trinity-at-a-glance) → \`26-27SchoolProfile.pdf\` | 2026-2027 School Profile | "2026-2027"; byte-identical to the 2026-11-14 copy |
| /fs/resource-manager/view/a87b821d-0990-478b-bd01-6d05b4ad1ca3 ("2026-2027 Printable Calendar" on /about-us/calendar) → \`26-27AcademicCalendar-UpdatedJuly2026.pdf\` | 2026-27 Academic Calendar | "Updated 7/31/2026 (Dates subject to change)"; byte-identical to the 11-14 copy |
| \`https://drive.google.com/file/d/117dozl5K3V5Sn8rPanAG_RjK0cYUA8_5/view\` (the news board's "Impact Report for 25-26 Trinity Fund and True North Campaign", Oct 1 2026) | Impact Report ’25-’26 | 2025-26; text identical to the 11-14 copy |
| \`https://heyzine.com/flip-book/947906b388.html\`, embedded on /community/alumni under "Fall 2026" → its PDF on the heyzine CDN | *The Voice*, Fall 2026, "Vol. 13 2026" | Fall 2026 (PDF made Nov 12, 2026). Has a text layer, so quoted |
| /fs/resource-manager/view/7ab82e83-…, 6f3aab37-…, a83bab33-… | Aquaponics article (*The Voice* 2026); WiredforTechnology.pdf; DiverseLearners.pdf ("A Welcome Place for Diverse Learners") | No faith content (checked) |

### Could not read

- **Online inquiry and application** (FACTS admission portal, from /admissions and /admissions/applying-to-trinity): login required. Whether any application form asks about religion is unseen.
- **FACTS Family Portal** (\`tesc-nc.client.renweb.com\`, Quick Links): login required. Any family handbook, enrollment contract or parent agreement would be there or nowhere public; none is linked on the public site.
- **"Good News"**, the weekly parent email named on /community/parents-association: no public archive is linked. \`/email-archive\` and \`/good-news\` return 404 (guessed addresses, not school links).
- **\`/sitemap.xml\`**: 404. The /site-map page was used instead.
- **Job postings**: the Paycom board embedded on /about-us/career-opportunities listed no open positions on 2026-11-29. (second pass) On 2026-11-30 the same board lists "8 Results"; their staff expectations are recorded in the second-pass file, Gap 1. One posting (234441) still names "the 2025-26 academic year".
- **Videos**: the homepage "TES-timonies" parent and alumni videos have no transcript.
- **Calendar event pop-ups** give time and room only; none describes a service.
- **Site search**: not used in this pass. (second pass) Used: 28 queries and two full sweeps. It indexes page text only and holds six unlinked pages (LEADs, none with new faith text).
- Not read as off-topic: the Clarity financial-aid guide and the tuition refund plan (Google Drive), the FLIK menu and the Spirit Shack store.

### LEADS only (dated, superseded, or not a card source)

- **A Lower School chaplain named in 2025-26 who is not on the 2026-27 pages.** "Head Chaplain Lindsey Peery shared updates on Trinity’s spirituality core value, including the hiring of Lower School Chaplain Father Mitchell Felton, and the creation of a Chapel Music Affinity Group in Middle School, and the school’s self-study through the National Association of Episcopal Schools as part of Trinity’s accreditation." — news, Feb 11 2026, "Building the Next Chapter". The June 1, 2026 commencement post names him again among the chaplains. The live /spirituality page and the directory list Sarah Barton Thomas as Lower School Chaplain and do not list him. LEAD: dated; treat him as 2025-26 staff.
- **The NAES self-study** (same Feb 2026 post): dated; no 2026-27 page says where it stands.
- **The Chapel Music Affinity Group** (same post): dated; the 2026-27 School Profile lists a "Spirituality and Chapel Music" club, which may or may not be the same group.
- **St. John's Episcopal Church in the Impact Report** donor lists ("St. John's Episcopal Church (8)") and under "Restricted Gifts". The report's legend explains only \`*\` (first-time donors) and \`+\` (faculty and staff donors); what "(8)" means is not stated. LEAD: a donor listing, not a stated relationship.
- **Dated news used as dated facts below**: the commencement (Jun 1 2026), State of the School (Feb 11 2026), Light the Fire (Mar 10 2026), Walk for Peace (Jan 15 2026) and the 8th-grade panel (Jan 8 2026) describe 2025-26. They are marked with their dates.

---`},{subtopic:`Findings`,source_file:null,preview:`### 1. Chapel and worship - "Chapel services at Trinity highlight that we are all God's children and are accorded with dignity and worth." — /spirituality/chapel - All-school chapel, Fridays: "The entire Trinity Episcopal School community gathers in the Gym every Friday for K-8 Chapel—a special time of connection that…`,text:`### 1. Chapel and worship

- "Chapel services at Trinity highlight that we are all God's children and are accorded with dignity and worth." — /spirituality/chapel
- **All-school chapel, Fridays:** "The entire Trinity Episcopal School community gathers in the Gym every Friday for K-8 Chapel—a special time of connection that includes music, Scripture, and a message from our School Chaplains, staculty members, and visiting clergy from the Episcopal Church and other faiths." — /spirituality/chapel
- **Students lead:** "Students are active participants in Chapel, leading us in prayers, reading scripture, and music." — /spirituality/chapel. "Trinity students lead grade-level and schoolwide services, building their confidence in public speaking and building relationships with others." — K-8 Advantage tile "Leadership Opportunities Come Early" (\`/fs/elements/4123\`, post 25)
- **The church year and other faiths:** "Special chapel services are in keeping with the Episcopal Church's liturgical calendar, such as Epiphany and All Saints' Day. K-8 Chapels are also an opportunity to celebrate the diversity of our Trinity community and the broader world through services for Hispanic Heritage Month, Black History Month, the Jewish High Holy Days, and others." — /spirituality/chapel
- **Division chapels:** "In addition to the K-8 Chapel, Lower School students attend biweekly chapel services during the week, and Middle School attends weekly chapel on Wednesdays." — /spirituality/chapel. Profile: "Chapel: K-2 & 3-5 Bi-Weekly Chapel; 6-8 Weekly Chapel; K-8 Weekly Chapel".
- **Middle school, three times a week, and the liturgy:** "Students participate in a worship experience three times a week: Greet the Week on Mondays, a division-level chapel on Wednesdays, and a community chapel every Friday morning where the entire school gathers together. Guest preachers and presenters who represent a variety of religious traditions and expressions are part of the chapel experience. We are guided by the “Book of Common Prayer” for our worship format and the Revised Common Lectionary and other resources for daily worship." — Middle School Faith Studies tile (\`/fs/elements/4985\`, post 57)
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
- **Lower School (K–5):** "Faith Studies classes, an integral part of Trinity’s overall curriculum, ask our students to be reflective servants, thoughtful stewards, and critical thinkers. All Lower School Faith Studies classes hear and discuss the stories of the Bible and students make connections to their own stories, as well as stories from other faith traditions. This complements and reflects our belief that all of life has a spiritual dimension. During Faith Studies, there is also time for connections and reflections on service learning, as well as discussions about embracing diversity in our community and world." — Lower School tile "Faith Studies" (\`/fs/elements/4329\`, post 36). Profile lists Faith Studies among Lower School "Weekly Enrichments".
- **Middle School (6–8), by grade:** "Middle School- Art, PE, Hebrew Scriptures (6), Christian Narratives (7), World Religions (8), …" — Profile, "Weekly Enrichments". No page describes the three courses beyond their names.
- **Middle School framing:** "The School’s chaplains work in concert with faculty to integrate faith coursework and service to the community into other subjects. This complements and reflects our belief that all of life has a spiritual dimension. We embrace the religious diversity that exists within our community and affirm our willingness to listen to, honor and learn from those whose perceptions of God’s mystery differ from our own." — Middle School Faith Studies tile (post 57)
- **The goal by 8th grade, four formation questions:** "By the time a Trinity Episcopal School student completes 8th Grade, their journey of discovery through Faith Studies and other experiences will allow them to answer four formation questions:" then, as printed: \`“Who am I?”\` / "I am a child of God." ; \`“Who are you?"\` / "I recognize your differences and your gifts." ; \`“Who are we together?”\` / "We care for each other as one people." ; \`“What are we called to do?”\` / "As God’s servants, our purpose is to seek justice, practice kindness and walk humbly." (each question as served, in a code span because the second mixes a curly and a straight quote) — /spirituality/faith-studies (the page prints the third question a second time with "(Belonging)" after it).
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

- **12 Tribes of Trinity (grades 3–5):** "Based on the Biblical 12 Tribes of Israel, Trinity Tribes are co-ed groups of students in grades 3-5 that provide the opportunity for students from different grade levels to get to know one another, engage in meaningful activities together, and build relationships. Each Tribe is led by 2 adult staculty members." — Lower School tile (\`/fs/elements/4329\`, post 41)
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

Titles from /spirituality ("School Chaplains") and /about-us/staculty; emails from the directory list and each person's profile pop-up (\`/fs/elements/2822?const_id=<id>&show_profile=true\`, read from \`FS.util.insertEmail\`, reversed).

| Name as printed | Published title | Published email | Other source |
|---|---|---|---|
| The Rev. Lindsey Peery (directory: "Lindsey Peery") | Head Chaplain | lpeery@tescharlotte.org | /about-us/school-leadership lists "The Rev. Lindsey Peery" with "Head Chaplain" among the senior leaders |
| The Rev. Matt Moorman (directory: "Matt Moorman") | "Middle School and Music Chaplain" (/spirituality); "Middle School Chaplain, Music Chaplain" (directory) | mmoorman@tescharlotte.org | See Conflicts on the title |
| Sarah Barton Thomas | "Lower School Chaplain and Dean of Community Life" (/spirituality); "Lower School Chaplain, Lower School Dean of Community Life" (directory) | sthomas@tescharlotte.org | Profile pop-up degrees: "BS, Music Education, Northwest Missouri State University"; "MS.Ed., Johns Hopkins University". No "The Rev." on any page |
| Sarah Sauder | 4th Grade Instructional Assistant, Lower School Chapel Music Assistant | ssauder@tescharlotte.org | — |
| Imana Sherrill | Head of School, Interim Head of Lower School | isherrill@tescharlotte.org | Profile; leadership page |
| Tracy Onze | Head of Middle School | tonze@tescharlotte.org | — |

- On /spirituality the email icon under all three chaplains links to \`lpeery@tescharlotte.org\` (see Conflicts).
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
 - 4th Grade: "Service Learning Partner: Children of the World Learning Center". (second pass) The tab also carries a theme line: "Service Learning Theme: Learn about the developmental stages of preschoolers, understan

…[truncated]

---`},{subtopic:`Second Pass Gap Research`,source_file:`Trinity Episcopal School - Faith and Spiritual Life - Second Pass Gap Research.md`,preview:'# Trinity Episcopal School — Faith & Spiritual Life — Second Pass (Gap Research) targeted pass after `Trinity Episcopal School - Faith and Spiritual Life - Official Site Research.md` in this folder. It tried to close that file\'s "Not found" and "Could not read" items, its five INFERENCE lines and its five LEADs from…',text:`# Trinity Episcopal School — Faith & Spiritual Life — Second Pass (Gap Research)

targeted pass after \`Trinity Episcopal School - Faith and Spiritual Life - Official Site
Research.md\` in this folder. It tried to close that file's "Not found" and "Could not read"
items, its five INFERENCE lines and its five LEADs from PUBLIC official pages only: tescharlotte.org,
documents the site links as its own, the Finalsite calendar and directory pop-ups, and the job
board the careers page embeds. Pages were rendered fresh in headless Chromium (Playwright,
\`waitUntil: 'domcontentloaded'\` plus a 4-second wait). Pop-ups and documents were read with
\`curl\`. Requests to the school's site were spaced at least 6 seconds apart, with no 429s. New in
this pass: the site's own search box (28 queries, plus two paginated sweeps of the whole search
index), 28 more calendar event pop-ups, the March 2027 calendar month again, the three chaplains'
directory profile pop-ups again, eight job postings, and a page-id walk of \`/fs/pages/520\`–\`640\`.
Only \`tescharlotte.org\` counts. Schools of the same name in Richmond, Austin, New Orleans and
Galveston were not touched. The school is confirmed by the footer of every page read today,
"750 E. 9th Street Charlotte NC 28202 Phone: 704.358.8101", and by every job posting,
"Trinity Episcopal School - Charlotte, NC 28202".

**Names.** No student is named in this file. New sources that name a student or former student:
the unlinked \`/test\` page (alumni quotes, the same ones as the K-8 Advantage tiles): withheld.
\`/16072026-backup-home\` carries only a placeholder name. The Spring 2025 *Voice* article read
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
\`LEAD\` and supports no parent-facing fact. Dated items are marked with their date.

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

Base for every relative URL below: \`https://www.tescharlotte.org\`.`},{subtopic:`Source URLs (new in this pass), and what failed`,source_file:null,preview:`### Pages read (2026-11-29 and 2026-11-30) | URL | Title | Holds | |---|---|---| | /search-results?q=<term> (28 terms: chapel, faith studies, eucharist, communion, retreat, kanuga, koinonia, chaplain, religion, religious, bishop, diocese, parish, episcopal, required, opt out, spirituality award, felton, hebrew…`,text:'### Pages read (2026-11-29 and 2026-11-30)\n\n| URL | Title | Holds |\n|---|---|---|\n| /search-results?q=<term> (28 terms: chapel, faith studies, eucharist, communion, retreat, kanuga, koinonia, chaplain, religion, religious, bishop, diocese, parish, episcopal, required, opt out, spirituality award, felton, hebrew scriptures, christian narratives, world religions, prayer, service hours, grandfriends, the voice, baccalaureate, book of common prayer, church) | Search Results | The site\'s own search box (the form in every page header posts to `/search-results`). It indexes page text, not tile pop-ups, photo captions, news posts or calendar pop-ups |\n| /search-results?q=trinity and ?q=school, every results page clicked through (Playwright) | Search Results | 47 results each, 52 distinct URLs between them. Ten are not in the first pass\'s page set: the six unlinked pages under LEADS, and four association link pages (NAES, NAIS, NCAIS, SAIS); the NAES one redirects off the site, and the other three were not opened |\n| /about-us/career-opportunities, re-rendered | Career Opportunities | Unchanged; embeds the Paycom board |\n| `https://www.paycomonline.net/v4/ats/web.php/jobs?clientkey=25D640654B7B53FC6080C11CE6F7A0A4` (the board the careers page embeds) and its eight postings, `…/portal/25D640654B7B53FC6080C11CE6F7A0A4/jobs/<id>`: 224309 School Nurse Substitute; 234441 Trinity Extended Day Teacher; 252345 Lower School Faculty; 252364 Middle School Faculty; 264261 Substitute Teacher K-8; 339931 Head of Lower School; 341805 Long-Term Substitute; 342981 MS Math Maternity Part-Time Substitute Teacher | Trinity Episcopal School Career Page | "8 Results" on 2026-11-30; staff values clause; spirituality duty of the Head of Lower School; Faith Studies named as an enrichment class |\n| /spirituality, /spirituality/chapel, /spirituality/faith-studies, /about-us/staculty, /academics/beyondclassroom, /community/alumni, /about-us/news, re-rendered 2026-11-30 | (as titled) | Page text identical to the first pass\'s copies (compared). The news board still has the same posts; the staculty directory still has no Faith Studies title and no Lower School chaplain other than Sarah Barton Thomas |\n| `/fs/elements/2822?const_id=2996`, `2986`, `3010` `&show_profile=true` | Directory profile pop-ups | The three chaplains\' own published emails (Gap 6) |\n| `/fs/elements/2820?occur_id=<id>&show_event=true`, 28 events (listed in Gap 3) | Calendar event pop-ups | Times and rooms; still no descriptions |\n| `/fs/elements/2820?cal_date=2027-03-01` | Calendar, March 2027 | Re-read for Maundy Thursday: unchanged |\n| /about-us/news/news-landing-page/~board/news/post/trinity-magazine-wins-international-award (Feb 12 2026), re-read for its link | News post | "To read the article, click here." links the Spring 2025 campus-history article (documents table) |\n\n### Linked documents read\n\n| Link on the school site → file | Document | Date on it |\n|---|---|---|\n| "click here" in the Feb 12 2026 news post above → `https://static1.squarespace.com/static/57532abf27d4bd17be970a61/t/69446d93b0d71a45495a6655/1766092179461/2025-QYCY5R-02-1-RPA3.pdf` | "LANGSTON HUGHES SLEPT HERE / TRINITY’S PLACE IN FIRST WARD’S HISTORY", 3 pages, the *Voice* article the post describes as "the Spring 2025 article on the history of Trinity\'s campus" | Spring 2025 article; PDF made Oct 6 2025. Text layer, so quoted |\n\n### LEADS only (not a card source)\n\n- **Unlinked pages in the site\'s own search index** (no menu or site-map link reaches them):\n `/test` (a copy of The K-8 Advantage with every tile printed inline; no new faith text),\n `/16072026-backup-home` and `/enhancements/community-slider-repurposed` (old homepage builds;\n the tagline and an alumni quote only), `/about-us/carpool-and-dismissal-schedules` (no chapel\n or faith text), `/admissions/welcome-to-trinity` (an empty page), and\n `/give/ways-to-give/vi-lyles-endowed-scholarship` (a gift form; no faith text).\n- **The old pre-2026 site, through the Wayback Machine** (`web.archive.org/web/<capture>id_/…`),\n fetched with `curl` and read as leads to find a current page. For none of them did a current\n menu page turn up that states the same fact:\n - `/spirituality/school-chaplain`, capture 2021-12-01: the sponsoring-church sentence (Gap 5).\n - `/spirituality/chapel.cfm`, capture 2026-07-14: student roles, guest speakers by faith (Gap 3).\n - `/spirituality/faith-studies.cfm`, capture 2026-05-09: the four questions "from a Christian perspective" (Gap 2).\n - `/academics/middle-school-enrichments.cfm`, capture 2025-10-27: how Koinonia works (Gap 4).\n - `/academics/lower-school-enrichments.cfm`, capture 2026-07-14: the same Faith Studies, 12 Tribes and RISE text as today\'s tiles.\n - `/academics/middle-school-curriculum.cfm`, capture 2026-06-08: no faith course text.\n - `/admission/admission-process.cfm`, capture 2026-07-14: the same application steps as today, no faith item.\n - `/spirituality/service-learning.cfm`, capture 2026-06-08: a different 4th-grade partner (Gap 8).\n - `/spirituality-and-diversity-working-hand-in-hand-at-trinity/`, posted July 07, 2025 ("appeared in the Spring 2025 issue of The Trinity Voice"), capture 2026-06-08: Faith Studies units and the identity statement\'s dates (Gaps 1, 2, 5).\n - `/bishop-michael-curry-returns-to-trinity/`, posted December 06, 2024, capture 2026-04-17: the diocesan bishop\'s tie since the founding (Gap 5).\n - `/currentstudents/retreat.asp`, capture 2008-07-06 of a page about 2005-06: the Middle School retreat (Gap 4). Superseded.\n - `/community-life/spirituality/`, capture 2018-07-21: Faith Studies "led by our Chaplains" and parents at the Friday chapel (Gaps 2, 3).\n - `/about/our-episcopal-identity.cfm` (capture 2026-05-09), `/academics/faith-studies` and `/embracing-diversity/our-episcopal-identity` (captures 2021-12-01): the same identity and Faith Studies text as today\'s pages, plus the "Christian perspective" line; nothing on attendance.\n- **An old "good-news-from-trinity" category** appears in the Wayback index of the old site\n (`tescharlotte.org/category/good-news-from-trinity/`). Not read; it is the old site, not a\n current archive of the weekly "Good News" email.\n\n### Tried and failed\n\n- Site search, **0 results** (HTTP 200, empty list): "eucharist", "bishop", "felton", "kanuga",\n "retreat", "diocese", "parish", "christian narratives", "baccalaureate", "grandfriends".\n "church" returned 5 pages, each a mention of "the Episcopal Church" or the former St. Andrew\'s\n Episcopal Church already in the first pass; no parish tie. "communion", "religion", "prayer",\n "world religions", "hebrew scriptures", "the voice", "book of common prayer" and "opt out"\n returned only stemmed or fuzzy matches (community, relationships, world, Scripture, voice,\n book, out), none on the gap.\n The index covers page body text only. That is why the Kanuga photo caption, the tiles and the\n news posts never match.\n- The search results\' "Next page" links are `href="#"` (script only), so the index was paged by\n clicking in the browser. Both full sweeps stop at 47 results, so the index may hold more pages\n than these sweeps listed.\n- `/national-association-of-episcopal-schools` (the footer\'s NAES link page): HTTP 200 but\n redirects to `https://www.episcopalschools.org/`, a third-party site. Not used.\n- Page-id walk `/fs/pages/520`–`640`: 21 ids returned 404 and 2 redirected off the site with 403 (LinkedIn, sais.org); no hidden faith page (Method).\n- Calendar: no event on the 2026-27 calendar names Kanuga, a 6th-grade retreat, a Eucharist\n beyond the two the first pass found, a parent Bible study, prayer group or service day.\n- Earlier first-pass failures not re-tried: `/email-archive`, `/good-news`, `/sitemap.xml`\n (404, guessed addresses), and the FACTS portals (login).\n\n---'},{subtopic:`Findings (new in this pass)`,source_file:null,preview:`### Gap 1. Must a family share the faith or take part? - No new faith requirement for families on any public page. The search for "required" finds only teacher recommendations, the Opportunity Scholarship rule, the photography release and carpool placards. The application itself is still behind the FACTS login. NOT…`,text:`### Gap 1. Must a family share the faith or take part?

- **No new faith requirement for families on any public page.** The search for "required" finds
 only teacher recommendations, the Opportunity Scholarship rule, the photography release and
 carpool placards. The application itself is still behind the FACTS login. NOT STATED.
- **Attendance and opt-out: still not stated.** No page, tile, posting or search result says
 chapel or Faith Studies is required, or that a family may opt out. The live pages describe
 every student taking part (first pass, section 6). NOT STATED stays the honest answer.
- **Belonging framed by the Episcopal identity:** "Trinity lives into its Episcopal identity by
 creating a culture of belonging for all students, families, faculty and staff." — K-8
 Advantage tile "Strong Sense of Belonging" (\`/fs/elements/4123\`, post 26)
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
 the one hand, yet spiritually-inclusive on the other." — \`/spirituality/school-chaplain\`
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
 led by our Chaplains," (cut short) — \`/community-life/spirituality/\`. That is the only page,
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
 each Friday morning." — \`/community-life/spirituality/\`. No current page repeats the word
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
 is stated. — Lower School tile (\`/fs/elements/4329\`, post 40)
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
 yet embracing of people of all world faiths or none." — \`/spirituality/school-chaplain\`. No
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
 (\`FS.util.insertEmail\`, reversed) to \`lpeery@tescharlotte.org\` (Lindsey Peery, "Head Chaplain"),
 \`mmoorman@tescharlotte.org\` (Matt Moorman, "Middle School Chaplain, Music Chaplain") and
 \`sthomas@tescharlotte.org\` (Sarah Barton Thomas, "Lower School Chaplain, Lower School Dean of
 Community Life"). /spirituality, re-rendered the same day, still links all three email icons to
 \`mailto:lpeery@tescharlotte.org\` (three identical anchors). Each person's own address is the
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

---`},{subtopic:`Method: gap verdicts`,source_file:null,preview:`| Gap | Verdict | |---|---| | 1. Family faith requirement and taking part | PARTLY. No faith requirement for families on any public page; staff are asked to commit to the school's values, not to a faith (new: four of the eight postings carry the clause, and none asks for a faith). Whether chapel or Faith Studies is…`,text:`| Gap | Verdict |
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

**Page-id walk.** \`/fs/pages/520\`–\`640\` were each requested 6 or more seconds apart and the
final URL recorded: 520–622 with \`curl -L\`, then 623–640 with \`curl -IL\` (headers only) because
the Finalsite style-guide pages were slow to serve. The walk stopped at 640. The ids the site's
own links use above that (663–674) are the giving pages the first pass already read. Of 121
ids, 98 resolved (HTTP 200), 21 were 404 and 2 were 403 (both redirects off the site, to
LinkedIn and sais.org). Apart from the site's own menu pages and external links, the hits were
template and test pages: 38 under \`/fed-testing/\` (a Finalsite style guide), \`/enhancements\`,
\`/enhancements/image-buttons\`, \`/production\`, \`/test-pages\`, \`/news\` and \`/forms-landing-page\`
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
10. "This surge of First Ward redevelopment caught the attention of a group of families looking to open an Episcopal School in Charlotte that represented the community’s diversity." — campus-history article PDF (\`pdftotext -raw\`)
11. "In addition to teaching 6th and 7th Grade Science, Hicks was a regular speaker at Middle School Chapel, delivering dynamic messages that drew on science and faith, and led his “Hicks’ Chicks” Koinonia group." — *The Voice* Fall 2026 (\`pdftotext -raw\`)
12. "Service Learning Theme: Learn about the developmental stages of preschoolers, understand the nature of bilingual education, and model what it looks like to be active learners." — /spirituality/service-learning (4th Grade panel)
13. "to develop personal leadership skills that build confidence for the transition to Middle School." — Lower School tile, post 40
14. "While Trinity has its spiritual roots within the Christian Episcopal tradition, no bishop or diocese established formal links to the national denomination of The Episcopal Church." — Wayback \`/spirituality/school-chaplain\` (LEAD)
15. "In Middle School, each student belongs to a Koinonia with 10-12 other Middle School students and one adult leader." — Wayback \`/academics/middle-school-enrichments.cfm\` (LEAD)
16. "Curry has been associated with Trinity since its founding in 2000, when Curry served as bishop of the Diocese of North Carolina." — Wayback news post, Dec 06 2024 (LEAD)
17. "The Episcopal identity statement, first written in 2013 and updated in 2020," — Wayback Spring 2025 article (LEAD)
18. "Our 4th graders will build relationships over the course of the year with students at The Epiphany School of Charlotte." — Wayback \`/spirituality/service-learning.cfm\` (LEAD)
19. Chaplain emails \`lpeery@\`, \`mmoorman@\`, \`sthomas@tescharlotte.org\` — profile pop-ups 2996, 2986, 3010, \`insertEmail\` arguments reversed; and three \`mailto:lpeery@tescharlotte.org\` anchors on /spirituality (2026-11-30)

A script then checked 57 quoted passages in this file, each against the one download it is
attributed to. That covers every school quote in Findings and Sources, the Wayback leads and
each pop-up's time-and-room line. It normalized whitespace and stripped tags both with and
without a space, because a Finalsite pop-up splits "10:30 AM" across \`<span>\` tags. All 57
matched. A whole-file sweep of every straight-quoted passage against all downloads flagged only
search terms, headings, two-line titles, and quote pairs thrown off by a quoted word inside a
sentence. Each of those was checked by hand.

---`},{subtopic:`Corrections to the first-pass file`,source_file:null,preview:`- "Job postings: the Paycom board embedded on /about-us/career-opportunities listed no open positions on 2026-11-29" → on 2026-11-30 the same board lists "8 Results". Their values clause ("a commitment to our three primary values of scholarship, diversity, and spirituality, is a must") is the published staff…`,text:`- "Job postings: the Paycom board embedded on /about-us/career-opportunities listed no open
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

---`}],i={school_slug:e,topic_slug:t,section_count:8,sections:r};export{i as default,e as school_slug,n as section_count,r as sections,t as topic_slug};