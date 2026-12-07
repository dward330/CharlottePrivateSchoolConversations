# Charlotte Catholic High School — Student Clubs
> Distilled from 2 source document(s) in `source-material/student-clubs/charlotte-catholic/`. Auto-extracted full text, lightly cleaned. Rebuilt 2026-12-07.
**Documents:** Governance Web Check 2026, Club Catalog and Overview


---

## Governance Web Check 2026

*Source file: `Charlotte Catholic - Clubs - Governance Web Check 2026.md`*

# Charlotte Catholic High School — Clubs — Governance web check (2026)

**Provenance.** Fetched 2026-11-07 from the school's own Parent Information Guide (Student
Life page) for the Compare "Club categories" matrix second pass (plan `comparerows`).
Verbatim quotes only. Source:
https://www.charlottecatholic.org/community/parents/parent-information-guide/student-life-cougar-passes-student-passes

## Student Council and class officers

- "The executive Student Council consists of a secretary, treasurer, first vice-president, second vice-president, and president"
- "all of whom are elected by a majority vote."
- "One faculty advisor is also on the council."
- "Each class will elect class officers for president, vice-president, secretary, treasurer,"
- "and three Student Council representatives."
- "Elections are held in the fall."

## Honor Council

- "A student who has violated the Honor Code can be reported to the student-led Honor Council."


---

## Club Catalog and Overview

*Source file: `Charlotte Catholic - Student Clubs - Club Catalog and Overview.md`*

# Charlotte Catholic High School — Student Clubs (Club Catalog and Overview)

**Provenance**

- **Compiled by:** Claude Code deep research pass (`/implement add-charlotte-catholic`).
- **Date compiled:** 2026-08-18
- **Method:** The clubs directory was downloaded as **raw HTML** and parsed by matching the
 page's Finalsite `fsElementTitle` blocks, so every club, its staff advisor, its room and
 its description come from the markup itself rather than from a summarizer's count. **A
 page-summarizer reading of the same page returned 106 clubs — an overcount** produced by
 renumbering within categories; the raw-HTML parse returns **78 title blocks, of which two
 ("Links & Resources", "Stay Connected") are sidebar furniture rather than clubs, giving
 the true total of 76.** Honor-society criteria and the service requirement were
 transcribed from the **Student Handbook 2025-2026** via `pdftotext -layout`.
- **School:** Charlotte Catholic High School, grades 9–12.

## Source URLs

| Ref | URL | What it covers |
| --- | --- | --- |
| S1 | https://www.charlottecatholic.org/departments/campus-ministry/clubs | **The clubs directory** — all 76 clubs in 6 categories, with staff advisor, meeting room and a description for most |
| S2 | https://resources.finalsite.net/images/v1753815058/charlottecatholicorg/f73esbbzrom3skvql13w/25-26StudentHandbookFinal.pdf | **Student Handbook 2025-2026 (90pp)** — the 70-hour community-service graduation requirement and its annual breakdown |
| S3 | https://resources.finalsite.net/images/v1756128027/charlottecatholicorg/f5yfsecttu3cgmmtsh3f/CCHSSchoolProfile25-26FinalforOnline.pdf | School Profile — the honor-society roster and the "100% community service participation" statement |
| S4 | https://resources.finalsite.net/images/v1771958102/charlottecatholicorg/ggbqwr7ecdypclivyab5/2026-2027CurriculumGuideedited.pdf | Curriculum Guide — Journalism (234) and Yearbook (235) course descriptions, which document the school's publications |
| S5 | https://www.charlottecatholic.org/community/parents/parent-information-guide/student-life-cougar-passes-student-passes | Student life — Cougar Passes and student passes |
| S6 | https://www.catholicnewsherald.com/faith/147-news/school-header/1702-charlotte-catholic-debate-speech-team-brings-home-more-awards | Speech & Debate awards coverage (**2017 — stale**, see the note under Flagship result) |

## Headline figures

| Figure | Value |
| --- | --- |
| **Student organizations (`us-organizations`)** | **76** |
| Categories | **6** — Education, Service, Community, Culture, Sports, General Interest |
| Honor societies | **10 named on the school profile** |
| Service requirement | **70 hours over four years**, a graduation requirement |
| Service participation | **100%** (it is required to graduate) |

The school profile separately says CCHS "offers over **50 club opportunities** each year"
(S3). That is a conservative round number in prose; **the directory is the countable
source and it enumerates 76**, which is the figure the app uses.

## Community service — a graduation requirement

From the Student Handbook (S2), verbatim in substance:

- **Annual requirement:** each year, students in grades 9–12 complete and submit service
 hours, **with at least 5 hours designated as Parish Service**. **Freshmen submit 10
 hours; sophomores, juniors and seniors submit 20 hours each year.**
- **Graduation requirement:** **70 approved service hours over four years.** (The total is
 adjusted if a student is enrolled fewer than four years.)
