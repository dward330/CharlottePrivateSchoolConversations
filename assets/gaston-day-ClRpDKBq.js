var e=`gaston-day`,t=`school-at-a-glance`,n=12,r=[{subtopic:`Official Site Research`,source_file:`Gaston Day School - School at a Glance - Official Site Research.md`,preview:`# Gaston Day School — School at a Glance — Official Site Research 2026-12-23 from gastonday.org (Gaston Day School, 2001 Gaston Day School Rd., Gastonia, NC 28056; confirmed by name and city in the site header, on the Welcome page and in the 2025–2026 Academic Profile). A nonsectarian, college-preparatory school for…`,text:`# Gaston Day School — School at a Glance — Official Site Research

**2026-12-23** from gastonday.org (Gaston Day School, 2001 Gaston Day School Rd., Gastonia, NC
28056; confirmed by name and city in the site header, on the Welcome page and in the
2025–2026 Academic Profile). A nonsectarian, college-preparatory school for preschool through
grade 12, founded in 1967.

**How it was read.** Every page was read in Claude in Chrome. gastonday.org is a WordPress
site: page text was read with \`get_page_text\` and, for accordions, \`textContent\`; the site's
own page sitemap (\`/wp-sitemap-posts-page-1.xml\`, 177 entries, most of them theme demo pages)
and its search endpoint were used to find every page that mentions founding, history,
trustees, acreage, alumni, re-enrollment and the endowment. The **Fast Facts page is
images with no text or alt text**: each figure was read from the image (the files are
\`/wp-content/uploads/2016/09/facts-01…12\` and \`/2019/11/fast-facts-enrollment.png\`,
\`/2019/11/fast-facts-class-size.png\`, so the tiles date from 2016 and 2019 uploads). The
strategic plan lives on the school's own subdomain, future.gastonday.org; its Progress
figures are Elementor counters whose markup shows "1", so each value was read from the
counter's \`data-to-value\`. The 2024–2025 Annual Report is a Yumpu flipbook the Support page
links as the school's own ("CLICK HERE for the 2024/2025 Annual Report", uploaded by the
account \`gastonday\` on 19.09.2025); its pages are images and were read by eye in the reader
(the Yumpu cookie banner was answered "Reject all"). Two PDFs on gastonday.org were
downloaded (HTTP 200) and read with \`pdftotext -layout\`:

- Academic Profile 2025-2026, November edition, \`25-26-GDS-Profile-1.pdf\` (438,103 bytes,
 SHA-1 \`13abde1fe0bbf5b7a60afa83b4694d30f4d58008\`, created 2025-11-04), the edition the live
 College Counseling page links. Its basic facts match the September edition
 (\`New-GDS-Profile-25-26.pdf\`, SHA-1 \`01d77982acc425edd5aabb8ea8c82ebc9b9922cd\`), which the
 College Support record also transcribes.
- Campus Map, \`MAP-Flyers.pdf\` (2,156,832 bytes, SHA-1
 \`05b5cca6d38cc148124b21fb58a2a58c98f2a0c3\`, created 2025-09-04), linked from the site header
 and the College Counseling page.

The school's federal tax return was read on ProPublica Nonprofit Explorer (Step 2b of the
skill), for financials the site does not publish.`},{subtopic:`Sources`,source_file:null,preview:`| ID | URL | What it holds | |---|---|---| | G1 | https://www.gastonday.org/ | Home: "EST. 1967"; "Founded in 1967 … preschool through Grade 12" | | G2 | https://www.gastonday.org/fast-facts/ | Fast Facts images: EST. 1967; 500 approximate enrollment; Ages 3–18, preschool through 12th grade; 10:1 student-teacher…`,text:`| ID | URL | What it holds |
|---|---|---|
| G1 | https://www.gastonday.org/ | Home: "EST. 1967"; "Founded in 1967 … preschool through Grade 12" |
| G2 | https://www.gastonday.org/fast-facts/ | Fast Facts images: EST. 1967; 500 approximate enrollment; Ages 3–18, preschool through 12th grade; 10:1 student-teacher ratio; 15 average class size; independent non-sectarian college preparatory; serving five counties |
| G3 | https://www.gastonday.org/welcome/ | Founding, students, faculty and staff, five counties, accreditation, memberships, history (Belmont, 131 students, first headmaster), mission, community values, core beliefs, Head of School |
| G4 | https://www.gastonday.org/faculty-directory/ | Administration + Staff list, Lower School and Middle + Upper School faculty lists |
| G5 | https://www.gastonday.org/early-lower-school/ | Head of Lower School; Lower School is Preschool – grade 4 |
| G6 | https://www.gastonday.org/middle-school/ | Middle School is grades 5–8; contact is the Head of School |
| G7 | https://www.gastonday.org/upper-school/ | Head of Upper School; Upper School is grades 9–12 |
| G8 | https://www.gastonday.org/international/ | Director of International Programs; ABC Education Group; GDS Global Classroom Initiative |
| G9 | https://www.gastonday.org/shangde/ | Gaston Day School Shanghai Shangde program, founded February 2019 |
| G10 | https://www.gastonday.org/support/ | Gaston Day School Fund (formerly the Annual Fund); Endowment Fund; capital campaigns; link to the 2024/2025 Annual Report; Director of Development |
| G11 | https://www.gastonday.org/capital-campaign/ | 2025 Capital Campaign, "Together We Build Tomorrow": three areas, the Upper School Academic Building |
| G12 | https://future.gastonday.org/ | Strategic plan site, "Lead the Way – Gaston Day School's Plan for Today and Tomorrow" |
| G13 | https://future.gastonday.org/letters-from-leadership/ | Letters from the Head of School and the Chair of the Board of Trustees |
| G14 | https://future.gastonday.org/strategic-plan/ | The Strategic Framework: four priorities; FAQ |
| G15 | https://future.gastonday.org/progress/ | Evidence of Progress counters: 10M, 3, 4, 500 |
| G16 | https://future.gastonday.org/invitation/ | The Capital Campaign invitation |
| G17 | https://www.yumpu.com/en/document/view/70764348/gds-annual-report-2024-25 | GDS Annual Report 2024-25 (linked from G10): Head of School and Board letters, Annual Fund Numbers at a Glance, Rankin Hall, donors, spotlights |
| G18 | https://www.gastonday.org/wp-content/uploads/2025/11/25-26-GDS-Profile-1.pdf | Academic Profile 2025-2026 (November edition), linked from https://www.gastonday.org/collegecounseling/ |
| G19 | https://www.gastonday.org/wp-content/uploads/2025/09/MAP-Flyers.pdf | Campus Map (September 2025) |
| G20 | https://projects.propublica.org/nonprofits/organizations/566076613/202621279349302087/full | Form 990, tax year 2024 (July 1, 2024 – June 30, 2025), Gaston Day School Inc, Gastonia, NC, EIN 56-6076613, ObjectId 202621279349302087, submitted 2026-05-07 |`},{subtopic:`Students and campus`,source_file:null,preview:`- "Founded in 1967, Gaston Day School is a nonsectarian, college-preparatory school for grades Preschool through 12 with approximately 500 students and 65 full and part-time faculty and staff." (G3) - Fast Facts images (G2): "500 / APPROXIMATE / Enrollment"; "Ages 3–18 / PRESCHOOL THROUGH 12TH GRADE"; "Hey, We know…`,text:`- "Founded in 1967, Gaston Day School is a nonsectarian, college-preparatory school for grades
 Preschool through 12 with approximately 500 students and 65 full and part-time faculty and
 staff." (G3)
- Fast Facts images (G2): "500 / APPROXIMATE / Enrollment"; "Ages 3–18 / PRESCHOOL THROUGH 12TH
 GRADE"; "Hey, We know you. / 10:1 / Student: Teacher Ratio"; "15 / AVERAGE CLASS Size".
- Academic Profile 2025-2026 (G18), FAST FACTS column: "PS-12 Enrollment #: 510"; "Class of
 2026: 35"; "FT Faculty: 68"; "Student/Faculty Ratio: 8:1".
- "Gaston Day attracts students from a five county area including Gaston, Mecklenburg,
 Lincoln, Cleveland, and York" (G3). The Fast Facts image reads "Serving / 5 FIVE COUNTIES"
 over a map of Lincoln, Cleveland, Gaston, Mecklenburg and York (G2). The profile: "the
 school serves communities in a five-county area: Gaston, Lincoln, Cleveland, Mecklenburg,
 and York counties." (G18)
- Divisions: "Lower School (Grades Preschool – 4)" (G5); "Middle School (Grades 5-8)" (G6);
 "Upper School (Grades 9-12)" (G7).
- Address: "2001 Gaston Day School Rd., Gastonia, NC 28056" (site header; G18 prints "2001
 Gaston Day School Road").
- Campus Map (G19), the buildings and grounds it names: "A. Main Office (check-in here)";
 "B. The William S. Henry Family Academic Building"; "C. Pamela Kimbrell Warlick Visual &
 Performing Arts Center"; "D. The Pharr Athletic Field"; "E. Kimbrell Learning Center";
 "F. The Dot Kimbrell Playground"; "G. Rankin Hall"; "H. The Quad"; "I. The James Heyward
 Henry Student Activity Center (including Gym & Dining Hall)"; "J. Quad Field"; "K. Spirit
 Rock"; "L. Henry Field"; "M. Francis H. Henry Baseball Field"; "N. Spartan Field House".
- Rankin Hall (G17, "All About Rankin Hall"): "This fall, Gaston Day School proudly opened
 Rankin Hall, a 25,000-square-foot academic facility that now serves as the new home for our
 Upper School. With 13 state-of-the-art classrooms, three conference rooms, dedicated study
 and social areas, administrative offices, and a spacious lecture hall"; "As the first new
 building constructed on our campus in nearly 20 years"; "It is named in honor of Dr. Richard
 Rankin, former long-time Head of School". The Director of Development's letter in the same
 report: "This fall, we will open the doors to Rankin Hall, our first new building in two
 decades. This 25,000 square foot Upper School Academic Building will house 13 classrooms,
 three conference rooms, study and social areas, offices, and a lecture hall." The Capital
 Campaign page (G11) gives the same building: "a beautiful 25,000-square-foot space featuring
 13 classrooms, 3 conference rooms, study and social areas, offices and a lecture hall".
- Progress counters (G15): "Raised for new academic spaces" 10M; "New Lower School Classrooms
 in 25/26" 3; "Expanded Middle School Classrooms in 26/27" 4; "Students Impacted Each Year by
 Your Engagement" 500.
- "Gaston Day School is an independent non-sectarian college preparatory school." (G2 image)
- Teams: "Spartans / SPORTS TEAMS GRADES 6-12" (G2 image). Sports holds the teams.`},{subtopic:`Faculty`,source_file:null,preview:`- "FT Faculty: 68" (G18, 2025-2026). - "approximately 500 students and 65 full and part-time faculty and staff" (G3, undated). - The directory (G4) lists names and roles; it is a staff list, not a count the school publishes, so no faculty count is taken from it. - Strategic plan (G14): "Continued investment in…`,text:`- "FT Faculty: 68" (G18, 2025-2026).
- "approximately 500 students and 65 full and part-time faculty and staff" (G3, undated).
- The directory (G4) lists names and roles; it is a staff list, not a count the school
 publishes, so no faculty count is taken from it.
- Strategic plan (G14): "Continued investment in competitive salaries, benefits, and
 professional growth opportunities ensures that the school attracts and retains talented
 faculty"; "continued investment in faculty through innovation grants, expanded professional
 development opportunities, and resources that allow educators to pursue passion projects".
- Annual report (G17): "100% FACULTY/STAFF PARTICIPATION" in the 2024–25 annual fund.`},{subtopic:`Accreditation and governance`,source_file:null,preview:`- Welcome (G3): "accredited by the Southern Association of Colleges and Schools. It is also a member of the National Association of Independent Schools, the Southern Association of Independent Schools, and the North Carolina Association of Independent Schools and approved by the North Carolina Department of…`,text:`- Welcome (G3): "accredited by the Southern Association of Colleges and Schools. It is also a
 member of the National Association of Independent Schools, the Southern Association of
 Independent Schools, and the North Carolina Association of Independent Schools and approved
 by the North Carolina Department of Education."
- Profile (G18), ACCREDITATION & MEMBERSHIPS: "Cognia: Southern Association of Colleges and
 Schools Commission on Accreditation and School Improvement (SACS CASI)"; "North Carolina
 Association of Independent Schools (NCAIS)"; "Southern Association of Independent Schools
 (SAIS)"; "National Association of Independent Schools (NAIS)"; "National Association for
 College Admissions Counselors (NACAC)"; "Association of College Counselors in Independent
 Schools (ACCIS)".
- Head of School: "Davidson Hobson, Head of School" (G3); "Davidson R. Hobson / Head of School"
 (G12, G13, G18); "Davidson Hobson Head of School" (G4).
- Administration (G4, Administration + Staff, roles as listed): Rebekah Bing, Executive
 Assistant to the Head of School; Lulu Brase, Director of Athletics; James Buie, Director of
 Security; Jason Cansler, Technology Coordinator; Julieann Dellibovi, Head of Lower School;
 Susan Gibson, Associate Director of Admissions & Registrar; Connie Grant, Comptroller;
 Hayley Hannon, School Counselor; David Ibsen, Director of Development; Kevin Napp, Director
 of Admissions; Vann Noblett, Director of Finance and Operations; Megan Price, Human
 Resources & Development Coordinator; Dave Reed, Chef & Food Services; Carolyn Senter, Head
 of Upper School & Director of International Programs; Sandra Stewart, Finance Office
 Administrator; Ben Tipton, Director of Campus Operations; Jenny Uible, Middle School
 Coordinator & Dean of Students. Peter Gangemi is "Director of College Counseling" (G4).
- Profile (G18), ADMINISTRATION: "Head of School | Davidson R. Hobson"; "Head of Upper School
 | Carolyn Senter"; "Director of Admissions | Kevin Napp"; "Director of Athletics | Lulu Brase".
- Board of Trustees: "LeeAnn Harris / Chair Board of Trustees" (G13); "LeeAnn Harris / Chair,
 Board of Trustees" (G17). The site publishes no trustee list.
- Mission: "To educate our students and prepare them for academic success and responsible,
 productive lives." (G3, G18). The plan site (G12) words it "Educate our Students and Prepare
 Them for Academic Success and Responsible Productive Lives."
- Vision (G12): "Gaston Day will be a Recognized as a Leading Independent School Known for
 Academic Excellence" [sic: "be a Recognized"]. The Welcome page has an "Our Vision" heading
 with no text under it.
- Community Values (G3): "Integrity", "Excellence", "Curiosity and Creativity", "Service and
 Generosity", "Responsibility and Self-Discipline", "Confidence and Courage", "Respect for
 Self and Others".
- Core Beliefs (G3): "Student Centered" ("The student is at the center of everything we do;
 the growth of the student is our foremost consideration."), "Teaching Excellence",
 "Challenging and Relevant Curriculum", "Safe and Nurturing Community".
- Strategic plan (G12, G14): "Lead the Way – Gaston Day School's Plan for Today and Tomorrow."
 "It identifies four interconnected priorities that guide decision-making investment and
 growth." The FAQ: "The Strategic Plan focuses on: Committing to Gaston Day's identity;
 Enhancing the academic and student experience; Creating an engaged community; Ensuring
 financial sustainability". "Over the past year our strategic planning process brought
 together voices from across the school community. Students, parents, alumni, faculty,
 trustees and friends shared insights" (G12, G13). "Many elements of the plan are already
 underway. Others will roll out over the next several years" (G14). The plan's leadership
 program is named "the GDS Leadership Program" (G14).`},{subtopic:`Finances`,source_file:null,preview:`- Gaston Day School Fund (G10): "Gifts given under the Gaston Day School Fund (formerly the Annual Fund) support the school's operating budget for the current academic year. It is the money that makes up the difference between what tuition revenue produces and the cost of operating the school." - Annual report 2024–25…`,text:`- Gaston Day School Fund (G10): "Gifts given under the Gaston Day School Fund (formerly the
 Annual Fund) support the school's operating budget for the current academic year. It is the
 money that makes up the difference between what tuition revenue produces and the cost of
 operating the school."
- Annual report 2024–25 (G17), "Annual Fund Numbers AT A GLANCE": "TOTAL ANNUAL FUND
 $265,224"; "UNRESTRICTED DOLLARS $250,215"; "ATHLETIC CLUB DOLLARS $7,083"; "THEATER GUILD
 DOLLARS $7,925"; "100% FACULTY/STAFF PARTICIPATION"; "100% BOARD OF TRUSTEES PARTICIPATION".
 The donor list header: "acknowledge gifts made to Gaston Day School between July 1, 2024, and
 June 30, 2025". Read by zooming the page image; every digit confirmed.
- Annual report cover note (G17): during "Together We Build Tomorrow: A Volunteer Week for
 Gaston Day", "48 volunteers completed 77 tasks, $14,340 was raised through 52 gifts".
- 2025 Capital Campaign (G11): "2025 Capital Campaign"; "The rallying cry for our latest
 capital campaign is: Together We Build Tomorrow"; funds go to "Campus Growth", "Community
 and Connection" and "Financial Strength and Stability – Endowment Fund". Community and
 Connection names "The Quad, The Library, Commons Area, The Plaza in the James Heyward Henry
 Student Activity Center, and general campus improvements such as paving, HVAC and
 transportation assets". No goal or total is published on the page.
- Head of School's letter (G17): "the investment in Rankin Hall and a reimagined campus
 quad"; "We are grateful for the early and enthusiastic support from donors and friends who
 helped turn this vision into reality even before the official launch of our capital
 campaign this fall."
- Progress (G15): "Raised for new academic spaces" 10M (the counter's suffix is "M"; no "$"
 prefix is printed).
- Invitation (G16): "The Capital Campaign offers an opportunity to take part in that shared
 responsibility."
- Strategic plan (G14): "Strategic growth of the school's endowment supports faculty
 excellence, academic innovation, and student access." "The Gaston Day School Fund allows the
 school to pursue academic and student-life opportunities in real time without waiting for
 next year's budget."
- Support (G10): "Endowment Gifts: Gifts to the Endowment Fund secure the wellbeing and
 longevity of Gaston Day School in the future." No endowment figure is published on the site.

### Form 990 (G20), the secondary source for financials

Read 2026-12-23 on ProPublica Nonprofit Explorer. Search "Gaston Day School" returned one
organization, "Gaston Day School Inc, Gastonia, NC" (name and city match). The latest filing
is tax year 2024, "tax year beginning 07-01-2024, and ending 06-30-2025", submitted
2026-05-07, signed 2026-01-31. Schedule D and Part I were read at their own rendered pages
(\`/nonprofits/full_text/202621279349302087/IRS990ScheduleD\` and \`/IRS990\`).

- **Schedule D, Part V, line 1g, column (a), end-of-year endowment: 9,873,819.** Columns
 (b)–(e): 9,290,246; 8,666,950; 8,552,228; 10,057,626. Line 2: board-designated 18.010 %,
 permanent 60.610 %, term 21.380 %. Line 3a(i), funds held by unrelated organizations: Yes.
- **Part I, line 22, net assets, end of year: 35,080,935** (beginning of year 33,729,244).
- Part I, line 12, total revenue: 12,247,016 (prior year 20,420,497). Line 18, total expenses:
 11,878,676. Recorded, not printed (as for Davidson Day).
- Part I, line 21, total liabilities: 7,837,920. **Never printed** (user, 2026-12-16, no-debt
 rule). Recorded here so a later re-check does not add it back.
- Part I, lines 3–6: 12 voting members of the governing body, all independent; 182 employees
 in calendar 2024; 170 volunteers. Non-financial, so not printed (the 990 is evidence for The
 School's Finances only).`},{subtopic:`History`,source_file:null,preview:`- "Founded in 1967" (G1, G3, G18); "EST. 1967" (G1, G2). - "Originally located in Belmont, North Carolina, Gaston Day began with 131 students in grades 1 through 9 under the leadership of Mr. J.B. "Bill" Davis as headmaster." (G3) - Rankin Hall opened in fall 2025 (G17: the 2024–25 report, published 19.09.2025, says…`,text:`- "Founded in 1967" (G1, G3, G18); "EST. 1967" (G1, G2).
- "Originally located in Belmont, North Carolina, Gaston Day began with 131 students in grades
 1 through 9 under the leadership of Mr. J.B. "Bill" Davis as headmaster." (G3)
- Rankin Hall opened in fall 2025 (G17: the 2024–25 report, published 19.09.2025, says "This
 fall, Gaston Day School proudly opened Rankin Hall"), the first new building on campus in
 nearly 20 years, named for Dr. Richard Rankin, former long-time Head of School.
- "The Gaston Day School Shanghai Shangde program was founded in February 2019, under the
 partnership between Gaston Day School, Gastonia, North Carolina, United States, and Shanghai
 Shangde Experimental School, Shanghai, China. As an overseas joint program of Gaston Day
 School, the Gaston Day School Shanghai Shangde program offers a US high school curriculum."
 (G9)
- 2025: the "Together We Build Tomorrow" capital campaign (G11; officially launched in fall
 2025, G17).
- 2025–26: 3 new Lower School classrooms; 2026–27: 4 expanded Middle School classrooms (G15).
- The strategic plan, "Lead the Way", came from a year-long planning process (G13). The
 2024–25 report's Head of School letter (G17, page 3): "We also took important steps forward
 as an institution. With our Board of Trustees, we launched a strategic planning process
 designed to chart the course for Gaston Day's future. Hundreds of you—parents, students,
 alumni, and faculty—shared your thoughts through surveys and focus groups, helping us
 clarify our collective hopes and values." So the planning ran in 2024–25 and the plan
 followed in 2025–26.
- Gaston County community partner: "Gaston Day School is proud to be a partner with Go Gaston
 NC" (G3). Not a history fact; not used.`},{subtopic:`Stated two ways`,source_file:null,preview:`- Enrollment. Fast Facts image "500 approximate" (G2, a 2019 upload) and Welcome "approximately 500" (G3, undated) against the 2025–2026 profile's "510" (G18). College Support already prints 510 ("a 510-student school"). - Ratio. Fast Facts image "10:1 Student: Teacher Ratio" (G2, a 2016 upload) against the profile's…`,text:`- **Enrollment.** Fast Facts image "500 approximate" (G2, a 2019 upload) and Welcome
 "approximately 500" (G3, undated) against the 2025–2026 profile's "510" (G18). College
 Support already prints 510 ("a 510-student school").
- **Ratio.** Fast Facts image "10:1 Student: Teacher Ratio" (G2, a 2016 upload) against the
 profile's "Student/Faculty Ratio: 8:1" (G18, 2025-2026). The two count different things
 (teacher vs faculty), but a parent would read them as one figure.
- **Faculty.** Welcome "65 full and part-time faculty and staff" (G3, undated) against the
 profile's "FT Faculty: 68" (G18). The Welcome figure includes staff and part-time and is
 still smaller, so it is the older one.
- **Head of Lower School's first name.** "Julie Dellibovi" (G5, and After School and Summer
 Programs cards) against "Julieann Dellibovi" (G4, the directory). Both are the school's own.
- **Accreditor's name.** "Southern Association of Colleges and Schools" (G3) against "Cognia:
 Southern Association of Colleges and Schools Commission on Accreditation and School
 Improvement (SACS CASI)" (G18). The same body under its current and older names.
- **Across the app's cards.** Sports (Facilities) prints "60 acres" and "A 60-acre campus",
 cited to Private School Review, a third-party site; the school's own pages give no acreage.
 Sports also says "the school publishes no facility inventory" and "Athletics venues: Not
 published. No gymnasium, field, court or pool inventory appears on any accessible page",
 while the school's own Campus Map (G19, September 2025) names the James Heyward Henry
 Student Activity Center (including Gym & Dining Hall), The Pharr Athletic Field, Quad
 Field, Henry Field, the Francis H. Henry Baseball Field and the Spartan Field House.`},{subtopic:`User decisions (2026-12-23)`,source_file:null,preview:`- Figures: the 2025–2026 profile, dated. The tiles and cells print 510 students, 8:1 and 68 full-time faculty, each dated 2025–26, matching College Support's 510. The ratio cell also says the Fast Facts page shows 10:1, because that gap matters to a parent. The Fast Facts "500 approximate" and the Welcome page's 65…`,text:`- **Figures: the 2025–2026 profile, dated.** The tiles and cells print 510 students, 8:1 and
 68 full-time faculty, each dated 2025–26, matching College Support's 510. The ratio cell
 also says the Fast Facts page shows 10:1, because that gap matters to a parent. The Fast
 Facts "500 approximate" and the Welcome page's 65 faculty and staff go in \`verify\` notes.
- **The Sports card is fixed in the same plan.** The Private School Review 60 acres and its
 citation come out, and the Facilities card names the venues on the school's own Campus Map
 (G19). Glance's campus-size cell stays NOT STATED, so the two cards agree.`},{subtopic:`Not found`,source_file:null,preview:'Pages checked: G1–G19, the page sitemap, `/academics/`, `/back-to-school-2627/`, `/profilelinks/`, `/earlyaction/`, `/newsletters/`, `/why-gaston-day-school/`, `/rentals/`, and the site search for "acres", "acre", "trustees", "founded", "Rankin", "Belmont", "headmaster", "alumni", "re-enroll", "endowment", "Hobson",…',text:`Pages checked: G1–G19, the page sitemap, \`/academics/\`, \`/back-to-school-2627/\`,
\`/profilelinks/\`, \`/earlyaction/\`, \`/newsletters/\`, \`/why-gaston-day-school/\`, \`/rentals/\`,
and the site search for "acres", "acre", "trustees", "founded", "Rankin", "Belmont",
"headmaster", "alumni", "re-enroll", "endowment", "Hobson", "Head of School", "anniversary",
"moved".

- Enrollment by division: not published.
- Re-enrollment or retention rate: not published.
- Alumni count: not published.
- Share of faculty with advanced degrees, doctorates, average tenure: not published.
- Campus acreage: not published on any school page.
- When the school moved from Belmont to its Gastonia campus: not published.
- Head of School's start date; past heads of school (other than the first headmaster and
 Dr. Richard Rankin, with no dates): not published.
- Trustee list and board size (only the Chair is named; the 990's 12 voting members is not
 site-published).
- Capital campaign goal or total: not published (only the Progress page's "10M raised for new
 academic spaces").
- School colors: not stated in words on any page (the brand's navy and gold are sampled from
 the logo in \`src/data/brands.ts\`).`},{subtopic:`LEADs (not to be printed)`,source_file:null,preview:`- Private School Review (third-party): enrollment 466, 45% on aid, average class size 15, 30% faculty with advanced degrees, endowment $8.5M, 60-acre campus. Never evidence. - NCES PSS 2023-24 (federal survey, not the school's own page): enrollment 448, 45.4 FTE teachers, 8.8:1. Not used in this area. - The Welcome…`,text:`- Private School Review (third-party): enrollment 466, 45% on aid, average class size 15, 30%
 faculty with advanced degrees, endowment $8.5M, 60-acre campus. Never evidence.
- NCES PSS 2023-24 (federal survey, not the school's own page): enrollment 448, 45.4 FTE
 teachers, 8.8:1. Not used in this area.
- The Welcome page's "enrollment continues to top 500 students" sits in an undated history
 paragraph.`},{subtopic:`Kept out on purpose`,source_file:null,preview:`- Every student's name. The annual report's Alumni Spotlight names a graduate ([name withheld]), its athletics page names athletes, and its photos show students; none is carried. - Staff phone numbers and emails (the directory and division pages print them). - Comparisons: "the area's leading independent,…`,text:`- Every student's name. The annual report's Alumni Spotlight names a graduate ([name
 withheld]), its athletics page names athletes, and its photos show students; none is
 carried.
- Staff phone numbers and emails (the directory and division pages print them).
- Comparisons: "the area's leading independent, non-sectarian, college preparatory school"
 (G1); "SAT scores on critical reading and math are consistently Gaston County's highest"
 and "the lower and middle schools score in the top half of the nation's independent schools"
 (G3); "our goal of becoming the finest independent day school in the Southeastern U.S."
 (G11).
- The 990's total liabilities (no-debt rule).
- Figures other areas hold: the AP pass rate, college acceptance and four-year college rates
 (College Support); tuition and the 26% tuition assistance (Financial Aid & Tuition); sports
 team counts and the athletics paragraph of the annual report (Sports); the arts paragraph
 (The Arts); service hours (Student Clubs).
- The donor list (names of private donors).`}],i={school_slug:e,topic_slug:t,section_count:12,sections:r};export{i as default,e as school_slug,n as section_count,r as sections,t as topic_slug};