- **Submission deadline:** hours must be submitted by **March 1** each year to be logged
 and approved.
- **Documentation:** students document the activity on Canvas; pictures may be included.
- **Campus Ministry assists** students in finding service opportunities.

**Update, 2026-11-29 (plan `cchsfaithlife`).** The school's current pages, re-read with `curl`
the same day, disagree on the deadline and on where hours are logged, so the app now gives both:
- New Family Resources (https://www.charlottecatholic.org/about-us/new-family-resources):
 "Each year service hours must be submitted by March 1st to be logged and approved." and
 "Students will be required to document the service activity (pictures may be included) on
 Canvas."
- Student Service Hours (https://www.charlottecatholic.org/departments/campus-ministry/student-service-hours):
 "submitted by March 1st", but documented "on the google submission form".
- 2026-27 Student Handbook, rev1
 (https://resources.finalsite.net/images/v1792434010/charlottecatholicorg/dyhoar9lun1tsumzcefl/Handbook2026-27-rev1.pdf):
 "Each year service hours must be submitted by April 1st.", documented "on Canvas through
 their respective Theology classes".

The Service card's rows now cite New Family Resources in place of the 2025-26 Handbook. The full
record is under `### Re-verification 2026-11-29 (plan cchsfaithlife, implement)` in
`source-material/faith-spiritual-life/charlotte-catholic/Charlotte Catholic - Faith and Spiritual Life - Official Site Research.md`.

Because service is a condition of graduation, the school profile's claim of **100%
community service participation** is structurally true rather than a survey result.

## Honor societies (10, from the school profile)

National Honor Society · Rho Kappa National Social Studies Honor Society · International
Thespian Honor Society · Mu Alpha Theta Math Honor Society · Science National Honor
Society · Spanish Honor Society · German Honor Society · French Honor Society · Latin
Honor Society · National Art Honor Society.

Reported GPA criteria where published: **NHS 3.9** · **Mu Alpha Theta 4.5 (math)** ·
**Science NHS 4.25 science / 4.0 overall** · **Rho Kappa 3.75** · **International Thespian
Society 3.0 plus 60 points**. The four World Language societies (Spanish, German, French,
Latin) and the National Art Honor Society are named without a published numeric threshold.

## ⚠️ Publications and media — CCHS DOES have student publications

An earlier reconnaissance pass concluded that CCHS has no student media, because the
student handbook contains no publications section and the site has no publications page.
**The curriculum guide refutes that.** The **Journalism (234)** course description states
that students "are responsible for producing and publishing **the school newspaper** in
digital format on the school's website," that they "will also develop and publish **the
school's literary magazine**," and that they have the opportunity to **produce a podcast**.
The **Yearbook (235)** course description covers producing **the school yearbook**, with
selected students serving as photographers.

Both are year-long electives for grades 10–12 requiring a B average in English and a
teacher recommendation (Yearbook additionally requires an application and an interview).
**So the school has a newspaper, a literary magazine, a yearbook and a podcast** — all
produced through the English department rather than as standalone clubs, which is why they
are absent from the clubs directory. The app records them under Publications & Media.

## Flagship competitive result — the honest position

The strongest documented competitive result is **Speech & Debate: North Carolina state
runner-up, with [name withheld] the Program Oral Interpretation State Champion** —
but that coverage is from **2017** (S6), nine years old and older than anything shipped for
any other school on this roster. **It is not used as the flagship result.** The app instead
uses the **Blumey Awards finalists of 2024 to 2026** (fifteen finalist places, five in each year),
which is recent, dated and independently verifiable.

## The 61 clubs (2026–27 directory)

Read 2026-12-06 in Claude in Chrome from https://www.charlottecatholic.org/departments/campus-ministry/clubs,
which now says "The following clubs have been updated for the 26-27 school year. We ask for your
patience as we update club descriptions". It replaces the 76-club list below (the 2025–26
directory, compiled 2026-08-18) as the source of the Club Catalog. 61 clubs: Education 16 ·
Service 12 · Community 7 · Culture 5 · Sports 13 · General Interest 8. The page names staff
advisors only, no students. Descriptions are the page's own; a cut one ends in "…".

### Education — 16 clubs

| Club | Staff advisor | Room | Description |
| --- | --- | --- | --- |
| **Apologetics Club** | Mr. Sifuentes | 304 | The purpose of the Apologetics Club is to push the difficult topics of Catholicism into light as to give the students at CCHS more insight into what the Catholic faith teaches. |
| **Beacon of Truth** | Mr. Kennelly | 309 | Educate the Beacon’s members with information pertaining to current events and the changing climate in the west through the lens of our Catholic faith. |
| **Cougar Math Tutoring** | Mrs. Best | Commons | (none printed yet) |
| **Finance Club** | Mrs. Moricone | 212 | The purpose of the Finance club is to learn more about personal finance, the stock market, and financial careers. |
| **Global Citizens Club** | Ms. Cabana | 512 | The Global Citizens Club will meet to discuss global events and raise awareness by supporting organizations with fundraising and service grounded in faith and charity. |
| **Good Reads Club** | Ms. Davaz | 205 | Good Reads Club strives to foster a love of reading outside of school by giving book recommendations and encouraging members to trade books with one another. Good Reads Club hosts a yearly children's book drive… |
| **Health Occupations Students of America** | Mrs. Neider | 533 | (none printed yet) |
| **Learning & Lattes** | Mr. DePalma | 513 | (none printed yet) |
| **Mock Trial** | Mr. DePalma | 513 | (none printed yet) |
| **Moot Court** | Mr. DePalma | 513 | (none printed yet) |
| **Robotics Club** | Mr. Tucker | 512 | The purpose of the Robotics Club is to promote STEAM in charlotte Catholic and allow members to get hands on experience in one of the most important fields of engineering for the future. |
| **Science Interest Club** | Mrs. Bick | (not printed) | (none printed yet) |
| **Speech and Debate** | Mrs. Montague | 308 | The Speech and Debate team helps people to improve speaking and debating skills by competing at tournaments and creating a great community. |
| **Voices for All Club (ASL)** | Mrs. Montione | 313 | The mission of our club is to promote awareness and understanding of sign language. The main goal is to provide a supportive and inclusive environment for learning beginner sign language. |
| **Voices for Life** | Mrs. Cona | 200 & 202 | The Voices for Life exists to educate students on beginning and end of life issues and to advocate for the voiceless through prayer, service projects, and guest speakers. |
| **Young Authors Club** | Mr. Smith | 222 | The Young Authors Club works to improve creative writing skills, share writing projects, and cultivate a love of creating writing. |

### Service — 12 clubs

| Club | Staff advisor | Room | Description |
| --- | --- | --- | --- |
| **Alex's Lemonade Stand** | Mr. Kennelly | 309 | (none printed yet) |
| **Best Buddies** | Ms. Reynolds | 228 | The Best Buddies Club is dedicated to establishing a global volunteer movement that creates opportunities for 1:1 friendships. |
| **Change Lives Together Club** | Mr. Goodier | 300 | The purpose of CLT Foundation is to enrich and change the lives of special needs kids as well as kids with life altering medical circumstances. |
| **Daughters of Mary** | Mrs. Jerome | Chapel | (none printed yet) |
| **Environmental Club** | Mrs. Albertson | 325 | The purpose of this Club is to establish a physical connection of stewardship for God’s creation with service projects that improve our treatment of ecosystems and resources. |
| **Habitat for Humanity** | Mr. Smith | HFH Restore/Construction Site | The Habitat for Humanity club focuses on service opportunities revolving around the construction of houses as well as volunteer work within various restore departments around the Charlotte area. |
| **Holy Angels** | Mr. Gbenyon | Holy Angels | (none printed yet) |
| **Letters to Little Buddies** | Mrs. Fisher | 535 | Each member of the Letters to Little Buddies Club will have a pen pal from a MACS elementary school and write letters to them and do different projects with them. |
| **Live Like Bryant** | Mr. Chuttey | 400 | The Mission of the Live Like Bryant Club is to raise money for the LLB foundation and help underprivileged children. |
| **Random Acts of Kindness** | Mr. Sifuentes | 304 | (none printed yet) |
| **Sons of St. Joseph** | Mr. Sie | Chapel | (none printed yet) |
| **U.S. Service Academy Club** | Mrs. D'Ettore | College Room | The Service Academy Club will work to help students apply and prepare for each aspect of being in a military academy. |

### Community — 7 clubs

| Club | Staff advisor | Room | Description |
| --- | --- | --- | --- |
| **Elderly Hearts** | Mr. Goodier | 300 | (none printed yet) |
| **Golden Paws** | Mrs. McManus | 305 | (none printed yet) |
| **Mental Health Awareness Club** | Mrs. Clementi | SLC | The purpose of the Mental Health Club is to bring awareness to mental health issues in our school community and helping others in need |
| **Mums for Moms** | Mrs. Simpson | 514 | (none printed yet) |
| **Photography Club** | Mr. Johnson | 623 | The Photography Club creates an opportunity for students to build a community of interest through exploring the world of photography. |
| **Roamin' Catholic** | Mr. Kuhn | 219 | (none printed yet) |
| **Rosary Club** | Mrs. Friedman | 303 | The purpose of the Rosary club is to foster a deeper understanding and appreciation of the peaceful grace provided through the prayer of the Holy Rosary. |

### Culture — 5 clubs

| Club | Staff advisor | Room | Description |
| --- | --- | --- | --- |
| **Achievers Club** | Dr. Sigwald | 225 | The purpose of the Achievers Club is to create an intentional space for sharing among Black students and other students at Charlotte Catholic. |
| **Asian American Pacific Islander Awareness Club** | Mr. Pham | SLC | The AAPI Awareness Club is a club that allows students who are interested in or share an Asian-American Pacific Islander… |
| **Bilingual Buddies** | Mrs. Garmilla | 202 | (none printed yet) |
| **German Club** | Mrs. Schmid-Rankin | TBD | The German Club works to promote the German language and culture through educational meetings, events, and service projects. |
| **Traditional Spanish Music & Culture Club** | Mrs. Davaz | 205 | (none printed yet) |

### Sports — 13 clubs

| Club | Staff advisor | Room | Description |
| --- | --- | --- | --- |
| **Collegiate Athletics Recruiting Society** | Mr. Tucker | 517 | (none printed yet) |
| **Fellowship of Christian Atheletes** | Mr. Christmas | Gym | The purpose of the Fellowship of Christian Athletes is to help athletes to know and grow in Christ and lead others to do the same… |
| **Figure Skating Club** | Ms. El Fahsi | 208 | The purpose of the Figure Skating Club is to connect students who share a passion for figure skating and to help those interested learn how to skate. |
| **Fishing Club** | Mr. Keese | Various Ponds | (none printed yet) |
| **Fueling Success in Sports** | Mrs. Cusack | 310 | (none printed yet) |
| **Gloves Up** | Mr. Christmas | Dance Room | (none printed yet) |
| **Pickleball Club** | Mr. Queen | Gym | The purpose of the Pickleball Club is to allow students to participate in a very fun sport and make lasting connections with other students. |
| **Ping Pong Club** | Mr. Silvey | Commons | The Ping Pong Club’s goal is to establish a community of new or existing ping pong players. |
| **Running for a Reason** | Mr. Georges | 316 | The purpose of the Running with Reason club is to help raise awareness for different charities in charlotte by attending 5ks that are supporting them. |
| **Sailing Club** | Mrs. Tripp | 324 | The purpose of the Sailing Club is to have fun sailing with friends and learn how to sail. |
| **Sports Debate** | Mr. Regan | 321 | (none printed yet) |
| **Sports Medicine** | Mr. Wisocki | Training Room | The Sports Medicine Club works to provide the best healthcare for athletes at CCHS while also educating students in methods of sports medicine and athletic care. |
| **Women's Varsity Athletics** | Mrs. Bier | 312 | (none printed yet) |

### General Interest — 8 clubs

| Club | Staff advisor | Room | Description |
| --- | --- | --- | --- |
| **Art Club** | Mrs. Melissa Parks and Mr. Joshua Cornwell | 621 | The Art club will work to build a community with a shared common love for art and learn and improve drawing, painting, and 3D art skills. |
| **Card Game Club** | Mr. Sifuentes | 304 | The Card Game Club is centered around playing various card games. Some of these games include Go Fish, Uno, and Blackjack. |
| **Film Club** | Mrs. Tesch | (not printed) | (none printed yet) |
| **Model United Nations** | Mr. Kalbaugh | 211 | The purpose of MUN is to further the understanding of the United Nations. Modeling the promotion of peace through cooperat… |
| **Music Appreciation Club** | Mr. Queen | 533 | The Music Appreciation Club provides a space for students to explore and discuss influential albums from across genres… |
| **The Soul Servants of Uplifting Lives** | Mr. Chuttey | 400 | (none printed yet) |
| **Table Top Games Club** | Mr. Kossman | (not printed) | (none printed yet) |
| **Theatre Club** | Mr. Riter | Theatre | (none printed yet) |

## The 76 clubs (2025–26 directory, superseded)

### Education — 16 clubs

| Club | Staff advisor | Room | Description |
| --- | --- | --- | --- |
| **Alopecia Club** | Mrs. Best | Mrs. Best's Office (Campus Ministry) | Supports students affected by alopecia and raises awareness across the CCHS community. |
| **Apologetics Club** | Mr. Sifuentes | 304 | The purpose of the Apologetics Club is to push the difficult topics of Catholicism into light as to give the students at CCHS more insight into what the Catholic faith teaches. |
| **Beacon of Truth** | Mr. Kennelly | 309 | Educate the Beacon’s members with information pertaining to current events and the changing climate in the west through the lens of our Catholic faith. And to give members a more full understanding of the spiritual battle that is happening around us and why it is important to recognize it. |
| **Finance Club** | Mrs. Moricone | 212 | The purpose of the Finance club is to learn more about personal finance, the stock market, and financial careers. |
| **Food and Friends** | Ms. Davaz | 205 | Food allergy awareness club, with service opportunities including food drives. |
| **Global Citizens Club** | Ms. Cabana | 512 | The Global Citizens Club will meet to discuss global events and raise awareness by supporting organizations with fundraising and service grounded in faith and charity. |
| **Good Reads Club** | Ms. Davaz | 205 | Strives to foster a love of reading, and hosts a yearly children’s book drive. |
| **Medical Pathways Club** | Mrs. Cusack | 310 | This club is for students who have an interested in in pursuing careers in healthcare and the medical sciences. Through engaging activities, hands-on learning opportunities, and meaningful community service, members will gain early exposure to the many pathways within the medical field. Each month… |
| **Music Production Club** | Mr. Queen | FAC Practice Rooms | The Music Production Club gives students hands-on experience with the full creative process of making music. Using digital audio workstations (DAWs), microphones, audio interfaces, and instruments, members will write, record, and produce their own original songs. The club’s work will showcase in a c… |
| **Outdoors Club** | Mr. Kennelly | 309 | The purpose of this club is to educate students about wilderness safety and to get more students outdoors. Also, to get students closer to God by appreciating the beauty of His creations. |
| **Robotics Club** | Mr. Tucker | 517 | The purpose of the Robotics Club is to promote STEAM in charlotte Catholic and allow members to get hands on experience in one of the most important fields of engineering for the future. |
| **Speech and Debate** | Mrs. Jennifer Taylor | CCHS Media Center | The Speech and Debate team helps people to improve speaking and debating skills by competing at tournaments and creating a great community. |
| **Think Pink Club** | Mrs. Nobary | College Room | The purpose of this club is to spread awareness about breast cancer with the organization Go Jen Go. |
| **Voices for All Club** | Mrs. Bick | 318 | The mission of our club is to promote awareness and understanding of sign language. The main goal is to provide a supportive and inclusive environment for learning beginner sign language. |
| **Voices for Life** | Mr. Quintero | 202 | The Voices for Life exists to educate students on beginning and end of life issues and to advocate for the voiceless through prayer, service projects, and guest speakers. |
| **Young Authors Club** | Mr. Gbenyon | 307 | The Young Authors Club works to improve creative writing skills, share writing projects, and cultivate a love of creating writing. |

### Service — 23 clubs

| Club | Staff advisor | Room | Description |
| --- | --- | --- | --- |
| **American Heart Club** | Mr. Kuhn | 219 | The American Heart club seeks to spread heart health awareness and to do service with heart health groups especially those who serve the underprivileged and minorities. |
| **Beds for Kids Club** | Mrs. Montague | 310 | — |
| **Best Buddies** | Ms. Reynolds | 229 | The Best Buddies Club is dedicated to establishing a global volunteer movement that creates opportunities for 1:1 friendships. |
| **Caritas Club** | Dr. Leahy | 219 | Our club's very name is the Latin word for "love for all" or charity, the Christian love for humankind, so we embrace occasion to be the hands and feet of Christ through service to others. |
| **Change Lives Together Club** | Mrs. Taylor | Dance Room | The purpose of CLT Foundation is to enrich and change the lives of special needs kids as well as kids with life altering medical circumstances. |
| **Clash Club** | Ms. El Fahsi | 208 | The purpose of the Clash Club is to bring together students who share an interest in a popular video game. Members support a charitable cause by purchasing club shirts, with… |
| **Create 4 Kids** | Mr. Goodier | 300 | This club meets once per month, in room 300, typically after school. |
| **Environmental Club** | Mrs. Albertson | 325 | The purpose of this Club is to establish a physical connection of stewardship for God’s creation with service projects that improve our treatment of ecosystems and resources. |
| **Every Step Counts Club** | Mr. Georges | 316 | The Every Step Counts Club focuses on fun volunteer work centered around helping people with mobility issues. This is a great club for people who want to go into the medical field or health sciences. |
| **Golden Hearts Club** | Mrs. Cusack and Ms. DalCerro | 217 | The purpose of the Golden Hearts Club is to bring joy to under privileged senior citizens. |
| **Habitat for Humanity** | Mr. Smith | HFH Restore/Construction Site | The Habitat for Humanity club focuses on service opportunities revolving around the construction of houses as well as volunteer work within various restore departments around the Charlotte area. The goal for this club is to help supply affordable housing as well as furniture and appliances to famili… |
| **Happy Holiday Club** | Dr. Sigwald | 225 | The purpose of Happy Holiday Club is to help underprivileged people during the holidays. We want to make holidays special for others. |
| **Helping Moms in Need** | Mrs. Crainer | 319 | The Helping with Mom's in Needs Club is a club that partners with the Walking With Mom's in Need organization at St. Matthews. We offer service hours through this organization, where we help moms who are in need of necessities such as diapers, and clothes for their babies and toddlers. This club off… |
| **Letters to Little Buddies** | Mrs. Finnegan | 223 | Each member of the Letters to Little Buddies Club will have a pen pal from a MACS elementary school and write letters to them and do different projects with them. |
| **Live Like Bryant** | Mr. Chuttey | Library | The Mission of the Live Like Bryant Club is to raise money for the LLB foundation and help underprivileged children. |
| **Mel's Diner** | Mrs. Kosanovich | St. Matthew's Parish Center | The Mel’s Diner Club will work to provide food for people in need such as the homeless in our community and refugees one Saturday per month. |
| **Muffin Ministry** | Ms. El Fahsi | 208 | Muffin Ministry is a club where students can bake muffins to be delivered to ministries serving the homeless at St. Matthew’s, allowing members to earn parish service hours. The club meets once a month in Room 208 and communicates via email to coordinate baking and drop-off schedules. |
| **Passion for Fashion** | Mrs. Simpson | 514 | The Passion for Fashion Club will collect gently used clothes to sell second hand and donate the proceeds to women’s charities. |
| **Pawsitive Impact Society** | Mrs. Bick | 318 | The purpose of Pawsitive Impact Society is to help support the humane society of Charlotte by making toys, donating food, and volunteering at the shelter. |
| **Red Cross** | Mrs. Tripp | 324 | The purpose of the Red cross club is to show knowledge and life-saving skills to prepare yourself for certain life changing situations. |
| **Ronald McDonald House Charities Club** | Mrs. Burnham | 206 | The Ronald McDonald House Charities of Greater Charlotte Club will do bake sale fundraisers and supply drives to donate to the charity, and visit the residents at the house every other month. |
| **Wayfinders Ambassadors Club** | Mrs. Adamian | 521 | The purpose of the Wayfinders Ambassador Club is to provide service opportunities to students and help unserved scholars at Wayfinders. |
| **U.S. Service Academy Club** | Mr. Needham | — | — |

### Community — 9 clubs

| Club | Staff advisor | Room | Description |
| --- | --- | --- | --- |
| **Campus Ministry Club** | Mr. Quintero | Campus Ministry Offices | Listed below the club directory. |
| **Catholic Beautification Club** | Mrs. Carano | Cafeteria | The Charlotte Catholic Beautification Club will work to improve student life and honor God by beautifying the campus through service projects and physical decoration. |
| **Legacy Club** | Mrs. Clementi and Mr. Morgan | 218 | The purpose of the Legacy club is to bring together students whose parent(s) are graduates of CCHS to foster community and strengthen the alumni connection. |
| **Mental Health Club** | Mrs. Clementi | Counseling | The purpose of the Mental Health Club is to bring awareness to mental health issues in our school community and helping others in need. |
| **Morgan's Message Club** | Mr. Christmas | Gym | The purpose of Morgan’s Message is to normalize conversations about the mental and physical challenges that are prevalent in the student-athlete community, especially at Charlotte Catholic. |
| **Photography Club** | Mr. Johnson | 623 | The Photography Club creates an opportunity for students to build a community of interest through exploring the world of photography. The club establishes a venue for amateur student photographers to learn about the latest developments in cameras, image editing software, and photographic technology… |
| **Rosary Club** | Mrs. Friedman | 303 | The purpose of the Rosary club is to foster a deeper understanding and appreciation of the peaceful grace provided through the prayer of the Holy Rosary. |
| **Smiley Note Club** | Mrs. Madden | 532 | The Smiley Note Club wishes to make students in the CCHS community feel welcomed and cared for by writing kind words on sticky notes - or smiley notes - that will be posted around the school. |
| **St. Augustine Club** | Mr. Kennelly | 309 | The St. Augustine Club inspires students to deepen their relationship with Christ through prayer and service. Named after Saint Augustine’s transformation from doubt to faith, the club encourages teens to seek truth, purpose, and a living faith in their daily lives. The club seeks to meet at least o… |

### Culture — 4 clubs

| Club | Staff advisor | Room | Description |
| --- | --- | --- | --- |
| **Achievers Club** | Dr. Sigwald | 225 | The purpose of the Achievers Club is to create an intentional space for sharing among Black students and other students at Charlotte Catholic. Club members, in consultation with their advisor, will determine guest speakers, presentations, topics for discussion, and/or service-learning projects throu… |
| **Asian American Pacific Islander Club** | Mr. Pham | Library | The AAPI Awareness Club is a club that allows students who are interested in or share an Asian-American Pacific Islander ethnic background and the Catholic faith. Together we aspire to spread awareness about different Asian cultures and educate others on topics such as Asian hate and discrimination. |
| **German Club** | Mrs. Schmid-Rankin | 527 | The German Club works to promote the German language and culture through educational meetings, events, and service projects. |
| **Spanish Club** | Ms. Palomino | 204 | The mission of the Spanish Club is to further educate our students by sharing experiences of Spanish-speaking communities by bringing in Spanish speakers to talk about their lives. |

### Sports — 15 clubs

| Club | Staff advisor | Room | Description |
| --- | --- | --- | --- |
| **Climbing Club** | Mr. Kalbaugh | 211 | In the Climbing Club we will meet monthly or bi-monthly to climb at one of the three Inner Peaks locations in Charlotte. Members of the rock climbing club can use these meetings at the Inner Peaks locations to socialize, partake in climbing, and learn new climbing skills. |
| **Fellowship of Christian Atheletes** | Mr. Christmas | AD Office | The purpose of the Fellowship of Christian Athletes is to help athletes to know and grow in Christ and lead others to do the same through volunteering and evangelization. |
| **Figure Skating Club** | Ms. El Fahsi | 208 | The purpose of the Figure Skating Club is to connect students who share a passion for figure skating and to help those interested learn how to skate. The club officers and members meet once a month in Room 208 to plan upcoming social skating events, activities, and community service projects. |
| **Girls' Rugby Team** | Mr. Zenmke | Carolina Sports Complex | — |
| **Golf Club** | Mr. Panther | 214 | The CCHS Golf Club is a group of service-oriented students who strive to have a positive impact on the community while enjoying the game of golf. |
| **Lacrosse Club** | Mr. Kalbaugh | Davie Park | The Lacrosse Club's purpose is to get people together to learn about and play lacrosse in a fun and relaxed setting while also making new friends. |
| **Men's Rugby Club** | Mr. Kuhn | 219 | The purpose of the Rugby Club is to represent CCHS and our catholic faith against other rugby teams while displaying virtue, loyalty and bringing honor to Charlotte Catholic. |
| **Pickleball Club** | Mrs. Best | Campus Ministry | The purpose of the Pickleball Club is to allow students to participate in a very fun sport and make lasting connections with other students. |
| **Ping Pong Club** | Mr. Needham | Commons | The Ping Pong Club’s goal is to establish a community of new or existing ping pong players. We aim to improve upon the game in new, meaningful, and creative ways. |
| **Running for a Reason** | Mr. Georges | 316 | The purpose of the Running with Reason club is to help raise awareness for different charities in charlotte by attending 5ks that are supporting them. We will focus on a different charity each quarter. |
| **Sailing Club** | Mrs. Tripp | 324 | The purpose of the Sailing Club is to have fun sailing with friends and learn how to sail. |
| **Skateboarding Club** | Mr. Whitsell | Renaissance Skate Park | Make Friends through skating and promote skating in the community by cleaning skate parks. We meet after school to plan where to skate and or clean on the weekends. |
| **Soccer Souls** | Mrs. Yarussi | 311 | The mission of Soccer Souls is to spread the joy of soccer to others who either don’t know the game or don’t have the resources to play. |
| **Sports Medicine** | Mr. Wisocki | Training Room | The Sports Medicine Club works to provide the best healthcare for athletes at CCHS while also educating students in methods of sports medicine and athletic care. |
| **Wakeboard Club** | Mr. Hage | South Town Waterpark | The Wakeboarding Club offers students an opportunity to experience the sport of wakeboarding. Whether you are a beginner or an experienced rider, the club provides a supportive environment to learn, improve, and enjoy the sport responsibly. Join us to experience the thrill of wakeboarding while comp… |

### General Interest — 9 clubs

| Club | Staff advisor | Room | Description |
| --- | --- | --- | --- |
| **Art Club** | Mrs. Parks | 621 | The Art club will work to build a community with a shared common love for art and learn and improve drawing, painting, and 3D art skills. |
| **Card Game Club** | Mr. Sifuentes | 304 | The Card Game Club is centered around playing various card games. Some of these games include Go Fish, Uno, and Blackjack. Members meet once a week and create groups to play based on interest in different card games. |
| **Caring Cards Club** | Mr. Galarde | 534 | Our mission is to make sure others feel supported and cared for while undergoing hard times. We will strive to leave an impact on others and consistently try to brighten their day as much as possible. |
| **Flour Power** | Ms. Cabanna | 512 | The Flour Power Baking Club hosts bake sales throughout the year to raise money for charity and hosts baking events to donate baked goods. |
| **Model United Nations** | Ms. Waldron | — | — |
| **Music Appreciation Club** | Mr. Queen | Math Workroom | The Music Appreciation Club provides a space for students to explore and discuss influential albums from across genres and eras. Each meeting focuses on both the musical and cultural impact of selected works, encouraging thoughtful listening and discussion. Members will also collaborate with the Mus… |
| **Play it Forward** | Mr. Dorsett | 306 | A club that meets once a month to collaborate on board and strategy games. |
| **Pokemon Club** | Mr. Tucker | 517 | The Pokemon Club allows students to come together in a fun, accepting environment to enjoy Pokemon and make friends. |
| **Sew Fun** | Ms. Mirizio | 620 | Sew fun is a club that teaches people how to sew and use a sewing machine. During this club we will make things like mini pillows, pencil cases, and more. We will be donating all of our completed projects to Saint Judes Children's Hospital at the end of the year as our service project. Our club prom… |
## Method

### Re-verification 2026-12-06 (plan consistency7, self-scan)

- https://www.charlottecatholic.org/departments/campus-ministry/clubs, read 2026-12-06 in Chrome
 (a scripted fetch returns 403). The page now says "The following clubs have been updated for
 the 26-27 school year." Counted from the rendered `.fsElementTitle` blocks, leaving out the
 page furniture (Logo Image, Logo Title, Departments, Navigation, Links & Resources, Stay
 Connected) and the six category headings: **61 clubs**, Education 16, Service 12, Community 7,
 Culture 5, Sports 13, General Interest 8. The 76-club list above (compiled 2026-08-18) is the
 2025-26 directory.
- New on the 2026-27 directory (not in the 76): Cougar Math Tutoring, Health Occupations Students
 of America, Learning & Lattes, Mock Trial, Moot Court, Science Interest Club, Alex's Lemonade
 Stand, Daughters of Mary, Holy Angels, Random Acts of Kindness, Sons of St. Joseph, Elderly
 Hearts, Golden Paws, Mums for Moms, Roamin' Catholic, Bilingual Buddies, Traditional Spanish
 Music & Culture Club, Collegiate Athletics Recruiting Society, Fishing Club, Fueling Success in
 Sports, Gloves Up, Sports Debate, Women's Varsity Athletics, Film Club, The Soul Servants of
 Uplifting Lives, Table Top Games Club, Theatre Club (and renamings such as "Voices for All Club
 (ASL)", "Mental Health Awareness Club", "Asian American Pacific Islander Awareness Club").
- Advisor and room lines read verbatim: "Voices for Life Staff Advisor: Mrs. Cona Room: 200 &
 202"; "Fellowship of Christian Atheletes Staff Advisor: Mr. Christmas Room: Gym"; "Daughters of
 Mary Staff Advisor: Mrs. Jerome Room: Chapel"; "Sons of St. Joseph Staff Advisor: Mr. Sie Room:
 Chapel"; "Roamin' Catholic Staff Advisor: Mr. Kuhn Room: 219"; "The Soul Servants of Uplifting
 Lives Staff Advisor: Mr. Chuttey Room: 400". The page names staff advisors only, no students.

### Re-verification 2026-12-06 (plan consistency7, implement)

Re-read the directory in Chrome and counted it from the rendered `.fsElementTitle` blocks (page
furniture and the six category headings left out): 61 clubs, Education 16, Service 12, Community 7,
Culture 5, Sports 13, General Interest 8, as the self-scan found. Every club, advisor and room is in
"The 61 clubs (2026–27 directory)" above. 27 clubs print no description yet. The Club Catalog,
its headline, the Affinity and Academic & Competitive cards, the Applicant's Edge line and the
Compare `us-organizations` cell are rebuilt from it (plan consistency7, CCHS-W1).

### Re-verification 2026-12-06 (plan consistency8, self-scan)

https://www.charlottecatholic.org/departments/campus-ministry/clubs, read in Claude in Chrome (rendered `textContent`) 2026-12-06, still "updated for the 26-27 school year". 61 "Staff Advisor:" entries. Mr. Tucker advises two clubs with two different rooms, verbatim: "Robotics Club Staff Advisor: Mr. Tucker Room: 512" and "Collegiate Athletics Recruiting Society Staff Advisor: Mr. Tucker Room: 517". The 2025–26 directory below listed Robotics in 517; the 2026–27 one lists it in 512, the same room as "Global Citizens Club Staff Advisor: Ms. Cabana Room: 512". The app matches the live page on both clubs. Room values: 57 filled, 3 blank and 1 "TBD", so "all but four list a meeting room" holds.


---

## Sources referenced across these documents

- https://resources.finalsite.net/images/v1753815058/charlottecatholicorg/f73esbbzrom3skvql13w/25-26StudentHandbookFinal.pdf
- https://resources.finalsite.net/images/v1756128027/charlottecatholicorg/f5yfsecttu3cgmmtsh3f/CCHSSchoolProfile25-26FinalforOnline.pdf
- https://resources.finalsite.net/images/v1771958102/charlottecatholicorg/ggbqwr7ecdypclivyab5/2026-2027CurriculumGuideedited.pdf
- https://resources.finalsite.net/images/v1792434010/charlottecatholicorg/dyhoar9lun1tsumzcefl/Handbook2026-27-rev1.pdf
- https://www.catholicnewsherald.com/faith/147-news/school-header/1702-charlotte-catholic-debate-speech-team-brings-home-more-awards
- https://www.charlottecatholic.org/about-us/new-family-resources
- https://www.charlottecatholic.org/community/parents/parent-information-guide/student-life-cougar-passes-student-passes
- https://www.charlottecatholic.org/departments/campus-ministry/clubs
- https://www.charlottecatholic.org/departments/campus-ministry/student-service-hours
