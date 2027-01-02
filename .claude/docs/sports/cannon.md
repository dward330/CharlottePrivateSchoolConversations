# Cannon School — Sports
> Distilled from 19 source document(s) in `source-material/sports/cannon/`. Auto-extracted full text, lightly cleaned. Rebuilt 2027-01-02.
**Documents:** 247Sports Recruiting Rankings, Awards and Honors, Championships, Coaches, Pedigree and Continuity, College Commitments 2024-2026, College Commitments Class of 2027, D1 Matriculation, Facilities and Infrastructure, NIL Landscape, National Basketball Profile, Power 4 Offers, Professional Athletes, Redesign Research 2026, Sports Medicine and Performance, Sports Offered, Top 100 Recruiting Rankings, Varsity Roster Cross-Reference 2026, Wells Fargo Cup Standings 2020-2026, Win-Loss Records


---

## 247Sports Recruiting Rankings

*Source file: `Cannon - Sports - 247Sports Recruiting Rankings.md`*

# Cannon — Sports — 247Sports Recruiting Rankings

**Provenance.** Captured 2026-10-26 during `/plan recruitranks` by fetching 247Sports' public
North Carolina state recruiting lists (HTTP GET, no login; each list page carries national,
position and state rank, stars, composite score, listed high school and commitment per row).
Every football and basketball athlete on this school's College Pipeline roster
(`src/data/sportsPrograms/cannon.ts`, `pipeline.roster`) was matched by normalised name
(suffixes Jr./III dropped, punctuation stripped) AND graduating class, then accepted only if
247's listed high school is this school. **The app shows the 247Sports Composite** (user
decision 2026-10-26); the 247Sports in-house figures are recorded alongside for audit only.
Classes 2024–2026 are final (all signed and enrolled), so these ranks no longer move.

"NA" national rank = 247 publishes a state rank but no national rank for that player.
Sports other than football and basketball are not ranked by 247Sports and are out of scope.

## Recruiting rankings — matched athletes (247Sports Composite)

None. No football or basketball athlete on this roster appears on a 247Sports NC state list for their class.

## Recruiting rankings — not on a 247Sports NC list (unrated)

Searched by name across the NC lists for 2023–2027 (football, basketball, women's basketball).
Absence means 247 published no rating for the player (typical for walk-ons, D2/D3 commits and
girls' basketball, where 247 ranks only 0–2 NC players per class); the app shows a dash.

- '25 Maya McCorkle — Girls Basketball → East Tennessee State (D1)
- '25 Khloe Thompson — Girls Basketball → Winston-Salem State (D2)
- '27 Brooke Busby — Girls Basketball → Princeton (D1)

## Recruiting rankings — ranked at this school but NOT on our roster

Reverse sweep, classes 2024–2026, Composite lists: 247 lists these players at this school, but
no roster row exists. Leads for a future roster backfill only, NOT shown by this plan; a
247 commit is not proof of enrollment, so confirm against the school's own signing coverage first.

- '24 Austin Swartz — basketball, SG, 4★ 0.9807; Composite NC #5, national 50; 247 commit: Miami. https://247sports.com/player/austin-swartz-46133263/
- '24 Sean Birmingham — basketball, SF, 3★ 0.8500; Composite NC #15, national 308; 247 commit: UNC Greensboro. https://247sports.com/player/sean-birmingham-46137506/

## Recruiting rankings — list sources

Composite (shown in the app) and 247Sports in-house lists, NC, high-school institution group:

- https://247sports.com/season/<year>-football/compositerecruitrankings/?InstitutionGroup=HighSchool&State=NC — fetched for 2023, 2024, 2025, 2026, 2027 (append `&Page=2` for rows 51+)
- https://247sports.com/season/<year>-basketball/compositerecruitrankings/?InstitutionGroup=HighSchool&State=NC — fetched for 2023, 2024, 2025, 2026, 2027 (append `&Page=2` for rows 51+)
- https://247sports.com/season/<year>-womens-basketball/compositerecruitrankings/?InstitutionGroup=HighSchool&State=NC — fetched for 2023, 2024, 2025, 2026, 2027 (append `&Page=2` for rows 51+)
- https://247sports.com/season/<year>-football/recruitrankings/?InstitutionGroup=HighSchool&State=NC — fetched for 2023, 2024, 2025, 2026, 2027 (append `&Page=2` for rows 51+)
- https://247sports.com/season/<year>-basketball/recruitrankings/?InstitutionGroup=HighSchool&State=NC — fetched for 2023, 2024, 2025, 2026, 2027 (append `&Page=2` for rows 51+)
- https://247sports.com/season/<year>-womens-basketball/recruitrankings/?InstitutionGroup=HighSchool&State=NC — fetched for 2023, 2024, 2025, 2026, 2027 (append `&Page=2` for rows 51+)


---

## Awards and Honors

*Source file: `Cannon - Sports - Awards and Honors.pdf`*

CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
Individual Awards & Honors
Research Area — Player and coach honors beyond team titles
Headlined by Jaden Bradley's Gatorade POY and Reigan Richardson's McDonald's All-American honor; the CISAA POY
streak shows sustained boys-basketball talent.
AT A GLANCE
Gatorade POY Jaden Bradley — 2020 NC Gatorade Player of the Year (boys basketball)
AND MaxPreps national honoree, as a Cannon sophomore.
McDonald's Reigan Richardson ('21) — McDonald's All-American and Charlotte
All-American Observer State POY at Cannon, now a Duke star.
CISAA POY streak Four CONSECUTIVE Cannon boys-basketball players have won CISAA
Player of the Year (most recently Austin Swartz, unanimous).
Golf POY A 2014 girls' golf state champion was also named Charlotte Observer
Player of the Year.
AD recognition Athletic Director Chris Satterfield holds multiple NCADA and CMS Athletic
Director Awards.
Gatorade & National Player-of-the-Year Honors
Cannon's marquee individual honor is Jaden Bradley's 2020 North Carolina Gatorade Player of the Year
award in boys basketball — earned as a Cannon sophomore, when he averaged 23.1 points, 6.4 rebounds,
6.1 assists, and 2.9 steals, led the Cougars to a state title, and also drew MaxPreps national recognition and
conference Player of the Year honors. [Sources: NBA.com; Wikipedia — Jaden Bradley]
McDonald's All-American
Reigan Richardson (Class of 2021) was a 2021 McDonald's All-American, the 2020 Charlotte Observer
State of North Carolina Player of the Year, a CISAA Player of the Year, and NCISAA First-Team All-State —
ranked the No. 34 overall recruit nationally (No. 14 guard) by espnW before starring at Duke. [Sources:
Duke athletics/espnW; Charlotte Observer]
CISAA Players of the Year (Boys Basketball)
Cannon's most distinctive individual-honor story is its dominance of the CISAA Player of the Year award in
boys basketball: four consecutive winners, capped by Austin Swartz's unanimous selection. [Source:
Cannon Men's Basketball]
(cid:127) Austin Swartz — unanimous CISAA Player of the Year (most recent); fourth straight Cannon
boys-basketball winner.
(cid:127) Isaiah Henry — CISAA All-Conference selection.
(cid:127) (The three earlier consecutive CISAA POY winners are referenced by the program but were not individually
named in this pass.)
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 1
CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
Golf Honors
(cid:127) A member of the 2014 girls' state-championship golf team was a four-time NCISAA All-State golfer, an
individual State Medalist, and a Charlotte Observer Player of the Year.
(cid:127) A member of the 2015 boys' state-championship golf team was a three-time NCISAA All-State athlete and
set Cannon's 18-hole and 9-hole scoring records.
(cid:127) (Full surnames not confirmed in this pass — see Notes & Gaps.)
(cid:127) [Source: Cannon Athletics Hall of Fame, 2020 Inductees]
Coaching & Program Honors
(cid:127) Chris Satterfield (Athletic Director) — multiple NCADA (NC Athletic Directors Association) and CMS
Athletic Director Awards across 15+ years of leadership.
(cid:127) Kelvin Drakeford (girls basketball) — led the program to its first-ever state championship and the dynasty
that followed.
(cid:127) [Source: Cannon School Athletics staff pages]
Conference & State All-Star Honors
Cannon places athletes on NCISAA All-State teams and CISAA All-Conference teams across its sports. A
full, named roster of these selections was not consolidated in this pass; HighSchoolOT's NCISAA all-state
announcements and Cannon's own news posts are the best sources. [Source: HighSchoolOT NCISAA
all-state coverage]
Notes & Gaps
(cid:127) Two golf Hall of Fame honorees' full surnames were not confirmed in this pass; the Cannon Athletics Hall
of Fame page displays them via image click, which plain-text search did not capture.
(cid:127) The three CISAA POY winners preceding Austin Swartz are referenced but not individually named here.
(cid:127) Named NCISAA All-State and CISAA All-Conference selections per year are available but were not
compiled in this pass.
Source List
(cid:127) Cannon Men's Basketball (CISAA POY streak; Swartz, Henry) — https://x.com/cannonmbb
(cid:127) NBA.com / Wikipedia — Jaden Bradley (2020 Gatorade POY) — https://www.nba.com/draft/2026/prospects/jaden-bradley
(cid:127) Duke Athletics / espnW — Reigan Richardson — https://goduke.com/sports/womens-basketball/roster/reigan-richardson/19442
(cid:127) Cannon Athletics Hall of Fame, 2020 Inductees — https://alumni.cannonschool.org/page/hall-of-fame-2020-inductees
(cid:127) Cannon School Athletics — staff/AD recognition — https://www.cannonschool.org/athletics
(cid:127) HighSchoolOT — NCISAA all-state team announcements — https://www.highschoolot.com/ncisaa/17383573/
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 2


---

## Championships

*Source file: `Cannon - Sports - Championships.pdf`*

CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
City & State Championships
Research Area — NCISAA state and CISAA conference titles by team
Basketball dynasty (4 girls' titles in 6 years), boys basketball (3 state titles), golf (2014/2015 state titles), and the 2001 cross
country title that started it all.
AT A GLANCE
Girls Basketball Four NCISAA 4A state titles in six years (2021, 2024, 2025, 2026).
Boys Basketball NCISAA state champions 2006, 2020, 2021; CISAA conference champions
2020, 2021, 2023, 2024.
Golf Boys NCISAA state champions 2015; Girls NCISAA state champions 2014.
Cross Country Boys' 2001 title was Cannon's first state championship in any sport.
Flagship Basketball (both programs), with golf and cross country/track as additional
title-winning programs.
Girls Basketball — The Dynasty
Year Result Detail
2021 NCISAA 4A STATE CHAMPION Program's FIRST title; led by senior Reigan Richardson (McDonald's
All-American), 24 pts in the final vs North Raleigh Christian.
2024 NCISAA 4A STATE CHAMPION 23 wins; 8–0 in CISAA conference play.
2025 NCISAA 4A STATE CHAMPION Defeated Wesleyan Christian Academy 71–55 in the final.
2026 NCISAA 4A STATE CHAMPION Fourth title in six years; entered the season ranked No. 1 in the
Charlotte Observer Sweet 16.
[Sources: HighSchoolOT; Charlotte Observer; Duke athletics (Richardson); MaxPreps]
Boys Basketball
(cid:127) NCISAA State Champions: 2006, 2020, and 2021.
(cid:127) CISAA Conference Champions: 2020, 2021, 2023, and 2024.
(cid:127) 2025–26: reached the NCISAA 4A state quarterfinal (lost to Carmel Christian 84–66) after wins over two
CISAA rivals.
(cid:127) [Source: Cannon Men's Basketball official channel; MaxPreps]
Golf — Boys & Girls
(cid:127) Boys: NCISAA Boys' State Golf Championship in 2015.
(cid:127) Girls: NCISAA state championship in 2014, with that team's individual State Medalist also named
Charlotte Observer Player of the Year.
(cid:127) [Source: Cannon Athletics Hall of Fame, 2020 Inductees]
Cross Country & Track & Field
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 1
CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
The boys' cross country team won an NCISAA state title in 2001 — Cannon's first-ever state championship
in any sport, under a coach who also organized the Cannon Cross Country Invitational, running for two
decades. A Cannon distance runner won an individual 800m State Championship in 2016. [Source: Cannon
Athletics Hall of Fame, 2020 Inductees]
Other Sports
A photo-gallery reference indicates a Cannon team reached an NCISAA Division I championship series
against Covenant Day in late May 2026 (a spring sport, not confirmed by name in this pass). A
comprehensive NCISAA/CISAA title history for football, volleyball, soccer, lacrosse, baseball, softball,
swimming, tennis, and wrestling was not assembled in this pass; each team's page on cannonschool.org is
the best source for its own championship history. [Source: MaxPreps Cannon Cougars galleries]
Notes & Gaps
(cid:127) Basketball, golf, and the 2001 cross country title are well-documented; full championship histories for the
remaining sports were not consolidated in this pass.
(cid:127) The exact sport and outcome of the May 2026 NCISAA D1 championship series vs. Covenant Day should
be confirmed before stating on-air.
Source List
(cid:127) HighSchoolOT — Cannon girls basketball titles — https://www.highschoolot.com/ncisaa/17383573/
(cid:127) Cannon Athletics Hall of Fame, 2020 Inductees — https://alumni.cannonschool.org/page/hall-of-fame-2020-inductees
(cid:127) Cannon Men's Basketball — https://x.com/cannonmbb
(cid:127) MaxPreps — Cannon Cougars — https://www.maxpreps.com/nc/concord/cannon-cougars/
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 2


---

## Coaches, Pedigree and Continuity

*Source file: `Cannon - Sports - Coaches, Pedigree and Continuity.pdf`*

CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
Coaches, Pedigree & Continuity
Research Area — Leadership, coaching backgrounds, and program stability
Long-tenured AD (Satterfield) and S&C; director (Powell); alumnus-led girls dynasty (Drakeford); a newly hired
Division-I-parent volleyball coach (Rosser).
AT A GLANCE
Athletic Director Chris Satterfield — 15+ years' leadership; multiple NCADA & CMS Athletic
Director Awards.
Girls Basketball Kelvin Drakeford — Cannon alum (played at Catawba College); 11th
season at Cannon, led the dynasty.
Sports Performance Shawn Powell — Director of Sports Performance / Head S&C; since 2014;
grade-by-grade development philosophy.
New hire Volleyball's Geoff Rosser — a Division I parent (daughter played at
Georgia Southern), hired to build a championship culture.
Continuity signal Long-tenured AD and S&C; director; an alumnus leading the flagship girls
program.
Athletic Department Leadership
Name Role & Background
Chris Satterfield Director of Athletics — 15+ yrs; multiple NCADA & CMS AD Awards.
Kevin Steuer Associate AD (joined 2022) — previously AD at The Williams School (CT), Asst AD at
Thayer Academy, SID at Buckingham, Browne & Nichols.
Holly Pente Assistant AD (since 2024) — Cannon's Head Athletic Trainer 2013–2024; ECU
athletic-training degree; previously with Novant Health.
Craig Reynolds Athletics media/communications (longtime Cannon parent & volunteer).
[Source: Cannon School Athletics staff pages]
Girls Basketball — Kelvin Drakeford (continuity anchor)
Drakeford embodies Cannon's continuity story. A Cannon School alumnus who competed for the Cougars
and went on to play at Catawba College, he is in his 11th season at the school and 6th as Program Director,
having previously spent five seasons as the boys' JV head coach and varsity assistant. He led the girls
program to its first-ever state championship and the dynasty that followed, describing that first title as his
favorite Cannon memory. His stated coaching values: “giving players confidence, leading with love, teaching
with purpose, expecting greatness, and turning failure into growth.” The culture he built helped attract elite
talent — future McDonald's All-American Reigan Richardson transferred in from public Hickory Ridge and
led the 2021 title run, and Drakeford has continued to draw high-major recruits such as Jakaila Gaskin.
[Sources: Cannon School girls basketball team page; Charlotte Observer]
Strength & Conditioning — Shawn Powell
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 1
CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
Shawn Powell has been Cannon's Head Strength & Conditioning Coach / Director of Sports Performance
since May 2014 (after five years as a head S&C; coach elsewhere), giving the performance program a
decade of continuity. His philosophy opens with 7th graders by asking “What's your purpose for being here?”
and runs a vertically aligned, grade-by-grade “block” system (detailed in the Sports Medicine & Performance
document). He is supported by S&C; coach Duncan Hundley (Liberty University, bachelor's in physical
education; Clemson, master's in athletic leadership). [Sources: Cannon Athletics “Fit for Life”; staff pages]
Other Coaches
(cid:127) Volleyball — Geoff Rosser (newly hired): previously on staff at Cox Mill HS (two state championship finals)
and led Mountain Island Charter to a conference title; a Division I parent (daughter Robin played at
Georgia Southern), bringing a recruiting-process perspective. Cannon AD Chris Satterfield called him
“uniquely qualified to lead our program.”
(cid:127) Boys Basketball — a CISAA-contending program (state titles 2006/2020/2021; four straight CISAA
Players of the Year); the current head coach's name was not confirmed in this pass.
(cid:127) [Sources: Cannon School News; Cannon Men's Basketball]
Continuity & Stability — Summary
(cid:127) A long-tenured athletic director (Satterfield, 15+ years) and S&C; director (Powell, since 2014) provide
departmental stability.
(cid:127) An alumnus (Drakeford) leads the flagship girls basketball dynasty — a strong homegrown-continuity story.
(cid:127) An integrated model: athletic training (Novant partnership) and strength & conditioning explicitly “operate
as one team,” per Powell.
(cid:127) Targeted external hiring for program upgrades (e.g., Rosser in volleyball) paired with internal promotion
(Pente from Head AT to Assistant AD).
Notes & Gaps
(cid:127) Several head-coach names (boys basketball, football, and most non-flagship sports) were not confirmed in
this pass; Cannon's per-team pages are the follow-up.
(cid:127) Exact tenures beyond Satterfield, Powell, and Drakeford are not all published.
Source List
(cid:127) Cannon School Athletics — home/staff (Satterfield, Steuer, Pente, Powell, Hundley) — https://www.cannonschool.org/athletics
(cid:127) Cannon School — Girls Basketball team page (Drakeford) —
https://www.cannonschool.org/athletics/team-pages/team-details/~athletics-team-id/153
(cid:127) Cannon Athletics — “Fit for Life” (Powell philosophy) — https://athletics.cannonschool.org/fit-for-life
(cid:127) Cannon School News (Coach Rosser, volleyball) — https://www.cannonschool.org/cannon-school-news
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 2


---

## College Commitments 2024-2026

*Source file: `Cannon - Sports - College Commitments 2024-2026.md`*

# Cannon School — Sports — College Commitments (2024–2026)

> **Provenance:** First compiled by Claude Code on 2026-07-04 from a regional signing-day
> roundup; **rebuilt 2026-11-08** from a roster cross-reference of six target sports, and
> **extended the same day to every varsity sport** (plan `cannoncommits2`: lacrosse, girls
> basketball 2024, tennis, soccer, cross country, golf, wrestling swept; the HighSchoolOT
> per-sport recruiting trackers and LaxNumbers added as sources) — (every varsity roster on
> the school's own athletics site and on MaxPreps for 2023-24 through 2026-27, each senior
> checked against college rosters, 247Sports/On3, RealGM, SwimSwam, PrepVolleyball,
> Prep Girls Hoops and the NC Football News commitment trackers — method and nulls in
> `Cannon - Sports - Varsity Roster Cross-Reference 2026.md`). This is the designated
> provenance file for the *Power 4 commits* and *Division I commits* Compare rows
> (`src/data/metricValues.ts`) and for the College Pipeline card
> (`src/data/sportsPrograms/cannon.ts`). Level classification is by hand:
> **Power 4 = SEC / Big Ten / ACC / Big 12** only. Counts are distinct athletes; a
> documented minimum. Cannon still publishes **no consolidated signing list**, so the
> 2024–26 window remains a floor.
>
> **Standard applied (same as Davidson Day, plan `ddathletes`):** the card counts documented
> commitments to college athletics at any level. A preferred walk-on counts; a Division III
> or junior-college placement counts. "Scholarship" is never claimed anywhere.
>
> **Graduate test:** an athlete counts for Cannon only if they finished high school at Cannon.
> Two leads failed it and are recorded under *Excluded* below.

## Sources
- Cannon School athletics — varsity team pages (roster, class year), read 2026-11-08:
 https://athletics.cannonschool.org/teams/teams-list
- MaxPreps Cannon rosters 2023-24 → 2026-27 (basketball, football, baseball, soccer,
 volleyball, lacrosse, softball): https://www.maxpreps.com/nc/concord/cannon-cougars/
- Charlotte-area National Signing Day roundup (Class of 2025 cycle; accessed 2026-07-04):
 https://sports.yahoo.com/national-signing-day-where-charlotte-111500448.html
- ESPN recruiting — Austin Swartz (Cannon School, class of 2024, Signed Miami 09/05/2023):
 https://www.espn.com/college-sports/basketball/recruiting/player/_/id/255025/austin-swartz
- HighSchoolOT, 2023-09-06 — "Cannon School guard Austin Swartz commits to Miami":
 https://www.highschoolot.com/story/cannon-school-guard-austin-swartz-commits-to-miami/21035500/
- 247Sports — Austin Swartz (2024 SG; rating 93, Natl 66 · SG 13 · NC 6 as read 2026-11-08):
 https://247sports.com/player/austin-swartz-46133263/
- UNC football — Hayes Galloway roster bio ("early enrollee who joined the program in
 January '24 … five-year veteran as a prepster at The Cannon School"):
 https://goheels.com/sports/football/roster/hayes-galloway/25647
- Clemson football — Hayes Galloway (Cannon School; "member of the North Carolina football
 team in 2024"; joined Clemson as a preferred walk-on):
 https://clemsontigers.com/sports/football/roster/player/hayes-galloway
- 247Sports — Hayes Galloway (IOL, Cannon School; Composite N/A — no rank published):
 https://247sports.com/player/hayes-galloway-46118002/
- Hamilton College men's basketball — Max Murash (Davidson, N.C. / Cannon School; first
 year 2024-25): https://athletics.hamilton.edu/sports/mens-basketball/roster/max-murash/8033
- Denison men's basketball roster — Tyler Martin (Davidson, N.C. / Cannon School):
 https://denisonbigred.com/sports/mens-basketball/roster
- East Carolina men's basketball 2025-26 — Jake Baker (Concord, N.C.; "High School: Cannon";
 6.8 ppg / 8.1 apg as a senior): https://ecupirates.com/sports/mens-basketball/roster/jake-baker/13882
- Western Carolina men's basketball 2026-27 roster — Jake Baker (Concord, N.C. / Cannon HS),
 i.e. transferred after one season: https://catamountsports.com/sports/mens-basketball/roster
- Region 10 (NJCAA) — Evan Ingram, Davidson-Davie CC, 2025-26 (28 GP, 7 GS):
 https://region10sports.com/sports/mbkb/2025-26/players/evaningram9qi6
- RealGM — Cannon School (Concord) players, HS grad year and college column:
 https://basketball.realgm.com/highschool/teams/11518/Cannon-School
- PrepVolleyball — Cannon School commitments (Arianna Lopez, setter, 2025 → Tampa):
 https://prepvolleyball.com/high-school-volleyball-details/women/cannon-school/hsid-14150
- Tampa volleyball 2025 season preview (freshman newcomer "Ari Lopez"):
 https://tampaspartans.com/sports/wvball/2025-26/releases/20250903oc9u83
- Hampden-Sydney football 2026 roster — Michael Trojan (Charlotte, NC / Cannon School):
 https://hscathletics.com/sports/football/roster/2026
- Washington & Lee football 2026 roster — Brady Ravin (Concord, N.C. / Cannon School):
 https://generalssports.com/sports/football/roster/2026
- NC Football News — 2026 NC commitment tracker (Trojan → Hampden-Sydney D3, Ravin →
 Washington & Lee D3; last updated 2026-02-04):
 https://ncfootballnews.com/2026-north-carolina-high-school-football-college-commits/
- NC Football News — 2027 NC commitment tracker (Sales → Ohio 6/7/2026; K. Davis → Furman
 6/17/2026; last updated 2026-11-03):
 https://ncfootballnews.com/2027-north-carolina-high-school-football-college-commits/
- NC Football News — "James Madison, Ohio land commitments from 2027 NC standouts":
 https://ncfootballnews.com/nc-recruiting-buzz-james-madison-ohio-land-commitments-from-2027-north-carolina-standouts/
- 247Sports — Marcus Sales Jr. (2027 ATH, Cannon School; Hard Commit Ohio 6/7/2026;
 247 rating 86 · ATH 99 · NC 45; Composite 0.8600 · Natl 1359 · ATH 101 · NC 44):
 https://247sports.com/player/marcus-sales-jr-46150750/
- Kingston Davis — X profile bio reads "Furman Commit" (DB, Cannon):
 https://x.com/KingstonDavis26 · MaxPreps career page:
 https://www.maxpreps.com/nc/concord/cannon-cannon-concord-academy-cougars/athletes/kingston-davis/?careerid=kfjfkcah7hpue
- SwimSwam — "Junior Nationals Qualifier Tripp Cooler Sends Verbal to Villanova for Fall
 2027": https://swimswam.com/junior-nationals-qualifier-tripp-cooler-sends-verbal-to-villanova-for-fall-2027/
- Swimming World, 2026-03-22 — "Villanova Lands 2027 Verbal Pledge From Breaststroker Tripp
 Cooler": https://www.swimmingworldmagazine.com/news/villanova-lands-2027-verbal-pledge-from-breaststroker-tripp-cooler/
- Charlotte Observer via Yahoo, 2026-11-03 — Charlotte-area swimming preview (Cannon boys:
 Tripp Cooler "verbal commitment to Villanova"):
 https://sports.yahoo.com/articles/best-high-school-swimmers-charlotte-100000360.html
- Charlotte Observer via Yahoo, 2026-11-05 — Charlotte-area girls basketball preview
 (Cabarrus preseason all-county: "Madison Drayton, Cannon School, Sr., G … committed to
 Coastal Carolina"; "Brooke Busby … committed to Princeton"):
 https://sports.yahoo.com/articles/everything-know-charlotte-area-girls-100000255.html
- Prep Girls Hoops — Madison Drayton (Cannon School, 2027; "Coastal Carolina — Committed"):
 https://prepgirlshoops.com/player/madison-drayton/
- Prep Girls Hoops — Brooke Busby: https://prepgirlshoops.com/player/brooke-busby/
- `Cannon - Sports - D1 Matriculation.pdf` and `Cannon - Sports - Power 4 Offers.pdf`
 (research dossiers, gitignored).

- HighSchoolOT recruiting trackers (statewide, reader-submitted, one per sport; hub
 https://www.highschoolot.com/story/recruiting-tracker-see-where-nc-s-high-school-athletes-are-committed-to-play/21296096/ ):
 boys lacrosse https://www.highschoolot.com/story/north-carolina-high-school-boys-lacrosse-recruiting-tracker/21296821/
 (Class of 2024 D1: Falasca – St. John's, Frood – Brown, Maynor – Delaware, W. Swartz – High
 Point, B. Wilson – UNC; 2025 D3: J.T. Murphy – Skidmore) · girls basketball
 https://www.highschoolot.com/story/north-carolina-high-school-girls-basketball-recruiting-tracker/21206037/
 (2024 D1: "Kierra Morow" – Elon; 2025 D1: McCorkle – ETSU) · volleyball
 https://www.highschoolot.com/story/north-carolina-high-school-volleyball-recruiting-tracker/21031942/
 (2025: Nix – Butler D1, Arianna Lopez – Tampa D2, Wittgraefe – William Smith D3) · boys
 tennis https://www.highschoolot.com/story/north-carolina-high-school-boys-tennis-recruiting-tracker/21296816/
 (2024 D1: Szilagyi – College of Charleston, unconfirmed) · girls lacrosse
 https://www.highschoolot.com/story/north-carolina-high-school-girls-lacrosse-recruiting-tracker/21296823/
 (2026 D1: Barnhardt – East Carolina, unconfirmed) · boys basketball
 https://www.highschoolot.com/story/north-carolina-high-school-boys-basketball-recruiting-tracker/21206000/
 (2024 D1: Swartz – Miami). Baseball, softball, soccer (both), swimming (both), girls tennis,
 golf (both) and wrestling trackers: no Cannon entry.
- LaxNumbers — Cannon School boys recruits by season (Cloudflare-blocked to curl; read in
 Chrome): https://www.laxnumbers.com/team_info.php?y=2024&t=12767&s=2 (2024: B. Wilson –
 North Carolina, Frood – Brown, Maynor – Delaware, W. Swartz – High Point, Falasca – St
 Johns (NY), Gibbons – MIT, Cassidy – DePauw; 2025: J.T. Murphy – Skidmore),
 `y=2026` (2026: Quinn Frood – Dartmouth; 2027 verbals: Higbea – Brown, T. Underwood –
 Hampton, Bracksieck – Denison).
- Charlotte Observer via Yahoo, 2024-06-14 — All-Observer lacrosse teams (B. Wilson player of
 the year, "will play next season at North Carolina"; Frood "has committed to Brown";
 Falasca "St. John's-bound"; W. Swartz "High Point commit"):
 https://ca.sports.yahoo.com/news/meet-observer-lacrosse-teams-best-100000191.html
- UNC men's lacrosse — Brevin Wilson (Concord, N.C.; Cannon School; Inside Lacrosse
 four-star, class of 2024): https://goheels.com/sports/mens-lacrosse/roster/brevin-wilson/27452
- Brown men's lacrosse — Cole Frood (Davidson, N.C. / Cannon School; Class of 2028
 announcement 2024-10-31): https://brownbears.com/sports/mens-lacrosse/roster/cole-frood/23961
 · https://brownbears.com/news/2024/10/31/mens-lacrosse-announces-class-of-2028
- Delaware men's lacrosse — Ben Maynor (Cannon School; "started and lettered all four
 years"): https://bluehens.com/sports/mens-lacrosse/roster/ben-maynor/30488 ·
 https://bluehens.com/news/2024/10/30/mens-lacrosse-mens-lacrosse-welcomes-2025-newcomers
- High Point men's lacrosse — Will Swartz (Concord, N.C. / Cannon School):
 https://highpointpanthers.com/sports/mens-lacrosse/roster/will-swartz/11872
- St. John's men's lacrosse — Quinn Falasca (Cornelius, N.C. / Cannon School):
 https://redstormsports.com/sports/mens-lacrosse/roster/quinn-falasca/5856
- MIT men's lacrosse — Liam Gibbons (Concord, N.C. / Cannon School; "three-time state
 champion"): https://mitathletics.com/sports/mens-lacrosse/roster/liam-gibbons/14277
- DePauw men's lacrosse — Carter Cassidy (Davidson, N.C. / Cannon School; "two-time State
 Champion (2023, 2024)"): https://depauwtigers.com/sports/mens-lacrosse/roster
- Skidmore men's lacrosse — JT Murphy (Concord, NC / Cannon):
 https://skidmoreathletics.com/sports/mens-lacrosse/roster
- Elon women's basketball 2026-27 — Kierra Morrow (Jr., F, 6'3", Johnson City, TN; Cannon
 School; bio: 2024 state champion at Cannon, 2023-24 McDonald's All-American nominee):
 https://www.elonphoenix.com/sports/womens-basketball/roster
- William Smith volleyball 2025 and 2026 rosters — Lily Wittgraefe (OH, Mooresville, N.C.;
 Cannon School): https://hwsathletics.com/sports/womens-volleyball/roster/2025 ·
 https://hwsathletics.com/sports/womens-volleyball/roster
- Dartmouth men's lacrosse 2027 roster — Quinn Frood (FO, Fy., Greenwich, Conn.; **Last
 School: Greenwich Country Day School**): https://dartmouthsports.com/sports/mens-lacrosse/roster
- East Carolina lacrosse 2027 roster — no Barnhardt, no North Carolina high school:
 https://ecupirates.com/sports/womens-lacrosse/roster/2027
- College of Charleston men's tennis 2025-26 and current rosters — no Szilagyi:
 https://cofcsports.com/sports/mens-tennis/roster/2025-26

## Class of 2024 (12) — Division I 8, of which Power 4 3
| Athlete | Sport | College | Conf. | Level | Confirmed by |
|---|---|---|---|---|---|
| Austin Swartz | Boys Basketball | Miami | ACC | **P4** | ESPN (Signed Miami 09/05/2023); HighSchoolOT; 247Sports; MaxPreps 2023-24 roster (Sr.). Transferred to Creighton, April 2025 |
| Hayes Galloway | Football | North Carolina | ACC | **P4** | UNC roster bio (early enrollee Jan. 2024; five years at Cannon); Clemson bio. Moved to Clemson as a preferred walk-on for 2025 |
| **Brevin Wilson** | Boys Lacrosse | North Carolina | ACC | **P4** | UNC 2026 roster (Concord, N.C.; Cannon School); Observer 2024-06-14 player of the year; LaxNumbers (spelled "Brevan"); HighSchoolOT; MaxPreps 2023-24 (Sr.). **New 2026-11-08 (pass 2)** |
| **Cole Frood** | Boys Lacrosse | Brown | Ivy | D1 | Brown roster + Class of 2028 release (Cannon School); Observer 2024-06-14; LaxNumbers; HSOT; MaxPreps 2023-24 (Sr.). **New (pass 2)** |
| **Ben Maynor** | Boys Lacrosse | Delaware | CAA | D1 | Delaware roster + 2024-10-30 newcomers release (four-year letterman at Cannon); LaxNumbers; HSOT; MaxPreps 2023-24 (Sr.). **New (pass 2)** |
| **Will Swartz** | Boys Lacrosse | High Point | Big South | D1 | High Point roster (Concord, N.C. / Cannon School); Observer 2024-06-14; LaxNumbers ("William"); HSOT; MaxPreps 2023-24 (Sr.). **New (pass 2)** |
| **Quinn Falasca** | Boys Lacrosse | St. John's | Big East | D1 | St. John's roster (Cornelius, N.C. / Cannon School); Observer 2024-06-14 ("Cannon School, senior … St. John's-bound"); LaxNumbers; HSOT. Not on the MaxPreps roster. **New (pass 2)** |
| **Kierra Morrow** | Girls Basketball | Elon | CAA | D1 | Elon 2026-27 roster (Jr.; Cannon School; 2024 state champion at Cannon); HSOT girls tracker (as "Morow", Class of 2024). Not on the MaxPreps rosters pulled. **New (pass 2)** |
| Max Murash | Boys Basketball | Hamilton | NESCAC | D3 | Hamilton roster (Cannon School; first year 2024-25); MaxPreps 2023-24 (Sr.) |
| Tyler Martin | Boys Basketball | Denison | NCAC | D3 | Denison roster (Davidson, N.C. / Cannon School); MaxPreps 2023-24 (Sr.) |
| **Liam Gibbons** | Boys Lacrosse | MIT | NEWMAC | D3 | MIT roster (Concord, N.C. / Cannon School; three-time state champion → 2022–24 → class of 2024); LaxNumbers. Not on the MaxPreps roster. **New (pass 2)** |
| **Carter Cassidy** | Boys Lacrosse | DePauw | NCAC | D3 | DePauw roster (Davidson, N.C. / Cannon School; state champion 2023, 2024); LaxNumbers; MaxPreps 2023-24 (Sr.). **New (pass 2)** |

Rank data for the card: Swartz `rank247 { national: 66, state: 6 }` (247Sports page, read
2026-11-08 — **re-read the live page before typing; HighSchoolOT quoted No. 44 in Sept. 2023
and the final Composite may differ**). Galloway: 247 shows N/A → no `rank247`.

## Class of 2025 (9) — Division I 4, of which Power 4 1
**Superseded 2026-11-22 (plan `allcommits`):** junior-college rows now carry level `JUCO` on the card, not `D3`.

| Athlete | Sport | College | Conf. | Level | Confirmed by |
|---|---|---|---|---|---|
| John Kroll | Swimming | Notre Dame | ACC | **P4** | signing-day roundup (2026-07-04 pass) |
| Maya McCorkle | Girls Basketball | East Tennessee State | Southern | D1 | signing-day roundup; Observer 2024-25 Cabarrus preview |
| Maria Nix | Volleyball | Butler | Big East | D1 | signing-day roundup |
| **Jake Baker** | Boys Basketball | East Carolina | American | D1 | ECU 2025-26 roster (HS: Cannon); MaxPreps 2024-25 roster (Sr., PG). **New 2026-11-08.** Transferred to Western Carolina for 2026-27 |
| Khloe Thompson | Girls Basketball | Winston-Salem State | CIAA | D2 | signing-day roundup |
| Ari Lopez | **Volleyball** | Tampa | SSC | D2 | PrepVolleyball (Arianna Lopez, setter, 2025 → Tampa); Tampa 2025 preview names freshman Ari Lopez. **Sport filled 2026-11-08** (was "Not published") |
| Lily Wittgraefe | **Volleyball** | Hobart & William Smith | Liberty | D3 | signing-day roundup; HSOT volleyball tracker (D3, "William Smith"); William Smith volleyball 2025 roster (FY, OH, Mooresville, N.C.; Cannon School) and 2026 roster (SO). **Sport filled 2026-11-08 (pass 2)** (was "Not published") |
| **Evan Ingram** | Boys Basketball | Davidson-Davie CC | NJCAA | D3 tier | Region 10 2025-26 stats page (28 GP); RealGM; MaxPreps 2024-25 (Sr.). **New 2026-11-08.** Listed at the D3 tier for want of an NJCAA level (Covenant Day precedent, `covenant-day.ts` rosterNote) |
| **JT Murphy** | Boys Lacrosse | Skidmore | Liberty | D3 | Skidmore roster (Concord, NC / Cannon); HSOT boys lacrosse tracker (Class of 2025, D3); LaxNumbers; SportsRecruits (committed 6/28/2024); MaxPreps 2023-24 as "Joseph (JT) Murphy, Jr." **New (pass 2)** |

## Class of 2026 (2) — Division I 0
| Athlete | Sport | College | Conf. | Level | Confirmed by |
|---|---|---|---|---|---|
| **Michael Trojan** | Football | Hampden-Sydney | ODAC | D3 | Hampden-Sydney 2026 roster (Cannon School); NC Football News 2026 tracker; MaxPreps 2025-26 (Sr., FS/QB; also baseball) |
| **Brady Ravin** | Football | Washington & Lee | ODAC | D3 | Washington & Lee 2026 roster (Concord, N.C. / Cannon School); NC Football News 2026 tracker; MaxPreps 2025-26 (Sr.) |

London Barnhardt (girls lacrosse, Sr. on the 2025-26 roster) is listed as an East Carolina
commit on HSOT's girls tracker and on her SportsRecruits profile (10/8/2024), but she is **not on
ECU's 2027 lacrosse roster** and no ECU release names her — kept as an unverified lead, not a
row (see *Excluded*). Pass 2 also searched the 2026 seniors in boys lacrosse (5), girls lacrosse
(9), girls soccer (7), tennis (4 boys, 7 girls) and cross country (3): **none**.

Every other Class of 2026 senior in the six target sports (football 22 others, boys
basketball 3 — Brezeault, Sheir, Steinour — plus Dixon and King per RealGM, girls basketball
1, baseball 5, boys soccer 11, volleyball 4) was searched by name with "commit" / "roster"
and against RealGM's college column: **no college commitment found**. The 2025-26 girls
soccer and girls lacrosse rosters could not be retrieved (MaxPreps 404; the school's spring
page is cleared; no Wayback snapshot) — an *unchecked* gap, not a null.

## Totals for the 2024–26 window → App metric values
**Committed (all levels) = 23 · Division I = 12 · Power 4 = 4**
(first pass 14 / 6 / 3; before that 6 / 3 / 1). D1 roll-up: ’24 A. Swartz, Galloway, B. Wilson,
Frood, Maynor, W. Swartz, Falasca, Morrow · ’25 Kroll, McCorkle, Nix, Baker. P4: A. Swartz
(Miami), Galloway (North Carolina), B. Wilson (North Carolina), Kroll (Notre Dame).

By sport (2024–26): Boys Lacrosse 8 (1 P4) · Boys Basketball 5 (1 P4) · Girls Basketball 3 ·
Football 3 (1 P4) · Volleyball 3 · Swimming 1 (1 P4). No row is "Not published" any more.

## Class of 2027 — public verbal commitments (NOT counted; appendix)
**Superseded 2027-01-02.** The current record is `Cannon - Sports - College Commitments Class of 2027.md`
(14 commitments; Kingston Davis is now Georgetown, not Furman). The table below is the November 2026
state, kept for history. Current seniors now stay out of the counts until the class graduates, signed or not.

Listed on the card because they are already announced (the Brooke Busby precedent), never
in the funnel, the sport bars or Compare until signed. The early signing period for these
athletes opens 2026-11-11 (football: December 2026).

| Athlete | Sport | College | Conf. | Level | Source |
|---|---|---|---|---|---|
| Brooke Busby | Girls Basketball | Princeton | Ivy | D1 | Prep Girls Hoops; Observer 2026-11-05 (already on the card) |
| Madison Drayton | Girls Basketball | Coastal Carolina | Sun Belt | D1 | Observer 2026-11-05 ("committed to Coastal Carolina"); Prep Girls Hoops profile ("Committed") |
| Marcus Sales | Football | Ohio | MAC | D1 | 247Sports Hard Commit 6/7/2026; NC Football News tracker. School roster prints "Marcus Sales"; 247 prints "Marcus Sales Jr." — card uses the school's spelling. `rank247 { national: 1359, state: 44 }` from the Composite |
| Kingston Davis | Football | Furman | Southern | D1 | NC Football News 2027 tracker (verbal 6/17/2026); his own X bio "Furman Commit". No 247 Composite rank found → no `rank247` |
| Tripp Cooler | Swimming | Villanova | Big East | D1 | SwimSwam; Swimming World 2026-03-22; Observer 2026-11-03. School roster prints the legal name "Gary Cooler" (2027); every published source and the school's own preview say Tripp — card uses Tripp |

## Excluded (checked and ruled out, 2026-11-08)
- **Isaiah Henry** → Queens University (ASUN, D1), 2025: spent three years at Cannon but his
 senior year at PHHoenix Prep / Overtime Elite (Queens signing release, 2025-06-19). Not a
 Cannon graduate.
- **Jaylen Claggett** → Lander (Peach Belt, D2) per Phenom Hoop Report; RealGM shows Cloud
 County CC. On Cannon's 2023-24 roster as a junior, absent from the 2024-25 roster. Not a
 Cannon graduate.
- **Hudson Greer** → Creighton: an On3 commits page mislabels his high school; he went Lake
 Travis (TX) → Montverde Academy. Never at Cannon.
- **Hina Nakamura** ('27, girls basketball): an *offer* from Lees-McRae, not a commitment.
- **Carsyn Cavitt** ('28, girls soccer GK): TopDrawerSoccer's team page shows "Houston" in the
 commitment column but her own TDS/SoccerWire profiles show none — unverified; also a
 sophomore. Re-check in a later pass.
- **Sean Nix** ('27): transferred to Gillion Academy (VA) for 2026-27 (Prep Hoops). No longer
 a Cannon athlete; the prior note that he "is Class of 2027" is superseded.
- Caden Elnaggar, Stephen Equan ('24), Danny Saltzman ('25): no college on RealGM or elsewhere.
- **Quinn Frood** ('26) → Dartmouth (Ivy, D1): LaxNumbers, Team 91 and SportsRecruits all file him
 under Cannon School, and he is on Cannon's 2023-24 lacrosse and 2025-26 football rosters —
 but Dartmouth's 2027 roster lists his **last school as Greenwich Country Day School
 (Greenwich, Conn.)**, and he is absent from Cannon's spring 2026 lacrosse roster. Fails the
 graduate test. Recorded, not counted (pass 2).
- **London Barnhardt** ('26, girls lacrosse) → East Carolina: two reader-submitted sources, no
 college confirmation; absent from ECU's 2027 roster. Unverified lead (pass 2).
- **Isaac Szilagyi** ('24, boys tennis) → College of Charleston: HSOT boys tennis tracker
 (Class of 2024, D1) and MaxPreps 2023-24 Cannon No. 1 singles (Sr., 18-1), but not on the
 College of Charleston 2025-26 or 2026-27 roster; TennisRecruiting shows "interest" only.
 Unverified lead (pass 2).
- **Hudson Higbea, Thomas (Tommy) Underwood, Kircher Bracksieck** ('27, boys lacrosse) →
 Brown, Hampton, Denison per LaxNumbers only (all three are juniors on the 2025-26 roster).
 No second source → leads for a later pass, not verbal rows (pass 2).
- Mary Catherine Farley (Wofford) and Elle Collier (Rollins) in the 2024 All-Observer lacrosse
 article are Charlotte Catholic and Charlotte Latin players, not Cannon's; Addison Maynor
 ('27) appears there as a freshman with no commitment.


---

## College Commitments Class of 2027

*Source file: `Cannon - Sports - College Commitments Class of 2027.md`*

# Cannon School — Sports — College Commitments, Class of 2027 (current seniors)

> **Provenance:** Written by Claude Code on 2026-11-08 while planning `seniorsrow`, from the
> Class of 2027 appendix of `Cannon - Sports - College Commitments 2024-2026.md` (the two
> roster passes of the same day). This is the **per-class retention file** the
> `/athlete-commits` skill keeps for the current senior class: every public commitment,
> verbal or signed, any level, with sources. It is the value of the `seniors-committed`
> Compare row and the data promoted into the window file when the window rolls after
> graduation (from 1 June 2027). **Never delete it.** The appendix in the window file stays
> as a pointer to this file.
>
> **Status (2027-01-02): 14 confirmed, 10 of them signed, 3 leads.** Re-run after the February
> and late April signing waves.
>
> Verbal commitments are listed, never counted in `p4-commits-2426` / `d1-commits-2426`.

## Confirmed — 14 public commitments (10 signed, 4 verbal)
| Athlete | Sport | College | Conf. | Level | Status | Confirmed by |
|---|---|---|---|---|---|---|
| Brooke Busby | Girls Basketball | Princeton | Ivy | D1 | Verbal | Prep Girls Hoops; Charlotte Observer 2026-11-05 ("committed to Princeton"). The Ivy League has no signing, so the school's signing post does not name Busby |
| Madison Drayton | Girls Basketball | Coastal Carolina | Sun Belt | D1 | Signed 2026-11-11 | School post [1]; school Instagram [2] |
| Marcus Sales | Football | Ohio | MAC | D1 | Signed 2026-12 | School post [1] (Dec. 4 ceremony); NC Football News tracker [3] ("Signed 12/2/2026") |
| Kingston Davis | Football | Georgetown | Patriot | D1 | Signed 2026-12 | School post [1]; Georgetown signing release 2026-12-14 [4]; NC Football News tracker [3] |
| Tripp Cooler | Swimming | Villanova | Big East | D1 | Signed 2026-11-11 | School post [1]; SwimSwam; Swimming World 2026-03-22 |
| Hudson Higbea | Boys Lacrosse | Brown | Ivy | D1 | Verbal | LaxNumbers 2027 page [5]; Team 91 Charlotte 2026-01-14, 2026-04-22 and 2026-07-21 [6] |
| Linden Sonnefeld | Girls Tennis | Fairfield | MAAC | D1 | Signed 2026-11-11 | School post [1]; school Instagram [2] |
| Addison Maynor | Girls Lacrosse | George Washington | Atlantic 10 | D1 | Signed 2026-11-11 | School post [1]; school Instagram [2] |
| Victoria Marion | Track & Field | Appalachian State | Sun Belt | D1 | Signed 2026-11-11 | School post [1]; track account 2026-09-20 and 2026-11-17 [7] |
| Layla Wagner | Softball | Florida Atlantic | American | D1 | Signed | Cannon School Varsity Softball (official account) 2026-12-07 [8]: "already signed, sealed and delivered to play D1 softball at Florida Atlantic University". Senior on the MaxPreps 2026-27 softball roster. The school's November and December lists do not name her |
| Sebastian Dally | Boys Soccer | Mars Hill | SAC | D2 | Signed 2026-11-11 | School post [1]; Charlotte Soccer Academy Class of 2027 list [9] |
| Kircher Bracksieck | Boys Lacrosse | Denison | NCAC | D3 | Verbal | LaxNumbers 2027 page [5]; Team 91 Charlotte "Our Guys" 2026-07-21 [6] (the club) |
| Kate Martin | Girls Lacrosse | Washington & Lee | ODAC | D3 | Verbal | LaxNumbers, women, 2027 (names Cannon School) [10]; Charlotte Style, the club [11]. Senior on the 2026-27 tennis roster |
| Bella Chiemprabha | Cross Country and Track & Field | Oberlin | NCAC | D3 | Signed 2026-11-11 | School post [1]; track account 2026-11-17 [7] |

**Changed since 2026-11-08.** Kingston Davis was a verbal to Furman (NC Football News tracker, dated
6/17/2026; the athlete's X bio). The Georgetown announcement came on 2026-12-02, then the signing.

### Sources for the table
1. Cannon School, "Cannon Seniors Celebrate Signing Days" (Nov. 11 and Dec. 4, 2026 ceremonies):
 https://www.cannonschool.org/news-and-stories/in-the-news-details/~board/cannon-news-cougar-news-internal-sources/post/seven-cannon-seniors-celebrate-fall-signing-day
2. Cannon School Athletics, Instagram, 2026-11-11: https://www.instagram.com/p/DfnECwXqw3c/ ; football
 ceremony notice, 2026-12-02: https://www.instagram.com/p/DgdXSUDETmP/
3. NC Football News, 2027 tracker: https://ncfootballnews.com/2027-north-carolina-high-school-football-college-commits/
4. Georgetown, signing release: https://guhoyas.com/news/2026/12/14/georgetown-football-signs-22-national-letters-of-intent.aspx
5. LaxNumbers, Cannon boys, 2027: https://www.laxnumbers.com/team_info.php?y=2027&t=12767&s=2
6. Team 91 Charlotte: https://team91charlotte.substack.com/p/the-scoop-the-commitments ,
 https://team91charlotte.substack.com/p/team-91-lacrosse-player-spotlight-9bb ,
 https://team91charlotte.substack.com/p/the-scoop-our-guys
7. Cannon Track & Field, Instagram: https://www.instagram.com/p/Ddhwz1vo3tJ/ ,
 https://www.instagram.com/p/Df3Bd6jm91w/
8. Cannon softball, Instagram: https://www.instagram.com/p/Dgpzj3Zxs8F/
9. Charlotte Soccer Academy, Class of 2027: https://charlottesocceracademy.com/commitments-and-alumni/
10. LaxNumbers, all women's recruits, 2027: https://www.laxnumbers.com/recruits.php
11. Charlotte Style, Class of 2027: https://www.stylelacrosse.com/commitments

Other source URLs: see the Sources list of `Cannon - Sports - College Commitments 2024-2026.md`.

## Leads — one source only, not rows
| Athlete | Sport | College | Source |
|---|---|---|---|
| Thomas (Tommy) Underwood | Boys Lacrosse | Hampton | LaxNumbers (re-read 2027-01-01) and a self-made SportsRecruits profile. Not on Team 91's commitments page, the club's own. Hampton's August 2026 class release does not name him |
| Thomas Smith | Baseball | Emory (D3) | Perfect Game's 2027 North Carolina list only (https://www.perfectgame.org/College/CollegeCommitments.aspx, read 2027-01-02). Prep Baseball Report still says uncommitted |
| Isaiah Townsend | Football | St. John Fisher (D3) | The athlete's own post only, seen through search results (2027-01-02) |

An offer reported in November for one girls basketball senior is not a commitment, and none has been
published since.

## Sweep record (2027-01-01, `/athlete-commits --all`)
Read: the school's news page; its team pages (rosters with class years for girls golf, girls tennis, cross
country, wrestling, swimming, volleyball, football, soccer and both basketball teams; the spring rosters
are not posted); MaxPreps 2026-27 rosters (46 seniors across ten sports); and Cannon's official
Instagram accounts back to 2026-08-01 (main account, girls basketball, cheer, cross country, lacrosse,
boys soccer, softball, swimming, tennis, track, volleyball; baseball has no post since then). Statewide lists: HighSchoolOT's trackers (no Class of 2027 entry), NC Football News, 247Sports
football and basketball, LaxNumbers, Team 91 Charlotte, Prep Baseball Report, PrepVolleyball,
TopDrawerSoccer, Charlotte Soccer Academy, TennisRecruiting, Junior Golf Scoreboard and MileSplit.
Also read in full on 2027-01-02: the Observer's football signing list (2026-12-02, https://sports.yahoo.com/college-football/articles/where-charlotte-area-football-players-100000248.html), Perfect Game's North Carolina commitments for 2027 (https://www.perfectgame.org/College/CollegeCommitments.aspx), LaxNumbers' whole 2027 lists, men and women (https://www.laxnumbers.com/recruits.php), Charlotte Style's commitments page and the Track & XC Portal commitment list (https://trackxcportal.com/commitments). MileSplit's team roster (https://nc.milesplit.com/teams/7291/roster) gives the class year for track and cross country (33 in the Class of 2027). 70 roster names without a known commitment were then searched one at a time, because a search for several names at once misses real commitments. A search that finds nothing is not proof that there is none. **None found:** wrestling, cheer, boys golf, girls golf, boys tennis, girls soccer, baseball (beyond the lead), boys
basketball. The Charlotte Observer's signing list of 2026-11-11 names eight of
the signees, Layla Wagner among them (https://sports.yahoo.com/articles/where-charlotte-area-high-school-103000087.html). The Observer's eight All-Observer fall teams (December 2026) were read on 2027-01-02.
**Unchecked:** the spring 2027 rosters, which are not up yet.

## Totals for the `seniors-committed` row (as of 2027-01-02)
**14**: 10 Division I (none Power 4), 1 Division II, 3 Division III. Signed: 10. It was 6 on 2026-11-08.


---

## D1 Matriculation

*Source file: `Cannon - Sports - D1 Matriculation.pdf`*

CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
Matriculation to NCAA Division I Athletics
Research Area — D1 commitments across all sports (no consolidated school list
exists)
Cannon does not publish a single alumni-in-college list; this is assembled from recruiting media, the Athletics Hall of Fame,
and local news, organized by class where known.
AT A GLANCE
Honest scope note Unlike some peer schools, Cannon does NOT publish a single
consolidated “alumni in college” list — this document is assembled from
recruiting databases, the Athletics Hall of Fame, and local reporting,
organized by class year where known.
Headline names Jaden Bradley (Alabama\u2192Arizona, basketball); Reigan Richardson
(Duke, basketball); D.J. Nix (Cornell, basketball).
Multi-sport D1 commits span basketball, football (kicker), golf, and track & field.
Mid-major presence Krista Gross (UNC) and several Sun Belt/Southern/Big South-level
programs appear alongside the marquee names.
Overview
Cannon School sends athletes to NCAA Division I programs primarily through its basketball pipeline (both
boys' and girls'), with additional D1 placements in football, golf, and track & field. Cannon does not publish a
comprehensive, school-wide “Alumni at the Next Level” roster the way some peer independent schools do,
so the list below is assembled from 247Sports/Rivals/On3, the Cannon Athletics Hall of Fame, and
Charlotte-area news coverage rather than one consolidated school source. It is organized by class year
where the year is known. [Sources: as cited per entry below]
By Class Year (Confirmed)
Name Class Sport College Conference
Jaden Bradley 2022* Basketball Alabama fi Arizona SEC fi Big 12
D.J. Nix 2022 Basketball Cornell University Ivy
Reigan Richardson 2021 Basketball Duke University ACC
Austin Swartz 2024 Basketball College (CISAA POY) D1-watch, not
confirmed
Maya McCorkle 2025 Basketball East Tennessee State Southern
Khloe Thompson 2025 Basketball Winston-Salem State D2 (not D1)
*Bradley's official high-school class was 2022 (he attended Cannon for grades 9–10 before transferring to IMG Academy for his final
two years). [Sources: 247Sports; Wikipedia — Jaden Bradley; Wikipedia — Reigan Richardson / Duke Athletics; 247Sports —
Cornell all-time recruits; Independent Tribune]
Class Year Not Confirmed (Basketball)
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 1
CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
(cid:127) Krista Gross — University of North Carolina (ACC). A Cannon all-state guard (2005–2009) who scored
over 4,000 career points before playing at UNC and then professionally in Italy, Finland, and Sweden (see
Professional Athletes document).
(cid:127) [Source: Cannon Athletics Hall of Fame, 2020 Inductees]
Football
(cid:127) Mitch Jeter (Class of 2020) — kicker; signed with the University of South Carolina (SEC) over East
Carolina, Memphis, and Virginia Tech; later transferred to Notre Dame (FBS Independent).
(cid:127) [Sources: South Carolina athletics; 247Sports]
Golf
(cid:127) 2015 boys' state-title team member (full surname not confirmed) — signed with Vanderbilt University
(SEC); selected for the USA Arnold Palmer Cup team; All-SEC and All-American honors.
(cid:127) 2014 girls' state-title team member (full surname not confirmed) — signed with the University of Virginia
(ACC); All-ACC as a junior; competed in the inaugural Augusta National Women's Amateur as a senior.
(cid:127) [Source: Cannon Athletics Hall of Fame, 2020 Inductees]
Track & Field
(cid:127) 2016 800m State Champion (full surname not confirmed) — ran track and cross country at the University
of Michigan (Big Ten) for five years, competing at the 2020 NCAA Division I Cross Country
Championships.
(cid:127) [Source: Cannon Athletics Hall of Fame]
Other D1 Markers (Current/Recruiting)
(cid:127) Several current underclassmen hold D1 offers but had not committed at the time of this research, including
Jakaila Gaskin, Madison Drayton, and Brooke Busby (girls basketball) — see the Top 100 Recruiting and
Power 4 documents for their offer lists.
(cid:127) Sean Nix Jr. (boys basketball, 27.4 ppg in 2025–26) is a current D1 prospect without a confirmed
commitment.
Notes & Gaps
(cid:127) This is the honest limit of Cannon's D1 matriculation picture from public sources: no consolidated school
list exists, two Hall of Fame honorees' full surnames could not be confirmed in this pass, and class years
for a few names (Krista Gross; both golf alumni; the track alumna) were not stated by the source. This
document should be treated as a strong partial picture, not an exhaustive census the way a
school-published list would provide.
(cid:127) Recommended follow-up: contact Cannon Athletics directly, or review the Athletics Hall of Fame page
image captions (full names render via image click, not plain text) for the two unconfirmed golf surnames.
Source List
(cid:127) 247Sports — Cannon School institution page —
https://247sports.com/college/cincinnati/Institution/Cannon-School-Concord-NC-3910/
(cid:127) Wikipedia — Jaden Bradley — https://en.wikipedia.org/wiki/Jaden_Bradley
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 2
CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
(cid:127) Duke Athletics / espnW — Reigan Richardson — https://goduke.com/sports/womens-basketball/roster/reigan-richardson/19442
(cid:127) 247Sports — Cornell all-time recruits (D.J. Nix) — https://247sports.com/college/cornell/Sport/Basketball/AllTimeRecruits/
(cid:127) South Carolina Athletics — Mitch Jeter — https://gamecocksonline.com/sports/football/roster/player/mitch-jeter/
(cid:127) Cannon Athletics Hall of Fame, 2020 Inductees — https://alumni.cannonschool.org/page/hall-of-fame-2020-inductees
(cid:127) Independent Tribune — Cannon girls basketball recruiting — https://independenttribune.com/sports/
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 3


---

## Facilities and Infrastructure

*Source file: `Cannon - Sports - Facilities and Infrastructure.pdf`*

CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
Athletic Facilities & Infrastructure
Research Area — Grounds by sport, buildings, and the Campus Master Plan
Sourced from Cannon's Campus History and current capital campaign (explicitly tied to the Campus Master Plan): grounds
by sport, the Randy Marion Field House, Andrews Strength Center, and Hill Grimmett Center.
AT A GLANCE
Campus 65-acre campus at 5801 Poplar Tent Road, Concord, NC.
Capital history The “Building Bright Futures” campaign built the Andrews Strength &
Conditioning Center, Randy Marion Family Field House, and an expanded
Middle School.
Track/field/turf Cannon “modernized” its track and field in a major Upper School
expansion; the Randy Marion Field added an all-weather turf surface.
Current campaign “A Flourishing Future” — a capital campaign explicitly tied to Cannon's
Campus Master Plan, currently funding an Upper School expansion
(groundbreaking 2026).
Strength center Andrews Strength & Conditioning Center — two floors, equipment itemized
below; open to all students.
Campus & Capital History
Cannon School sits on a 65-acre campus at 5801 Poplar Tent Road in Concord, NC, one mile east of I-85.
The school's published “Our Campus & History” timeline functions as a master-plan record, and a current
capital campaign (“A Flourishing Future”) explicitly describes its Upper School project as “a key initiative
within our Campus Master Plan.” [Sources: Cannon School — Our Campus & History; A Flourishing Future
capital campaign]
Outdoor Grounds by Sport
Sport Grounds / Venue
Football / Soccer / The newly configured track and field, modernized as part of a major Upper School
Lacrosse / Track expansion; accommodates track & field, soccer, lacrosse, and football. The Randy Marion
Field added an all-weather artificial-turf surface for play in any conditions.
Baseball On-campus baseball field with a batting facility (specific name not confirmed in this pass).
Softball A dedicated on-campus softball field.
Tennis On-campus tennis courts (count not confirmed in this pass).
Golf No dedicated on-campus course; the program practices/competes at an outside club (not
confirmed by name).
Swimming No on-campus pool/natatorium was identified in this research pass; the team's home training
and meet venue was not confirmed — see Notes & Gaps.
Wrestling Practices in a dedicated wrestling room within the Hill Grimmett Multipurpose Athletic
Center.
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 1
CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
Sport Grounds / Venue
Cross Country Uses the on-campus grounds; course specifics were not published.
[Sources: Cannon School — Our Campus & History; Cannon Athletics Facilities page]
Indoor & Support Buildings
(cid:127) Randy Marion Family Field House — built as part of the “Building Bright Futures” campaign; includes a
press box with three booths (calling, video, scoring) and was a leadership gift from Betty & Randy Marion
Sr. in honor of their grandchildren.
(cid:127) Andrews Strength & Conditioning Center — two floors; built in the same capital campaign; described as
rivaling any college facility (full equipment detail below).
(cid:127) Hill Grimmett Multipurpose Athletic Center — 5,000 sq ft flex space used for wrestling, MS recess,
cheer practice, batting cages and pitching areas, and speed & agility training.
(cid:127) Boswell Gym — the main competition gym for basketball, with its court named (Jan 2019) for longtime
announcers Mike Hoffman and the late John Riley; plus an adjacent Auxiliary Gym.
(cid:127) Enhanced locker spaces and coaches' offices — also delivered as part of the “Building Bright Futures”
campaign.
(cid:127) [Sources: Cannon School — Our Campus & History; Cannon Athletics Facilities page]
Strength & Conditioning — Equipment Detail
(cid:127) First floor (8 fully-equipped strength stations): nine Legend Fitness racks and four Dynamic Fitness &
Strength racks with benches; 90-lb PowerBlock dumbbells; medicine balls and bands; sixteen 45-lb lifting
bars and four 25-lb bars; eight kettlebell handles; plyo boxes; ten Jungle Gym XT suspension trainers.
(cid:127) Second floor: four spin cycles, two treadmills, and two rowing machines for rehabilitation, conditioning,
and low-impact cardio.
(cid:127) Access: open to ALL Cannon students during the school year, plus a free summer training program.
(cid:127) [Source: Cannon Athletics Strength & Conditioning / Facilities pages]
What's Underway: A Flourishing Future
Cannon's current capital campaign, “A Flourishing Future,” is funding a 12,500-sq-ft expansion and
renovation of the Upper School (flexible classrooms, modern science labs, open student spaces) along with
new Academic Resource Centers across divisions. The project's official groundbreaking took place in June;
the school expects renovations to be complete by the start of the 2026–27 school year. While this campaign
is primarily academic, the school explicitly frames it as part of the broader Campus Master Plan that has
historically included athletics facilities. [Source: Cannon School — A Flourishing Future]
Game-Day & Broadcast Infrastructure
(cid:127) Live streaming and highlights via Hudl (fan.hudl.com).
(cid:127) A dedicated athletics media/communications lead (Craig Reynolds) producing media days and managing
social platforms; a Cannon Athletics Boosters (CAB) organization that also powers the Cannon Athletics
Leadership Academy.
(cid:127) A press box with three booths in the Randy Marion Family Field House.
(cid:127) [Source: Cannon Athletics site map / facilities pages; Hudl]
Notes & Gaps
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 2
CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
(cid:127) No on-campus swimming pool/natatorium was identified for Cannon in this pass; the swim team's home
venue should be confirmed directly with the school before stating it on-air.
(cid:127) Golf's home course/practice facility and the baseball field's specific name were not identified.
(cid:127) Seating capacities for the stadium and Boswell Gym were not published in the sources reviewed.
(cid:127) The exact square footage of the Randy Marion Family Field House and the Andrews Strength Center are
cited at slightly different figures across Cannon's own pages (4,800 vs. 4,100 sq ft in earlier research);
confirm exact numbers directly with the school before stating precisely on-air.
Source List
(cid:127) Cannon School — Our Campus & History — https://www.cannonschool.org/about/history
(cid:127) Cannon School — A Flourishing Future (capital campaign / Campus Master Plan) —
https://www.cannonschool.org/support-cannon/a-flourishing-future
(cid:127) Cannon School — Capital Giving — https://www.cannonschool.org/support-cannon/capital-giving
(cid:127) Cannon Athletics — Facilities — https://www.cannonschool.org/athletics/facilities
(cid:127) Cannon Athletics — Strength & Conditioning / “Fit for Life” — https://athletics.cannonschool.org/fit-for-life
(cid:127) WGM Design — Cannon School Fieldhouse & Stadium project page —
https://wgmdesign.com/cannon-school-fieldhouse-stadium/
(cid:127) Hudl — Cannon School — https://fan.hudl.com/usa/nc/concord/organization/20702/cannon-high-school
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 3


---

## NIL Landscape

*Source file: `Cannon - Sports - NIL Landscape.pdf`*

CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
High School NIL Landscape & Cannon's Position
Research Area — Name, Image & Likeness rules and how they apply to Cannon
Cannon competes in the NCISAA, which permits NIL. Covers the policy framework and Cannon's structural position. No
Cannon-specific dollar deals are publicly disclosed.
AT A GLANCE
Cannon's association NCISAA — which APPROVED an NIL policy effective 2024–25, while NC
public schools were banned.
Same advantage Like all NCISAA schools, Cannon's athletes could pursue NIL in 2024–25
window while public-school athletes legally could not.
Governance tie Cannon's head of school has historically engaged with NCISAA
governance (verify current officer before stating specifics).
Honest limit No specific Cannon athlete NIL deals (or dollar figures) are publicly
disclosed.
The NCISAA NIL Policy (Applies to Cannon)
In February 2024, the North Carolina Independent Schools Athletic Association — which governs roughly
94–100 private schools including Cannon — approved a policy allowing its student-athletes to profit from
their name, image, and likeness while retaining eligibility, effective the 2024–25 school year. [Sources:
HighSchoolOT; On3]
Key rules:
(cid:127) NIL activity must be kept SEPARATE from interscholastic participation; athletes may not use the school's
name/marks or appear in uniform in NIL deals.
(cid:127) Prohibited categories include cannabis, alcohol, gambling, adult entertainment, drugs, and tobacco.
(cid:127) All NIL agreements must be reported to and approved by the NCISAA state office.
(cid:127) School personnel may not use NIL to recruit/enroll students or act as an athlete's agent.
(cid:127) Violations can trigger a suspension (reported as up to 60 days).
(cid:127) [Sources: On3; Lewis Brisbois sports-law analysis]
The Contrast: NC Public Schools
Public-school NIL took the opposite path: the NCHSAA approved a policy in 2023, the legislature intervened
(SB 636), the State Board of Education banned public-school NIL in June 2024, and it only became
permanently legal on July 1, 2025 (Brandon v. State Board of Education; SB 563, which created an NC NIL
Clearinghouse and a 50% business tax credit). For about a year, NCISAA schools like Cannon had an NIL
window their public-school counterparts did not. [Sources: HighSchoolOT; RallyFuel NC NIL guide]
Cannon's Specific Position
Cannon is well-placed to benefit from NIL in the same structural way other NCISAA schools are — and
arguably most in basketball, where its girls dynasty and boys CISAA-Player-of-the-Year pipeline create
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 1
CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
marketable, high-profile athletes. No specific Cannon NIL deals are public, however — consistent with the
fact that high-school NIL agreements are generally not disclosed and NCISAA filings are not public. [Source:
On3]
Notes & Gaps
(cid:127) No itemized list of Cannon athletes' NIL deals or dollar amounts was found — this document covers the
policy landscape and Cannon's structural position, not a deal-by-deal ledger.
(cid:127) No named Cannon-specific NIL example (comparable to other schools' named examples) surfaced in this
pass; the case here is structural, not anecdotal.
(cid:127) Cannon's specific governance ties to NCISAA leadership (e.g., board positions) were not confirmed in this
pass and should be verified before stating on-air.
Source List
(cid:127) HighSchoolOT — “Private schools in NCISAA adopt NIL policy” —
https://www.highschoolot.com/story/private-schools-in-ncisaa-adopt-nil-policy-for-next-school-year/21265297/
(cid:127) On3 — NC private high school NIL — https://www.on3.com/nil/news/north-carolina-private-high-school-athletes-can-soon-begin-to
-profit-from-nil-deals-north-carolina-independent-schools-athletic-association/
(cid:127) HighSchoolOT — State Board bans public-school NIL — https://www.highschoolot.com/story/state-board-of-education-bans-athlet
es-at-public-nc-high-schools-from-profiting-off-nil/21478959/
(cid:127) RallyFuel — NC NIL Laws (2025) — https://blog.rallyfuel.com/north-carolina-nil-laws/
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 2


---

## National Basketball Profile

*Source file: `Cannon - Sports - National Basketball Profile.pdf`*

CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
National Profile of the Basketball Programs
Research Area — Cannon's marquee national sport
For Cannon, basketball — not football — is the program's national-caliber identity, anchored by a girls-basketball dynasty
and a strong boys program.
AT A GLANCE
Why basketball Cannon's national identity is on the hardwood; the football team is
competitive locally but not a national name.
Girls dynasty Four NCISAA 4A state titles in six years (2021, 2024–2026); preseason
No. 1 in the Charlotte Observer Sweet 16 entering 2025–26.
Boys profile CISAA power (titles 2006/2020/2021; four straight CISAA Players of the
Year).
Pro pipeline proof Jaden Bradley (2026 Big 12 POY, NBA draft prospect) and Jarell Eddie
(NBA) both came through Cannon basketball.
Why This Segment Is About Basketball
For Cannon, the program's national-caliber identity lives in basketball, not football. Cannon football is a
competitive NCISAA Division I team but not a national brand. Cannon's reputation — and the stakes of its
biggest games — live in its basketball programs. [Source: MaxPreps]
The Girls Basketball Dynasty
The centerpiece of Cannon's national profile is a girls basketball program that has won four NCISAA 4A
state titles in six years (2021, 2024, 2025, 2026). It entered 2025–26 ranked No. 1 in the Charlotte
Observer's “Sweet 16” poll, and it has produced nationally ranked talent: 2021 McDonald's All-American
Reigan Richardson (No. 34 nationally per espnW, now a Duke standout) and earlier UNC player Krista
Gross, with current sophomore center Jakaila Gaskin already holding Power 4 offers and 2026 all-state
honors. [Sources: Charlotte Observer; HighSchoolOT; Duke athletics/espnW]
The Boys Basketball Program
(cid:127) NCISAA state champions in 2006, 2020, and 2021; CISAA conference champions 2020, 2021, 2023,
2024.
(cid:127) Sustained elite talent: four CONSECUTIVE Cannon players have won CISAA Player of the Year (most
recently Austin Swartz), and junior Sean Nix Jr. averaged 27.4 ppg in 2025–26.
(cid:127) A proven national pipeline: Jaden Bradley (Cannon grades 9–10; 2020 NC Gatorade POY) became a
five-star recruit, McDonald's All-American, 2026 Big 12 Player of the Year at Arizona, and an NBA draft
prospect — and Jarell Eddie ('10), Cannon's all-time leading scorer, reached the NBA via Virginia Tech.
(cid:127) [Sources: Cannon Men's Basketball; MaxPreps]
The CISAA Rivalry Dimension
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 1
CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
Cannon's basketball profile is sharpened by its rivalries with the other top Charlotte-area independent
schools — a league widely regarded as one of the state's toughest. In 2025–26 the Cannon boys won a
string of marquee conference games, while the Cannon girls captured the state championship — evidence
that the program competes for, and wins, the biggest games on its schedule. [Source: MaxPreps;
HighSchoolOT]
Notes & Gaps
(cid:127) Exact national ranking numbers (MaxPreps national, On3 Composite) for Cannon's girls and boys teams
were not pinned to a dated snapshot here; cite a specific poll and week if used on-air.
Source List
(cid:127) HighSchoolOT — Cannon girls basketball titles — https://www.highschoolot.com/ncisaa/17383573/
(cid:127) MaxPreps — Cannon girls basketball — https://www.maxpreps.com/nc/concord/cannon-cougars/basketball/girls/
(cid:127) MaxPreps — Cannon boys basketball — https://www.maxpreps.com/nc/concord/cannon-cougars/basketball/
(cid:127) Duke Athletics / espnW — Reigan Richardson — https://goduke.com/sports/womens-basketball/roster/reigan-richardson/19442
(cid:127) Cannon Men's Basketball — https://x.com/cannonmbb
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 2


---

## Power 4 Offers

*Source file: `Cannon - Sports - Power 4 Offers.pdf`*

CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
Power 4 Division I Offers & Commitments
Research Area — SEC/Big Ten/ACC/Big 12 offers and commitments
POWER 4 = SEC, Big Ten, ACC, Big 12. Cannon's Power 4 pipeline runs through basketball (boys & girls), a kicker, and
golf.
AT A GLANCE
Girls basketball Strongest Power 4 pipeline: Reigan Richardson fi Duke (McDonald's AA);
Krista Gross fi UNC; Jakaila Gaskin holds Ohio State/SEC offers.
Boys basketball Jaden Bradley held a massive Power 4 offer list and signed with SEC
Alabama (later Big 12 Arizona).
Football Mitch Jeter — kicker fi SEC South Carolina (later Notre Dame).
Golf A 2015 alumnus signed with SEC Vanderbilt; a 2014 alumna signed with
ACC Virginia.
Character Cannon's Power 4 pipeline runs through basketball (boys & girls), a kicker,
and golf — a basketball-led profile rather than a football-led one.
Girls Basketball — Power 4 Pipeline
Cannon's girls program is arguably its strongest Power 4 pipeline of all. Reigan Richardson signed with
Duke (ACC) and became a McDonald's All-American out of Cannon; earlier standout Krista Gross played at
North Carolina (ACC). The pipeline continues with current center Jakaila Gaskin, who — as an
underclassman — already holds Power 4 offers from Ohio State (Big Ten), Tennessee, Alabama, Auburn,
and Florida (SEC), plus Louisville, Miami, Georgia Tech, and Mississippi State. [Sources: Duke athletics;
Charlotte Observer; Independent Tribune]
Player Class Power 4 School / Offers Note
Reigan Richardson 2021 Duke (signed) ACC — McDonald's
AA
Krista Gross — North Carolina ACC
Jakaila Gaskin — Offers: Ohio St, Tenn, Ala, Auburn, Fla P4 target
Jaden Bradley — Boys Basketball Power 4 Offer List
Bradley (at Cannon for grades 9–10) drew one of the most extensive Power 4 offer lists of any
Charlotte-area recruit. Reported offers included: North Carolina, NC State, Wake Forest, Clemson, and
Florida State (ACC); Alabama, Auburn, Florida, Kentucky, and Tennessee (SEC); Michigan (Big Ten);
Kansas and Texas Tech (Big 12); plus Gonzaga, Louisville, UCLA, Notre Dame, and DePaul. He signed
with Alabama (SEC) and later transferred to Arizona (Big 12). [Sources: FanBuzz / 247Sports; Alabama
athletics]
Football & Golf
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 1
CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
(cid:127) Mitch Jeter ('20, kicker) — signed with South Carolina (SEC) over East Carolina, Memphis, and Virginia
Tech; later transferred to Notre Dame.
(cid:127) Golf: a 2015 boys' state-champion-team alumnus signed with Vanderbilt (SEC); a 2014 girls'
state-champion-team alumna signed with Virginia (ACC). Both surnames unconfirmed — see Notes &
Gaps.
(cid:127) [Sources: South Carolina athletics; 247Sports; Cannon Athletics Hall of Fame]
Honest Framing
(cid:127) Cannon's Power 4 story runs through basketball on both the boys' and girls' sides, plus an SEC kicker and
two SEC/ACC golf signees — a broader, more multi-sport story than initially apparent, but still not the
volume a football-centric program produces.
(cid:127) Cannon's current/future Power 4 potential is most likely to come again through basketball (watch Sean Nix
Jr. and Jakaila Gaskin).
Notes & Gaps
(cid:127) Bradley's offer list is reconstructed from recruiting-media reports; treat it as representative rather than
exhaustive.
(cid:127) The two golf alumni's full surnames were not confirmed in this pass; confirm via Cannon Athletics before
naming them specifically on-air.
Source List
(cid:127) FanBuzz — Jaden Bradley recruiting (offer list) — https://fanbuzz.com/college-basketball/jaden-bradley-recruiting/
(cid:127) Alabama Athletics — Jaden Bradley — https://rolltide.com/sports/mens-basketball/roster/jaden-bradley/8257
(cid:127) South Carolina Athletics — Mitch Jeter — https://gamecocksonline.com/sports/football/roster/player/mitch-jeter/
(cid:127) Cannon Athletics Hall of Fame, 2020 Inductees — https://alumni.cannonschool.org/page/hall-of-fame-2020-inductees
(cid:127) Duke Athletics / espnW — Reigan Richardson — https://goduke.com/sports/womens-basketball/roster/reigan-richardson/19442
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 2


---

## Professional Athletes

*Source file: `Cannon - Sports - Professional Athletes.pdf`*

CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
Alumni Who Reached the Professional Level
Research Area — A four-sport pro pipeline: basketball (NBA + overseas) and golf
Confirmed pros: Jarell Eddie (NBA), Krista Gross (pro basketball, Europe), and a 2015 golf alumnus (Korn Ferry/Mackenzie
Tours). Jaden Bradley and Reigan Richardson are top pro-watch names.
AT A GLANCE
NBA Jarell Eddie ('06–'10) — Cannon's all-time leading scorer (2,600 pts) fi
Virginia Tech fi NBA (Wizards, Suns, Celtics, Bulls) + long European pro
career.
NBA draft prospect Jaden Bradley — 2026 Big 12 Player of the Year at Arizona; listed among
NBA 2026 draft prospects.
Pro basketball Krista Gross — UNC fi professional basketball in Italy, Finland, and
(overseas) Sweden.
Pro golf A 2015 Cannon boys' golf state champion reached the Korn Ferry Tour and
Mackenzie Tour, now pursuing the PGA Tour (full surname not confirmed).
Pro watch Reigan Richardson — Duke standout; McDonald's All-American; a clear
WNBA-level prospect, not yet a confirmed pro.
A Four-Sport Pro Pipeline
Cannon's professional-athlete pipeline runs primarily through basketball but also includes confirmed
examples in professional golf, making it broader than a single-sport story. [Sources: as cited below]
Jarell Eddie — NBA & International
(cid:127) A five-year letter winner at Cannon and the program's all-time leading scorer with 2,600 career points; part
of the 2006 state championship team; nationally ranked (~No. 63 Rivals / No. 77 Scout).
(cid:127) Played at Virginia Tech (2010–14), earning ACC All-Conference honors as a junior and senior.
(cid:127) Played in the NBA for the Washington Wizards, Phoenix Suns, Boston Celtics, and Chicago Bulls (plus an
Atlanta Hawks preseason), with NBA G-League stints — winning the 2015 NBA D-League Three-Point
Contest. Since 2018 he has played professionally across Europe (France, Spain, Turkey's Fenerbahçe,
Romania) and remains an active pro.
(cid:127) Inducted into the Cannon Athletics Hall of Fame, 2020 class.
(cid:127) [Sources: Wikipedia — Jarell Eddie; Basketball-Reference; Cannon Athletics Hall of Fame]
Jaden Bradley — NBA Draft Prospect
(cid:127) Played his first two high-school years at Cannon, where as a sophomore he averaged 23.1 points, 6.4
rebounds, 6.1 assists, and 2.9 steals and led the Cougars to a state championship, earning 2020 North
Carolina Gatorade Player of the Year and MaxPreps national recognition.
(cid:127) Transferred to IMG Academy for his final two years; became a five-star recruit and 2022 McDonald's
All-American there.
(cid:127) Signed with Alabama, transferred to Arizona, and in 2026 was named Big 12 Player of the Year and a
Third-Team All-American — now listed among NBA 2026 draft prospects.
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 1
CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
(cid:127) [Sources: NBA.com draft profile; Wikipedia — Jaden Bradley]
Krista Gross — Professional Basketball (Europe)
(cid:127) Earned NCISAA All-State honors every year at Cannon (2005–2009) and scored over 4,000 career points
— also still holding Cannon's high jump and long jump records.
(cid:127) Played at the University of North Carolina, then professionally on the European circuit for teams in Italy,
Finland, and Sweden.
(cid:127) Inducted into the Cannon Athletics Hall of Fame, 2020 class.
(cid:127) [Source: Cannon Athletics Hall of Fame, 2020 Inductees]
Professional Golf
(cid:127) A member of Cannon's 2015 NCISAA Boys' State Golf Championship team, and a three-time NCISAA
All-State athlete who still holds Cannon's 18-hole and 9-hole scoring records, played at Vanderbilt
University (Arnold Palmer Cup for Team USA; All-SEC, All-American, All-Academic).
(cid:127) After college, he joined the Korn Ferry Tour and Mackenzie Tour and is pursuing a PGA Tour card.
(cid:127) Full surname not confirmed in this research pass — see Notes & Gaps.
(cid:127) [Source: Cannon Athletics Hall of Fame, 2020 Inductees]
Reigan Richardson — Pro Watch
(cid:127) A Cannon McDonald's All-American who became a standout guard at Duke (AP National Player of the
Week; Wooden Award and Naismith Trophy watch lists) — a clear WNBA-level prospect, though not yet a
confirmed pro.
(cid:127) [Sources: Duke Athletics; espnW]
Notes & Gaps
(cid:127) The full surname of the 2015 golf pro was not confirmed in this pass; the Cannon Athletics Hall of Fame
page is the source and should be checked directly (names render via image click).
(cid:127) No professional alumni were confirmed in football, baseball, soccer, lacrosse, or other sports beyond those
listed above.
Source List
(cid:127) Wikipedia — Jarell Eddie — https://en.wikipedia.org/wiki/Jarell_Eddie
(cid:127) Basketball-Reference — Jarell Eddie — https://www.basketball-reference.com/players/e/eddieja01.html
(cid:127) Cannon Athletics Hall of Fame, 2020 Inductees — https://alumni.cannonschool.org/page/hall-of-fame-2020-inductees
(cid:127) NBA.com — 2026 Draft Prospects: Jaden Bradley — https://www.nba.com/draft/2026/prospects/jaden-bradley
(cid:127) Wikipedia — Jaden Bradley — https://en.wikipedia.org/wiki/Jaden_Bradley
(cid:127) Duke Athletics / espnW — Reigan Richardson — https://goduke.com/sports/womens-basketball/roster/reigan-richardson/19442
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 2


---

## Redesign Research 2026

*Source file: `Cannon - Sports - Redesign Research 2026.md`*

# Cannon School — Sports — Redesign Research (2026)

> **Provenance:** Compiled by Claude Code on 2026-07-26 via live web research, to populate
> the consolidated Sports cards in the app (`src/data/sportsPrograms/cannon.ts`). This pass
> VERIFIED and EXTENDED the existing dossier PDFs in this folder and produced several
> corrections, listed below. Figures that could not be confirmed are marked UNCONFIRMED and
> render a TO VERIFY tag in the app rather than being guessed at.

> **Site migration:** `www.cannonschool.org/athletics` and `www.cannoncougarathletics.org`
> now 301-redirect to **athletics.cannonschool.org**. URLs in the older dossiers are stale.

## Corrections to the prior dossier

1. Cannon won **three** state titles in 2023–24 (girls basketball, volleyball, boys
 lacrosse) — not one. Volleyball and boys lacrosse were missing entirely.
2. The 2015/2014 golf Hall of Famers are **Will Gordon** and **Anna Redding**; Gordon
 reached the actual **PGA Tour**, not just the Korn Ferry Tour.
3. **Vicky Bruce** (pro soccer) and NASCAR's **Austin Cindric** and **Harrison Burton** are
 pro alumni the dossier omitted.
4. Boys basketball coach is **Jim Baker** (previously "not confirmed"), with 500 career wins.
5. Head athletic trainer is **Hayley Goldman**, with **Kelby Hurlocker** as the second AT.
6. The Andrews Center is **4,100 sq ft** and the Field House **4,800 sq ft** (ambiguity
 resolved); the baseball field is **Snyder Baseball Field**; there are **six** tennis courts.
7. **Brooke Busby is class of 2027 and committed to Princeton**; **JaKaila Gaskin is 2028**,
 ranked No. 30 nationally.

## 1. Sports Offered

- **47 teams across 13 sports**, serving **300+ student-athletes**.
 https://athletics.cannonschool.org/
- NCISAA **4A**, conference play in the **CISAA**. https://www.ncisaa.org/
- Middle School begins at grade 7; 8th-graders do reach varsity — London Truesdale scored
 12 points in the 2026 state final.
 https://athletics.cannonschool.org/teams/teams-list

## 2. Winning Record

**Girls basketball: three straight NCISAA 4A titles (2024, 2025, 2026), four in six years.**

| Program | 2023–24 | 2024–25 | 2025–26 |
|---|---|---|---|
| Girls Basketball | STATE 23–7 | STATE 26–7 | STATE 25–6 |
| Volleyball | STATE 23–2 | — | — |
| Boys Lacrosse | STATE (D1) 19–3 | — | — |
| Softball | RUNNER-UP (D1) | — | RUNNER-UP (D1), swept 7–5, 9–5 |
| Boys Basketball | — | 15–12 | 16–13 (8–2 CISAA, 2nd) |
| Football | — | — | Playoff 2nd round |

- 2026 girls final: https://www.highschoolot.com/story/cannon-school-girls-basketball-wins-ncisaa-state-championship-against-providence-day/22329610/
- 2025 girls final: https://www.highschoolot.com/story/cannon-school-goes-back-to-back-in-ncisaa-4a-girls-basketball-fends-off-wesleyan-christian/21873856/
- 2024 girls final: https://www.highschoolot.com/story/cannon-school-takes-ncisaa-4a-girls-basketball-title-over-providence-day/21299705/
- 2024 volleyball: https://www.highschoolot.com/story/cannon-school-dethrones-north-raleigh-christian-in-ncisaa-4a-volleyball-title-ends-8-year-reign/21144814/
- 2024 boys lacrosse: https://www.highschoolot.com/story/cannon-school-claims-ncisaa-d1-boys-lacrosse-title-over-providence-day/21456320/
- 2023–24 champions list: https://www.highschoolot.com/story/the-2023-24-ncisaa-team-state-champions-in-every-sport/21461689/
- 2025–26 champions list: https://www.highschoolot.com/story/the-2025-26-ncisaa-team-state-champions-in-every-sport/22322092/

Win %: girls basketball 74–20 (.787) over three seasons; volleyball 23–2 (.920) in 2023–24;
boys lacrosse 19–3 (.864) in 2023–24; boys basketball 31–25 (.554) over two Baker seasons.

## 3. College Pipeline

**Honest scope caveat:** Cannon publishes **no consolidated commitment list**, and its
athletics news portal renders client-side with no indexable text. The roster below is a
**documented floor**, not a census, and undercounts 2024 and 2026.

| Class | Athlete | Sport | College | Conference | Level |
|---|---|---|---|---|---|
| 2025 | John Kroll | Swimming | Notre Dame | ACC | P4 |
| 2025 | Maya McCorkle | Girls Basketball | East Tennessee State | Southern | D1 |
| 2025 | Maria Nix | Volleyball | Butler | Big East | D1 |
| 2025 | Khloe Thompson | Girls Basketball | Winston-Salem State | CIAA | D2 |
| 2025 | Ari Lopez | Not published | Tampa | SSC | D2 |
| 2025 | Lily Wittgraefe | Not published | Hobart & William Smith | Liberty | D3 |
| 2027 | Brooke Busby | Girls Basketball | Princeton | Ivy | D1 (committed) |

https://sports.yahoo.com/national-signing-day-where-charlotte-111500448.html

**Ranked recruits:** JaKaila Gaskin ('28) — No. 30 nationally (Prep Girls Hoops), No. 3 in
NC, four-star, USA Basketball profile. https://prepgirlshoops.com/player/jakaila-gaskin/ ·
Brooke Busby ('27) — Princeton commit. https://prepgirlshoops.com/player/brooke-busby/

> **Superseded 2026-11-08.** The table above was the first pass (6 commits, one source).
> A varsity-roster cross-reference found eight more athletes in the 2024–26 window — Austin
> Swartz (Miami, P4), Hayes Galloway (North Carolina, P4), Max Murash, Tyler Martin, Jake
> Baker (East Carolina), Evan Ingram, Michael Trojan and Brady Ravin — filled Ari Lopez's
> sport (volleyball) and recorded four Class of 2027 verbals (Drayton, Sales, K. Davis,
> Cooler). A second pass the same day over every other varsity sport (plan `cannoncommits2`)
> found nine more — Brevin Wilson (North Carolina, P4), Cole Frood (Brown), Ben Maynor
> (Delaware), Will Swartz (High Point), Quinn Falasca (St. John's), Kierra Morrow (Elon), Liam
> Gibbons, Carter Cassidy, JT Murphy — and Lily Wittgraefe's sport (volleyball). The window now
> reads **23 / 12 D1 / 4 P4**. The current record is
> `Cannon - Sports - College Commitments 2024-2026.md`; the method and nulls are in
> `Cannon - Sports - Varsity Roster Cross-Reference 2026.md`. Sean Nix has left Cannon.

## 4. Honors & Pro Alumni

| Athlete | Path | Accomplishment |
|---|---|---|
| Austin Cindric '17 | Cannon → Team Penske | 2022 Daytona 500 winner (first rookie ever); 2020 Xfinity champion |
| Jarell Eddie '10 | Cannon → Virginia Tech → NBA | 2,600 career points at Cannon; Wizards/Suns/Celtics/Bulls; 2015 D-League 3PT champion |
| Will Gordon '15 | Cannon → Vanderbilt → PGA Tour | 2019 SEC Player of the Year; holds a 2026 PGA Tour card |
| Vicky Bruce '12 | Cannon → UNC → Europe → Carolina Ascent | 2012 NCAA College Cup; Danish and English league titles; 2024–25 USL Players' Shield |
| Harrison Burton | Cannon → NASCAR | Xfinity Series race winner |

https://athletics.cannonschool.org/athletics-hall-of-fame ·
https://en.wikipedia.org/wiki/Austin_Cindric · https://www.pgatour.com/player/56762/will-gordon/bio ·
https://en.wikipedia.org/wiki/Vicky_Bruce · https://en.wikipedia.org/wiki/Jarell_Eddie

**Honors:** Jaden Bradley — 2020 NC Gatorade POY as a Cannon sophomore. Reigan Richardson
(2021) — McDonald's All-American earned at Cannon. 2026 all-state first team: Brooke Busby
and JaKaila Gaskin. Four consecutive CISAA Players of the Year in boys basketball.
https://www.highschoolot.com/story/the-2026-highschoolot-all-state-girls-basketball-team/22367273/

## 5. Coaching

**Athletic Director: Chris Satterfield** (15+ years, multiple NCADA awards).

- **Jim Baker, boys basketball since 2024** — 500+ career wins (344 college, 156 HS);
 20 seasons at Catawba College, 344–236, six SAC regular-season titles; 95–1 at Central
 Cabarrus with back-to-back NCHSAA 3A titles and a 65-game winning streak.
 https://www.cannonschool.org/news-and-stories/in-the-news-details/~board/cannon-news-cougar-news-internal-sources/post/qa-with-coach-jim-baker-on-500-wins
- **Kelvin Drakeford '08, girls basketball since 2015** — Cannon alumnus who played at
 Catawba **under Jim Baker**; led the first-ever girls title (2021) and the current
 three-peat. https://www.cannonschool.org/kelvin-drakeford
- **Jamaal Birch, football since 2025** — from Providence Day, First Baptist Charleston and
 Oceanside Collegiate; part of back-to-back state championships; six WRs to D1.
- **Haruki Nakamura, safeties coach** — former NFL safety (Ravens, Panthers).
 https://athletics.cannonschool.org/teams/team-details/~athletics-team-id/199

## 6. Facilities & Athlete Care

| Venue | Specs |
|---|---|
| Andrews Strength & Conditioning Center | **4,100 sq ft**, two floors, 13 racks, open to all students |
| Randy Marion Family Field House | **4,800 sq ft**; three-booth press box |
| Randy Marion Field | synthetic turf — football, soccer, lacrosse, track |
| Tysinger Family Track | eight lanes |
| Hill Grimmett Multipurpose Center | **5,000 sq ft** — wrestling, cages, agility |
| Boswell Gym / Hoffman Riley Court | main competition gym; court named January 2019 |
| Snyder Baseball Field · Softball Field | adjacent, behind the school |
| Tennis Courts | six courts on two levels |

https://athletics.cannonschool.org/facilities

### Photos used in the app
Downloaded to `public/facilities/` from Cannon's own CDN (`resources.finalsite.net`),
linked from the facilities page above. Verified HTTP 200 on 2026-07-26.
- `cannon-randy-marion-field.jpg` — https://resources.finalsite.net/images/f_auto,q_auto/v1759885235/cannonschoolorg/xremb7jwvaylkgwac44v/Randy_Marion_Field.jpg
- `cannon-boswell-gym.jpg` — https://resources.finalsite.net/images/f_auto,q_auto/v1760021841/cannonschoolorg/u614hckg6xdg497j1cfz/BOSWELL_final_PRIMARY.jpg
- `cannon-andrews-strength-center.jpg` — https://resources.finalsite.net/images/f_auto,q_auto/v1759953848/cannonschoolorg/ls0bfkkto4lbxe3jpqis/andrews_primary.jpg

### Care model — Novant Health partnership
- **2 athletic trainers:** Hayley Goldman (head), Kelby Hurlocker — provided through Novant.
- **2 team physicians:** Dr. Bryan Edwards (sports-medicine fellowship with the Atlanta
 Falcons) and Dr. Jess Kirby, both Novant Health orthopedic surgeons.
- Custom emergency action plans per venue, AEDs throughout, heat acclimatization plan,
 First Aid/CPR/AED certification for all coaches.
- **S&C:** Shawn Powell (director since 2014) and Duncan Hundley; grade-by-grade "block"
 system from grade 7. https://athletics.cannonschool.org/fit-for-life
- Clinical education site for UNC Charlotte's Master's in Athletic Training.
https://athletics.cannonschool.org/training/athletic-training

**Broadcast:** LocalLive, NFHS Network and Hudl; three-booth press box; Craig Reynolds is
Assistant AD / Sports Information Director. Ticketing platform not published.

## 7. National Stage & NIL — CONFIRMED NEGATIVES

**No national team ranking exists** for any Cannon program in any year (MaxPreps, ESPN,
SBLive all searched). Cannon's basketball profile is elite at state and metro level
(No. 3 in NC, No. 1 in the Charlotte 704 area for girls basketball) and produces nationally
ranked individual recruits, but the **teams themselves are not in national polls**.
https://www.highschoolot.com/story/hsot-girls-basketball-statewide-rankings-nc/22236781/

**Zero named Cannon NIL deals** — re-searched across general web, NIL trackers and NCISAA
coverage. NCISAA filings are not public. This is a confirmed negative, not a research gap.

**Because both are negatives, the app omits card 1g for Cannon entirely.**

## GAPS / UNCONFIRMED

- Classes of 2024 and 2026 commitments are undocumented; D1=3 / P4=1 is a floor.
- Seating capacity not published for any venue.
- No on-campus pool; the swim team's home venue is unknown.
- Golf home course not named.
- Haruki Nakamura's NFL career is not stated on Cannon's own page — the identification is
 from independent sources and should carry one confirming citation.
- Head coaches for volleyball (beyond Rosser), baseball, softball, lacrosse, soccer,
 swimming, wrestling, tennis, golf, XC and track are not published.
- The three CISAA Players of the Year preceding Austin Swartz are never named.
- MaxPreps lists boys volleyball and girls wrestling; the school's own teams list does not.

### Re-verification 2026-12-06 (plan consistency7, implement)

Read in Claude in Chrome (scripted fetches to cannonschool.org return 403).

- https://www.cannonschool.org/news-and-stories/in-the-news-details/~board/cannon-news-cougar-news-internal-sources/post/qa-with-coach-jim-baker-on-500-wins:
 "In January 2026, Cannon’s 75–65 victory over Northwest Guilford High School marked Baker’s 500th
 career win (344 at the collegiate level and 156 in high school)." and "In 1994, Baker became head
 coach at Catawba, where he compiled a 344–236 record over 20 seasons." So 500+ is a career total
 across college and high school, not a college-only figure (CAN-W4).
- https://www.cannonschool.org/kelvin-drakeford: "Head Coach of varsity girls basketball … is
 entering his eleventh season at Cannon and his sixth season as Director of the girls basketball
 program. Previously, he spent five seasons with the Cannon boys basketball program". The page is
 undated, so the card dates his start ("since 2015–16") rather than counting seasons (CAN-W3).

## Method

### Re-verification 2026-12-06 (plan consistency7, three-season win-% bars)

The user asked (2026-12-06) that every win-% bar cover at least the last three complete seasons, 2023–24 to 2025–26, with ties counted half. The school's own published season record wins where it has one; the school's athletics pages checked publish only the current schedule (or refused scripted and Chrome access), so the rest are MaxPreps (history pages by curl, HTTP 200; per-season schedule pages read in Claude in Chrome where the history table shows 0-0). Every MaxPreps season that overlaps a figure on the card matches it, with two exceptions found on the roster: Providence Day's 2024–25 boys basketball (24–7 on the card, 27-5 on MaxPreps; the bar keeps the card's cells) and Covenant Day's 2025–26 baseball (the school's 12–14, 13-15 on MaxPreps; the school's figure is used).

Sources: https://www.maxpreps.com/nc/concord/cannon-cougars/{volleyball,lacrosse,basketball,basketball/girls}/history/ (athletics.cannonschool.org answers 403 and is not on Chrome's allowed list).

- Volleyball 23-2 · 15-8 · 7-14 = 45–24 (.652)
- Boys lacrosse 19-3 · 7-12 · 4-16 = 30–31 (.492)
- Girls basketball 23-7 · 26-7 · 25-6 = 74–20 (.787)
- Boys basketball 25-10 · 15-12 · 16-13 = 56–35 (.615)

### Re-verification 2026-12-07 (plan consistency8, implement)

The shared 2026-12-06 note above names one roster exception, Providence Day's 2024–25 boys
basketball ("24–7 on the card, 27-5 on MaxPreps; the bar keeps the card's cells"). That is
superseded. By the user's ruling of 2026-12-06 (plan consistency8, PD-X1), Providence Day's card
now reads 27–5 (MaxPreps), and its bar reads 75–21 (.781). The 24–7 is from Providence Day's
Win-Loss Records PDF, citing HighSchoolOT's 2025 bracket; the two sources disagree, and by the
user's ruling MaxPreps wins. Nothing on this school's card changes.


---

## Sports Medicine and Performance

*Source file: `Cannon - Sports - Sports Medicine and Performance.pdf`*

CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
Sports Medicine, Athletic Training &
Strength/Conditioning
Research Area — On-site care, the Novant Health partnership, and year-round
performance
A real regional-health-system partnership: Novant Health provides full-time certified athletic trainers, plus two named team
physicians.
AT A GLANCE
Health-system partner Novant Health — provides full-time certified athletic trainers.
Team physicians Dr. Bryan Edwards and Dr. Jess Kirby — both Novant Health Presbyterian
orthopedic surgeons.
Athletic trainers Holly Pente (Head AT 2013–2024, now Asst AD) and Hayley Goldman
(Certified AT with Novant).
Sports performance Director Shawn Powell (since 2014) runs a grade-by-grade “block”
development system; integrated with athletic training.
Academic tie Cannon is a clinical site for UNC Charlotte's Master's in Athletic Training
program.
The Novant Health Partnership
Cannon has a genuine regional-healthcare-giant partnership, real and stated: “Through a valued partnership
with Novant Health, Cannon School benefits from the full-time support of certified athletic trainers who
provide reliable, high-quality care to our student-athletes every day.” Cannon's sports-medicine model is
proactive and on-site, with trainers present at every venue as the first medical professionals on scene after
an injury, collaborating with team physicians on emergency and follow-up care. [Source: Cannon Athletics
— Athletic Training page]
Team Physicians
Physician Background
Dr. Bryan Edwards, MD Orthopedic surgeon, Cornelius NC; affiliated with Novant Health Presbyterian Medical
Center. Wake Forest University grad; MD from Brody School of Medicine (ECU);
residency at Medical College of Georgia; sports-medicine fellowship with the Atlanta
Falcons.
Dr. Jess Kirby, MD Orthopedic surgeon, Cornelius NC; affiliated with Novant Health Presbyterian Medical
Center. Texas A&M; University grad; MD from University of Texas Medical Branch.
[Source: Cannon Athletics — Athletic Training page]
Athletic Training Staff & Model
(cid:127) Holly Pente — Cannon's Head Athletic Trainer from June 2013 to May 2024, now Assistant Athletic
Director; ECU athletic-training degree; previously employed by Novant Health.
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 1
CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
(cid:127) Hayley Goldman — Certified Athletic Trainer with Novant Health; UNC Charlotte athletic-training degree;
previously in the Union County high-school setting.
(cid:127) Return-to-Play (RTP) coordinator — oversees a structured return protocol requiring functional testing
and, when appropriate, physician clearance before an athlete resumes competition.
(cid:127) Clinical education site — Cannon hosts UNC Charlotte Master's in Athletic Training students, with its
trainers serving as mentors/supervisors.
(cid:127) [Source: Cannon Athletics — Athletic Training page; Cannon Athletics staff pages]
Strength & Conditioning — Philosophy and System
Cannon's Director of Sports Performance, Shawn Powell (head S&C; since May 2014), runs a program built
on intention — he opens with 7th graders by asking, “What's your purpose for being here?” The program is
vertically aligned through a grade-by-grade “block” system, and the strength and athletic-training
departments explicitly “operate as one team” in a high-performance model. [Source: Cannon Athletics — “Fit
for Life”]
(cid:127) Block 0 (7th–8th grade): body control, balance, basic strength.
(cid:127) Block 1 (9th grade): leadership and teamwork through foundational lifts.
(cid:127) Block 2 (10th grade): building consistent strength.
(cid:127) Block 3 (11th–12th grade): advanced training, data application, and recovery strategies.
(cid:127) Staff & partners: S&C; coach Duncan Hundley (Liberty University, B.S. physical education; Clemson,
M.S. athletic leadership); an internship partnership with UNC Charlotte's Exercise Science Department.
(cid:127) Reach: open to all students, not just varsity.
(cid:127) [Source: Cannon Athletics — “Fit for Life”; Strength & Conditioning page]
Notes & Gaps
(cid:127) The current Head Athletic Trainer's name (post-2024, after Holly Pente moved to Assistant AD) was not
confirmed in this pass; Hayley Goldman is a confirmed current certified AT.
(cid:127) The total number of full-time ATs under the Novant partnership was not stated precisely.
Source List
(cid:127) Cannon Athletics — Athletic Training (Novant partnership; Dr. Edwards & Dr. Kirby) —
https://www.cannonschool.org/athletics/athletic-training
(cid:127) Cannon Athletics — “Fit for Life” (Powell philosophy; block system) — https://athletics.cannonschool.org/fit-for-life
(cid:127) Cannon Athletics — Strength & Conditioning — https://www.cannonschool.org/athletics/strength-conditioning-program
(cid:127) Cannon Athletics — Home/staff (Pente, Goldman, Powell, Hundley) — https://www.cannonschool.org/athletics
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 2


---

## Sports Offered

*Source file: `Cannon - Sports - Sports Offered.pdf`*

CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
Sports Offered at Cannon School
Research Area — Complete catalog of interscholastic sports and teams
Cannon offers 13 sports (21 varsity programs counting boys'/girls' separately). Full enumeration below, reconciled to the
school's catalog.
AT A GLANCE
Sports offered 13 sports: Baseball, Basketball, Cross Country, Football, Golf, Lacrosse,
Soccer, Softball, Swimming, Tennis, Track & Field, Volleyball, Wrestling.
Total programs Counting boys' and girls' editions separately, 21 varsity programs across
those 13 sports.
Levels Most sports field Middle School, JV, and Varsity teams.
State association NCISAA (North Carolina Independent Schools Athletic Association).
Conference CISAA (Charlotte Independent School Athletic Association).
Overview
Cannon School is an independent, co-educational, junior-kindergarten-through-12th-grade
college-preparatory school in Concord, North Carolina, just northeast of Charlotte. Its athletics program
competes in the NCISAA for state championships and in the CISAA for conference play. The program is
organized around three stated pillars: “Leading with Purpose, Building Together, and Growing Relentlessly.”
[Sources: Cannon School Athletics (athletics.cannonschool.org); MaxPreps Cannon Cougars page]
Complete List of Sports
Cannon sponsors 13 distinct sports. Counting boys' and girls' programs separately, as below, yields 21
varsity programs. Each is offered at the varsity level; most also field JV and Middle School (often split into
“Maroon” and “Gold”) teams. [Sources: MaxPreps Cannon Cougars sport index; cannonschool.org Team
Pages]
# Sport Program Season
1 Baseball Boys Spring
2 Basketball Boys Winter
3 Basketball Girls Winter
4 Cross Country Boys Fall
5 Cross Country Girls Fall
6 Football Boys Fall
7 Golf Boys Spring
8 Golf Girls Fall
9 Lacrosse Boys Spring
10 Lacrosse Girls Spring
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 1
CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
# Sport Program Season
11 Soccer Boys Fall
12 Soccer Girls Spring
13 Softball Girls Spring
14 Swimming Boys Winter
15 Swimming Girls Winter
16 Tennis Boys Spring
17 Tennis Girls Fall
18 Track & Field Boys Spring
19 Track & Field Girls Spring
20 Volleyball Girls Fall
21 Wrestling Boys Winter
Cannon also fields cheerleading as a spirit program supporting football and basketball; whether it counts
toward an official sport tally was not specified by the school. [Source: MaxPreps Cannon Cougars]
Cannon Athletics Leadership Academy (CALA)
Beyond the teams themselves, Cannon runs a distinctive leadership program, the Cannon Athletics
Leadership Academy (CALA), powered by the Cannon Athletics Boosters (CAB). Built on pillars of
Leadership, Scholarship, Community, and Service, CALA completed a 39-student “soft launch” cohort and
accepted more than 90 student-athletes (classes of 2027–2030) into its first full-year cohort for 2026–27.
[Source: Cannon School News]
Notable Program Reputations
(cid:127) Girls Basketball — the program's flagship: four NCISAA 4A state championships in six years (2021, 2024,
2025, 2026). [Source: HighSchoolOT]
(cid:127) Boys Basketball — a Charlotte-area power with NCISAA state titles (2006, 2020, 2021) and four
consecutive CISAA Players of the Year. [Source: Cannon Men's Basketball]
(cid:127) Golf — both programs have won NCISAA state titles (boys 2015, girls 2014) and produced alumni who
reached professional golf tours. [Source: Cannon Athletics Hall of Fame]
(cid:127) Cross Country — the boys' 2001 state title was the program's first state championship in any sport.
[Source: Cannon Athletics Hall of Fame]
Notes & Gaps
(cid:127) The exact total team count across MS/JV/Varsity (the way some peer schools cite a single number) is not
published by Cannon as a single figure; the 13-sport / 21-program varsity catalog is firm.
(cid:127) Season placement of a few sports can shift year to year; the live team-pages menu is the best
confirmation.
Source List
(cid:127) Cannon School Athletics (official) — https://athletics.cannonschool.org/
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 2
CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
(cid:127) Cannon School — Athletics overview — https://www.cannonschool.org/athletics
(cid:127) Cannon School — Team Pages — https://www.cannonschool.org/athletics/team-pages
(cid:127) MaxPreps — Cannon Cougars — https://www.maxpreps.com/nc/concord/cannon-cougars/
(cid:127) Cannon School News (CALA) — https://www.cannonschool.org/cannon-school-news
(cid:127) Cannon Athletics Hall of Fame — https://alumni.cannonschool.org/page/hall-of-fame
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 3


---

## Top 100 Recruiting Rankings

*Source file: `Cannon - Sports - Top 100 Recruiting Rankings.pdf`*

CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
State & National Recruiting Rankings
Research Area — Top recruits in both boys' and girls' basketball
Anchored by five-star McDonald's All-American Jaden Bradley and McDonald's All-American Reigan Richardson; a genuine
two-sided basketball recruiting pipeline.
AT A GLANCE
Boys marquee Jaden Bradley — five-star, No. 18 nationally (247Sports Composite 2022),
No. 3 PG.
Girls marquee Reigan Richardson — No. 34 national / No. 14 guard (espnW); McDonald's
All-American.
Current high-major Jakaila Gaskin holds Power 4 offers (Ohio State, Tennessee, Alabama,
Auburn, Louisville, Miami) as an underclassman.
Both programs Cannon's recruiting strength spans BOTH boys and girls basketball.
Boys Basketball
Jaden Bradley's breakout came at Cannon, where as a sophomore he was the 2020 North Carolina
Gatorade Player of the Year and a MaxPreps national honoree. He ultimately ranked as a five-star recruit,
the No. 18 overall prospect in the 247Sports Composite for 2022, and the No. 3 point guard, and was a 2022
McDonald's All-American at IMG Academy. [Sources: 247Sports Composite; NBA.com]
(cid:127) Austin Swartz — unanimous CISAA Player of the Year; the fourth straight Cannon boys-basketball player
to win the award.
(cid:127) Sean Nix Jr. — 27.4 ppg in 2025–26; a current high-major-watch guard.
(cid:127) Jarell Eddie ('10) — nationally ranked (~No. 63 Rivals / No. 77 Scout) before Virginia Tech and the NBA.
(cid:127) D.J. Nix ('22) — ranked recruit who committed to Cornell.
(cid:127) [Sources: 247Sports; Cannon Men's Basketball; college rosters]
Girls Basketball — a Documented National Pipeline
Reigan Richardson (Class of 2021) transferred to Cannon from public Hickory Ridge, was ranked the No. 34
overall recruit nationally and No. 14 guard by espnW, became a McDonald's All-American and the 2020
Charlotte Observer State Player of the Year, and went on to Duke. Earlier Cannon great Krista Gross played
at North Carolina. [Sources: Duke athletics/espnW; Charlotte Observer]
(cid:127) Jakaila Gaskin — a high-major recruit as an underclassman with offers from Ohio State, Tennessee,
Alabama, Auburn, Louisville, Miami (FL), Georgia, Florida, Georgia Tech, Ole Miss, Mississippi State,
Providence, Marquette, Rutgers, and more; 2026 HighSchoolOT All-State.
(cid:127) Madison Drayton — offers from Elon, N.C. A&T;, Western Carolina, and William & Mary.
(cid:127) Maya McCorkle ('25) — East Tennessee State signee; all-state.
(cid:127) Brooke Busby — offers from Yale, Charlotte, East Carolina.
(cid:127) [Sources: Charlotte Observer; Independent Tribune; HighSchoolOT All-State 2026]
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 1
CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
Other Sports
A 2015 boys' golf state champion (full surname not confirmed) was a three-time NCISAA All-State athlete
recruited to Vanderbilt; a 2014 girls' golf state champion (full surname not confirmed) was a four-time
All-State golfer recruited to Virginia. No current ranked recruits were confirmed in football, baseball, or other
sports in this pass. [Source: Cannon Athletics Hall of Fame]
Notes & Gaps
(cid:127) Exact composite national rankings shift over time for underclassmen (Gaskin, Drayton); cite a dated
snapshot if used on-air.
(cid:127) The three CISAA Players of the Year preceding Austin Swartz are referenced but not individually named.
Source List
(cid:127) 247Sports — Cannon School institution page —
https://247sports.com/college/cincinnati/Institution/Cannon-School-Concord-NC-3910/
(cid:127) 247Sports Composite / FanBuzz — Jaden Bradley ranking — https://fanbuzz.com/college-basketball/jaden-bradley-recruiting/
(cid:127) NBA.com — Jaden Bradley draft profile — https://www.nba.com/draft/2026/prospects/jaden-bradley
(cid:127) Duke Athletics / espnW — Reigan Richardson — https://goduke.com/sports/womens-basketball/roster/reigan-richardson/19442
(cid:127) Cannon Men's Basketball — https://x.com/cannonmbb
(cid:127) HighSchoolOT — 2026 All-State Girls Basketball —
https://www.highschoolot.com/story/the-2026-highschoolot-all-state-girls-basketball-team/22367273/
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 2


---

## Varsity Roster Cross-Reference 2026

*Source file: `Cannon - Sports - Varsity Roster Cross-Reference 2026.md`*

# Cannon School — Sports — Varsity Roster Cross-Reference (2026)

> **Provenance:** Research record written by Claude Code on 2026-11-08 during `/plan
> cannoncommits` (pass 1, six target sports) and extended the same day for `cannoncommits2`
> (pass 2, every other varsity sport). It documents *how* the College Pipeline roster was
> rebuilt and *what was checked and found empty*, so a later pass does not redo the same
> work. The athlete-level results live in `Cannon - Sports - College Commitments
> 2024-2026.md`; this file is the method and the nulls. It is provenance for the pipeline
> card, not a card of its own (`src/lib/metrics.ts` folds it onto the research dossier).
>
> **Names policy:** only athletes with a documented college commitment, and the leads ruled
> out, are named here. Current students without a commitment are recorded as counts.

## Scope

**Pass 1** took the six highest-profile recruiting sports — football, boys basketball, girls
basketball, baseball, soccer (both) and volleyball — plus swimming, and gave every other
sport one grouped search. It found eight athletes.

**Pass 2** covered the rest: boys and girls lacrosse, girls soccer (which pass 1 could not
retrieve), boys and girls tennis, cross country, golf and wrestling, plus a statewide
tracker sweep over every sport. It found nine more, eight of them in lacrosse. That is why
the `/athlete-commits` skill now covers every varsity sport the school fields.

## Step 1 — the school's own rosters (read 2026-11-08)

`https://athletics.cannonschool.org/teams/team-details/~athletics-team-id/<id>` is a
Finalsite page that server-renders the roster (name + class year) — **no JS needed, curl
works**. The `/athletics-news` page is an Instagram embed with no article text. Team ids:
football 199 · boys basketball 156 · girls basketball 153 · baseball 192 · boys soccer 151 ·
girls soccer 174 · volleyball 181 · swimming 164 · boys lacrosse 173 · girls lacrosse 197 ·
softball 167 · cross country 137 · wrestling 155 · track 165 · boys golf 176 · girls golf 139
· boys tennis 168 · girls tennis 136 · cheer 236/227.

Rosters posted for 2026-27 as of 2026-11-08: football (44), boys soccer (26), girls
basketball (15), volleyball (15), swimming (21), cross country (21), girls tennis (9),
girls golf (8), fall cheer (15). **Winter and spring teams not yet in season show "No
players were found for this team"**, and the roster is cleared between seasons, so last
season's seniors are **not** retrievable here; Wayback has no snapshot of any team page.

## Step 2 — MaxPreps rosters by season

`https://www.maxpreps.com/nc/concord/cannon-cougars/<sport>/<yy-yy>/roster/` (football under
`cannon-cannon-concord-academy-cougars`) returns HTTP 200 to curl with a browser UA and
server-renders the table. The `?season=` query form silently returns the current season —
use the **path form**. Sport slugs that are not obvious: girls soccer `soccer/girls/spring`,
girls tennis `tennis/girls/fall`, girls golf `golf/girls/fall`, cross country
`cross-country`. `track-and-field` and `swimming` 404 in every season; golf and wrestling
pages exist with empty tables.

Pulled: basketball 23-24, 24-25, 25-26, 26-27; girls basketball 25-26; football 25-26,
26-27; baseball 25-26; boys soccer 25-26, 26-27; girls soccer 23-24, 24-25, 25-26;
volleyball 25-26, 26-27; boys lacrosse 23-24, 24-25 (empty), 25-26; girls lacrosse 23-24,
24-25, 25-26; softball 25-26; boys tennis 24-25, 25-26; girls tennis 24-25, 25-26; cross
country 24-25 (empty), 25-26.

Seniors found by class: **2024** — boys lacrosse 9, girls lacrosse 2, girls soccer 4,
boys basketball 4 (via 23-24); **2025** — boys lacrosse 0 (roster empty), girls lacrosse 4,
girls soccer 5, boys tennis 2, girls tennis 4, boys basketball 3; **2026** — football 22
(two files), boys basketball 3, girls basketball 1, baseball 5, boys soccer 11, volleyball
4, boys lacrosse 5, girls lacrosse 9, girls soccer 7, boys tennis 4, girls tennis 7, cross
country 3, softball 1.

## Step 3 — cross-reference sources, what each gave

| Source | Reachable | What it yielded |
|---|---|---|
| **HighSchoolOT recruiting trackers** (17, one per sport; hub `/story/recruiting-tracker-see-where-nc-s-high-school-athletes-are-committed-to-play/21296096/`) | curl, all 17 | Cannon hits in boys lacrosse (6), volleyball (3), girls basketball (2), boys basketball (1), boys tennis (1), girls lacrosse (1); none in baseball, softball, soccer, swimming, girls tennis, golf, wrestling. Found Morrow (Elon) and Wittgraefe's sport; the tennis and girls-lacrosse hits did not confirm |
| RealGM school page (college column per basketball player) | 403 to curl/WebFetch; **read in Chrome** | Swartz, Baker, Murash, Martin, Ingram, Henry, Claggett; blanks for all 2026 seniors |
| **LaxNumbers** team recruits page (`team_info.php?y=<yr>&t=12767&s=2`) | Cloudflare to curl; **read in Chrome** | 2024: Wilson, Frood, Maynor, W. Swartz, Falasca, Gibbons, Cassidy; 2025: Murphy; 2026: Q. Frood (fails graduate test); 2027 verbals: Higbea, Underwood, Bracksieck (unconfirmed) |
| On3 school page | 403 to curl; Chrome navigation not permitted | not used |
| SwimCloud team page | Cloudflare to curl; Chrome navigation not permitted | not used |
| 247Sports player pages | WebFetch OK | Sales (Hard Commit Ohio), A. Swartz (Natl 66 / NC 6), Galloway (N/A) |
| NC Football News commitment trackers | 2026 and 2027 OK; 2024 and 2025 URLs 404 | Trojan, Ravin (2026, D3); Sales, K. Davis (2027) |
| College roster pages (goheels, brownbears, bluehens, highpointpanthers, redstormsports, mitathletics, depauwtigers, skidmoreathletics, elonphoenix, hwsathletics, ecupirates, cofcsports, dartmouthsports, clemsontigers, hamilton, denison, catamountsports, hscathletics, generalssports, region10sports, queensathletics) | all 200 to curl | the confirmations and the three negatives (Barnhardt, Szilagyi, Q. Frood's last school) |
| Charlotte Observer via Yahoo | 200 | All-Observer lacrosse 2024-06-14 (Wilson, Frood, Falasca, W. Swartz commits); swimming preview 2026-11-03 (Cooler); girls basketball preview 2026-11-05 (Drayton, Busby) |
| SwimSwam / Swimming World | via search | Cooler → Villanova |
| PrepVolleyball school page | 200 | Arianna Lopez (2025) → Tampa only |
| TopDrawerSoccer team page | 200 | three profiles only (Cavitt '28 "Houston" unverified; Condon '26 none) |
| Prep Girls Hoops | 200 | Drayton "Coastal Carolina — Committed" |
| TennisRecruiting.net | via search | Szilagyi listed as "interest" in College of Charleston, no commitment |
| MileSplit NC, Junior Golf Scoreboard, Perfect Game / PBR | via search | no Cannon commit |
| Cannon news pages | 200 | no signing-day posts; the school announces commits on Instagram (@cannonathletics), not fetchable |

## Nulls — searched 2026-11-08, nothing found
- Class of 2026 football seniors other than Trojan and Ravin (20 names): none.
- Class of 2026 boys basketball (Brezeault, Sheir, Steinour; Dixon, King per RealGM): none.
- Class of 2026 girls basketball (1), baseball (5), boys soccer (11), volleyball (4), boys
 lacrosse (5), girls lacrosse (9 — Barnhardt unverified), girls soccer (7), boys tennis (4),
 girls tennis (7), cross country (3), softball (1): none confirmed.
- Class of 2025 girls lacrosse (4), girls soccer (5), boys tennis (2), girls tennis (4): none.
- Class of 2024 girls lacrosse (2), girls soccer (4), boys lacrosse other than the seven
 (Nelson, Jones, Carvallo): none.
- Class of 2027 girls basketball other than Busby and Drayton: Nakamura has an offer
 (Lees-McRae), not a commitment; four others none. Class of 2027 volleyball (3), boys soccer
 (6): none.
- JaKaila Gaskin ('28): no commitment; ESPN No. 28 nationally per the Observer 2026-11-05
 (the card still cites Prep Girls Hoops No. 30 — not changed by this pass).
- Charlotte Observer signing-day roundups for Nov. 2023, Feb./Apr. 2024, Nov. 2025, Feb.
 2026: not found in search.

## Unchecked (not a null)
- Track and field and swimming graduates 2024–25 beyond Kroll: no MaxPreps roster exists and
 SwimCloud is unreachable; swimming was covered by SwimSwam/Swimming World search only.
- Golf and wrestling: MaxPreps tables empty every season; HSOT trackers have no Cannon entry.
- Boys lacrosse Class of 2025 seniors other than Murphy: the 2024-25 MaxPreps roster is
 empty, so the class was covered by LaxNumbers and HSOT only.
- Instagram @cannonathletics signing posts.

## Leads ruled out
See *Excluded* in `Cannon - Sports - College Commitments 2024-2026.md` (Henry, Claggett,
Greer, Nakamura, Cavitt, Sean Nix, Q. Frood, Barnhardt, Szilagyi, the three 2027 lacrosse
verbals, and the two misattributed All-Observer commits).


---

## Wells Fargo Cup Standings 2020-2026

*Source file: `Cannon - Sports - Wells Fargo Cup Standings 2020-2026.md`*

# Cannon - Sports - Wells Fargo Cup Standings 2020-2026

## Method

Retrieved 2026-11-01 by the `/wells-fargo-cup` skill, for the planned Cannon Wells Fargo Cup card (plan `cannoncup`). Standings were fetched with curl from the NCISAA's own Wells Fargo Cup pages and parsed into 538 table rows across all six seasons, 511 of them placed; the other 27 are unplaced schools. Fall + winter + spring equals the published total on every row except the two already recorded in Providence Day's file: 2021–22 1A Victory Christian Center and 2021–22 2A Westminster Catawba Christian. Neither is in the 4A table Cannon's card shows. No figure here is an estimate.

**The shared ledger needed no correction.** `CUP_RECORDS` was compared against the official tables: all 132 NCISAA rows match on class, place, tie, splits and total, including Cannon's six. All 36 `CUP_DIVISION_LEADERS` rows match. All 102 official 4A rows are in the ledger. `current-champions/` still shows 2025–26, so no newer season has been published. The full ledger lives in `src/data/wellsFargoCup.ts`, and its row-level source file is `source-material/sports/providence-day/Providence Day - Sports - Wells Fargo Cup Standings 2020-2026.md`. Cannon's rows are repeated below.

Title and runner-up years come from the NCISAA's own results archive first, read for all 20 sports and all six seasons (120 pages), parsed by bracket column so a team's deepest round is read from the grid rather than from text order. Meet sports come from the NCISAA's team-score PDFs and official timing. HighSchoolOT's season roundups were used as a cross-check. Years are calendar years of the championship event, so a fall final in the 2023–24 season is 2023. No consolidated Cannon state title list was found, so nothing here rests on a school list.

**Corrections this pass found in the repo's Cannon data**, all checked against the sources below:

- **The 2025–26 "baseball" runner-up finish was softball.** The Winning Record card shows Baseball as RUNNER-UP, `swept 7–5, 9–5`, "Lost the D1 series to Covenant Day". The NCISAA softball bracket for 2025–26 prints "Game 1 CDS 7, Cannon 5" and "Game 2 CDS 9, Cannon 5", with #1 Covenant Day beating #2 Cannon. Cannon is not in the 2025–26 4A baseball bracket at all: that series was Charlotte Christian over Metrolina, in three games. The repo's June 2026 dossier flagged this series as "not confirmed by name", and the research note then filed it under baseball.
- **The `didNotWin` line carries the same error.** It says "baseball, in the D1 series (Covenant Day)". Charlotte Christian won baseball and Covenant Day won softball, per the bracket and HighSchoolOT's 2025–26 roundup.
- **Softball 2023–24 was a runner-up finish, not a blank.** The card has no softball row. #1 Cannon lost the series to #2 North Raleigh Christian after winning Game 1: 6–1, then 2–5 and 1–4.
- **The research note repeats the baseball error** at the win-loss table in `Cannon - Sports - Redesign Research 2026.md`, which feeds `.claude/docs/sports/cannon.md` and `src/content/sports/cannon.json`.

**Disagreements recorded, nothing changed:**

- **Volleyball 2023 final record.** HighSchoolOT's title story says the Cougars finished 23–2, and the card prints that. The NCISAA bracket's last Cannon cell reads 22–2, and it starts Cannon at 19–2. The story is specific about the two losses, so 23–2 stays. Either way the title is confirmed.

**Co-op football points.** The 2021 Division II football title was won by the Cannon and Concord Academy co-op, entered in the bracket as "Cannon - Concord Academy" and known locally as the Cabarrus Warriors. The Cup tables show the points being shared rather than credited to one school: in 2020–21 both Cannon's fall total (98.75) and Concord Academy's (63.75) end in .75, which is half of a 37.5 tied-semifinalist share (18.75), a fraction no single finish can produce. This is inferred from the arithmetic; the NCISAA does not state a co-op rule on its scoring page. Football is listed as a point source because the title is confirmed, and the source list claims nothing about how many points it carried.

**Reach limits.** `ncisaa.shotstat.com`, which hosts the NCISAA's golf scoreboards from 2022 on, did not resolve from this environment. Boys golf 2021 was read from the official PDF. For boys golf 2022–2026 and girls golf 2021–2025, champions are known only from press and HighSchoolOT's roundups, none naming Cannon, so a runner-up finish cannot be ruled out. Track team tables were read for 2021, 2025 and 2026 only. Cross country team tables were read for 2020, 2021, 2023 and 2024 only. Swimming was read for 2021–2025, not 2026. Wrestling was read for 2021–2023 only. Girls golf 2021–2022 champions were not read. A missing year here is therefore not evidence of no finish.

Seen 2027-01-01 (plan `cuprefresh`): the NCISAA moved its 2025–26 table to its own page, `past-champions-2025-2026/`, and `current-champions/` now shows the unfinished 2026–27 season. The source link below is updated, and every 2025–26 row on the moved page still matches the ledger.

Sources:

- 2025–26 standings: https://www.ncisaa.org/recognition/wells-fargo-cup/past-champions-2025-2026/
- 2024–25 standings: https://www.ncisaa.org/recognition/wells-fargo-cup/past-champions-2024-2025/
- 2023–24 standings: https://www.ncisaa.org/recognition/wells-fargo-cup/pastchampions2023-2024/
- 2022–23 standings: https://www.ncisaa.org/recognition/wells-fargo-cup/past-champions/past-champions-2022-2023/
- 2021–22 standings: https://www.ncisaa.org/recognition/wells-fargo-cup/past-champions/past-champions-2021-2022/
- 2020–21 standings: https://www.ncisaa.org/recognition/wells-fargo-cup/past-champions/past-champions-2020-2021/
- Scoring and history: https://www.ncisaa.org/recognition/wells-fargo-cup/history/
- NCISAA sport list: https://www.ncisaa.org/sports/
- NCISAA results archive index: https://archives.ncisaa.org/ (per sport: `index.php?sport=<id>&years=<yyyy-yyyy>`; ids: baseball 1, cross country 2, boys golf 7, boys soccer 8, field hockey 9, football 8-man 10, girls tennis 11, volleyball 12, boys basketball 13, wrestling 14, swimming 15, boys tennis 16, girls soccer 17, boys lacrosse 18, girls lacrosse 19, girls golf 20, softball 21, track and field 22, girls basketball 23, football 11-man 31)
- Softball brackets: https://archives.ncisaa.org/index.php?sport=21&years=2025-2026 and the same URL for each season
- Baseball 2025–26 bracket: https://archives.ncisaa.org/index.php?sport=1&years=2025-2026
- Boys lacrosse brackets: https://archives.ncisaa.org/index.php?sport=18&years=2021-2022 and the same URL for each season
- Girls basketball brackets: https://archives.ncisaa.org/index.php?sport=23&years=2020-2021 and the same URL for each season
- Boys basketball 2020–21 bracket: https://archives.ncisaa.org/index.php?sport=13&years=2020-2021
- Volleyball brackets: https://archives.ncisaa.org/index.php?sport=12&years=2020-2021 and the same URL for each season
- Football 2021–22 bracket: https://archives.ncisaa.org/index.php?sport=31&years=2021-2022
- 2021 boys golf 4A team results, Cannon 291: https://admin.ncisaa.org/uploads/2021%20Boys%20Golf%20Championship%20Scores%20-%204A%20Team%20Results%20(1).pdf
- 2021 swimming Division I team scores: https://admin.ncisaa.org/uploads/ncisaa%20division%20i%20scores.pdf
- 2022 swimming Division I results: https://admin.ncisaa.org/uploads/SWIMMING/Div%201%20Final_Team_Ind.pdf
- 2023 swimming Division I team scores: https://admin.ncisaa.org/uploads/SWIMMING/2023/2023%20division%201%20Swim%20scores.pdf
- 2024 swimming Division I team scores: https://admin.ncisaa.org/uploads/SWIMMING/2024/2024%20NCISAA%20D1%20State%20Team%20Scores.pdf
- 2025 swimming Division I team scores: https://admin.ncisaa.org/uploads/SWIMMING/2025/division%201%20scores.pdf
- 2021 track Division I results: https://admin.ncisaa.org/uploads/NCISAA%20D1%20Results.pdf
- 2025 track Division I results: https://admin.ncisaa.org/uploads/Docs/NCISAA%20D1%20Final%20Results.pdf
- 2026 track official results: http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_Division_1_Track_and_Field_Championships/
- 2020 cross country official timing: http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_XC_Championships_2020/
- 2021 cross country official timing: http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_XC_Championships_2021/
- 2023 cross country official timing: http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_Cross_Country_Championships_2023/
- 2024 cross country official timing: http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_XC_Championships_2024/
- 2023 wrestling team scores, Cannon 11th: https://admin.ncisaa.org/uploads/Docs/Wrestling%20Team%20scores-2023.pdf
- 2025–26 NCISAA champions by sport: https://www.highschoolot.com/story/the-2025-26-ncisaa-team-state-champions-in-every-sport/22322092/
- 2024–25 NCISAA champions by sport: https://www.highschoolot.com/story/the-2024-25-ncisaa-team-state-champions-in-every-sport/22016545/
- 2023–24 NCISAA champions by sport: https://www.highschoolot.com/story/the-2023-24-ncisaa-team-state-champions-in-every-sport/21461689/
- 2023 volleyball title, 23–2: https://www.highschoolot.com/story/cannon-school-dethrones-north-raleigh-christian-in-ncisaa-4a-volleyball-title-ends-8-year-reign/21144814/
- 2022 volleyball final: https://highschoolot.com/nrca-wins-8th-straight-volleyball-state-championship-takes-down-cannon/20545055
- 2021 boys basketball repeat title: https://news.yahoo.com/repeat-cannon-school-beats-carmel-231728353.html
- 2021 Division II football, co-op and final score (Cannon Magazine, Winter/Spring 2022): https://issuu.com/cannonschool/docs/cannonmag_winterspring_2022issuurev/26
- 2021 Division II football, 34–31 on 11/19/2021 (MaxPreps): https://www.maxpreps.com/nc/concord/cannon-cannon-concord-academy-cougars/football/schedule/all-time

### Re-verification 2026-12-06 (plan consistency7, implement)

- http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_Division_1_Track_and_Field_Championships/
 (curl, HTTP 200; "NCISAA Division 1 Track and Field Championships Lewisvile, NC 5/15/2026 -
 5/16/2026"), "Female Teams": "1 Durham Academy DAU 123", "2 Cannon CAN 112", "3 Charlotte Country
 Day CCDS 104". Girls track is Cannon's runner-up finish of 2025–26; the Winning Record card gains a
 Girls Track & Field row (user ruling, CAN-W6). The same page's "Male Teams" shows "2 Cary Academy
 87" and "2 Charlotte Christian 87", tied for second.

## Wells Fargo Cup results for Cannon

All six seasons are NCISAA 4A. Copied from the official tables and identical to `CUP_RECORDS`.

| Season | Place | Fall | Winter | Spring | Total | Winner | Points behind 1st |
|---|---|---|---|---|---|---|---|
| 2020–21 | 4 | 98.75 | 190 | 175 | 463.75 | Providence Day 670 | 206.25 |
| 2021–22 | 5 | 85 | 140 | 192.5 | 417.5 | Charlotte Country Day 682.5 | 265 |
| 2022–23 | 5 | 115 | 107.5 | 167.5 | 390 | Providence Day 782.5 | 392.5 |
| 2023–24 | 4 | 115 | 112.5 | 142.5 | 370 | Providence Day 757.5 | 387.5 |
| 2024–25 | 5 | 60 | 117.5 | 202.5 | 380 | Providence Day 650 | 270 |
| 2025–26 | 5 | 80 | 97.5 | 230 | 407.5 | Providence Day 692.5 | 285 |

Cannon has not won the Cup in these six seasons and has not finished in the top three. Its best finish is 4th, in 2020–21 and 2023–24. Its highest score, 463.75, came in 2020–21, and it has scored more than 400 only twice since, never catching Durham Academy for 4th in the last two seasons.

## Wells Fargo Cup point sources for Cannon

Every title or runner-up year here is confirmed by the NCISAA source named beside it. "Bracket" means the NCISAA archive page for that sport and season.

| Sport | Gender | Term | State titles | Runner-up | Evidence |
|---|---|---|---|---|---|
| Basketball | Girls | Winter | 2021, 2024, 2025, 2026 | 2023 | Bracket for all five; 2021 over North Raleigh Christian, 2024 and 2026 over Providence Day, 2025 over Wesleyan Christian; 2023 lost to Rabun Gap |
| Lacrosse | Boys | Spring | 2022, 2023, 2024 | — | Bracket for all three; 2022 over Christ School, 2023 and 2024 over Providence Day; 2024 also in HighSchoolOT's roundup |
| Softball | Girls | Spring | 2023 | 2021, 2022, 2024, 2026 | Bracket game lines for all five: 2023 beat Charlotte Christian 10–4, 3–1; 2021 lost to Charlotte Christian 1–8, 8–7, 3–13; 2022 lost to Charlotte Christian 4–3, 0–8, 0–10; 2024 lost to North Raleigh Christian 6–1, 2–5, 1–4; 2026 lost to Covenant Day 5–7, 5–9 |
| Volleyball | Girls | Fall | 2023 | 2020, 2022 | Bracket for all three; 2023 over North Raleigh Christian 3–0; 2020 and 2022 lost to North Raleigh Christian |
| Basketball | Boys | Winter | 2021 | — | Bracket, 94–85 over Carmel Christian; the Observer's "It's a repeat" story |
| Golf | Boys | Spring | 2021 | — | NCISAA 4A team results, Cannon 291, North Raleigh Christian 294, Charlotte Latin 295 |
| Football (11-man) | Boys | Fall | 2021 | — | Bracket, Division II, Cannon - Concord Academy finishing 10–2; 34–31 over Harrells Christian per MaxPreps and Cannon Magazine |

**The list rule:** a sport is listed with at least one title or at least two runner-up years, the same bar as Providence Day's, Charlotte Latin's and Charlotte Country Day's lists.

Confirmed but left off, one runner-up year: girls track 2026 (official results: Durham Academy 123, Cannon 112, Charlotte Country Day 104).

Other team finishes read, none in the top two: girls track 4th in 2021 and 9th in 2025; boys track 13th, 14th and 13th in 2021, 2025 and 2026; boys swimming 5th, 3rd, 7th, 6th and 6th in 2021–2025; girls swimming 7th, 9th, 7th, 9th and 11th in 2021–2025; girls cross country 10th, 11th, 7th and 10th in 2020, 2021, 2023 and 2024; boys cross country 11th, 10th and 15th in 2021, 2023 and 2024; wrestling 3rd, 6th and 11th in 2021–2023; girls golf 4th in 2020.

## Wells Fargo Cup state-title context

Within the six Cup seasons the brackets give Cannon these titles by season: 2020–21 girls basketball, boys basketball, boys golf; 2021–22 football (Division II co-op), boys lacrosse; 2022–23 boys lacrosse, softball; 2023–24 volleyball, girls basketball, boys lacrosse; 2024–25 girls basketball; 2025–26 girls basketball. That is 12 in six seasons. The Winning Record card's three seasons hold against this list apart from the softball and baseball corrections in the Method section. Boys basketball's 2020 title, named in the repo's dossier, falls in 2019–20, before these tables begin.


---

## Win-Loss Records

*Source file: `Cannon - Sports - Win-Loss Records.pdf`*

CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
Team Win-Loss Records — Recent Seasons
Research Area — Top 5 sports, both genders where applicable
Covers Cannon's top 5 sports: Girls Basketball, Boys Basketball, Football, Golf (B&G;), and Cross Country/Track (B&G;).
AT A GLANCE
Top 5 sports Girls Basketball, Boys Basketball, Football, Golf (Boys & Girls), and Cross
Country/Track & Field (Boys & Girls) — selected by championship history
and recent prominence.
Girls Basketball Four NCISAA 4A titles in six years (2021, 2024–2026); routinely dominant
scores.
Boys Basketball 2025–26: beat two CISAA rivals (72–71, 87–71) before a state quarterfinal
exit.
Golf Both programs have won NCISAA state titles (boys 2015, girls 2014).
Cross Country Boys won Cannon's first-ever state title in any sport (2001).
How to Read This Document
Per the standard workflow, this document covers Cannon's top 5 sports by championship history and recent
prominence, with both boys' and girls' programs included wherever both exist and data is available. Records
were assembled from MaxPreps game logs, NCISAA brackets, the Cannon Athletics Hall of Fame, and
North Carolina sports media.
1. Girls Basketball — The Dynasty
(cid:127) 2020–21: NCISAA 4A STATE CHAMPION — the program's first title, led by senior Reigan Richardson
(McDonald's All-American), 24 pts in the final vs North Raleigh Christian.
(cid:127) 2023–24: NCISAA 4A STATE CHAMPION — 23 wins, 8–0 in CISAA play.
(cid:127) 2024–25: NCISAA 4A STATE CHAMPION — defeated Wesleyan Christian Academy 71–55; in-season
wins of 75–10 (a CISAA rival), 80–52 (Forsyth Country Day), 55–45 (Rabun Gap).
(cid:127) 2025–26: NCISAA 4A STATE CHAMPION — fourth title in six years; entered the season ranked No. 1 in
the Charlotte Observer Sweet 16.
(cid:127) [Sources: MaxPreps Cannon girls basketball; HighSchoolOT; Charlotte Observer]
2. Boys Basketball
The 2025–26 team was a CISAA contender before a state-tournament exit:
Opponent Result Note
vs Covenant Day W 74–62 Feb 10, 2026.
@ CISAA rival W 87–71 Feb 12/13, 2026.
vs Charlotte Country Day W 80–55 Feb 17, 2026 — NCISAA 4A first round.
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 1
CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
Opponent Result Note
@ Carmel Christian L 66–84 Feb 20/21, 2026 — NCISAA 4A state quarterfinal.
Junior guard Sean Nix Jr. led the team at 27.4 points per game. The program has won CISAA conference titles in 2020, 2021, 2023,
and 2024, and four consecutive players have won CISAA Player of the Year (most recently Austin Swartz, unanimous). [Sources:
MaxPreps Cannon boys basketball; Cannon Men's Basketball]
3. Football
(cid:127) 2025 wins: Charlotte Latin 40–21; Christ School 35–0; Metrolina Christian 31–0.
(cid:127) 2025 losses: a 21–56 loss to Rabun Gap-Nacoochee and a 7–41 loss to a top CISAA opponent.
(cid:127) Leading rusher: Marcus Sales (1,131 yards). The Cougars competed in the NCISAA 11-Man Division I
playoffs.
(cid:127) [Source: MaxPreps Cannon (Cannon/Concord Academy) football]
4. Golf — Boys & Girls
Boys: won the NCISAA Boys' State Golf Championship in 2015; that team's standout set Cannon's 18- and
9-hole school records, was a three-time NCISAA All-State athlete, and went on to play at Vanderbilt (Arnold
Palmer Cup, All-SEC) before turning pro on the Korn Ferry and Mackenzie Tours (full surname not
confirmed in this pass — see Notes & Gaps). Girls: won the NCISAA state title in 2014; that team's standout
was a four-time NCISAA All-State golfer, an individual State Medalist, and a Charlotte Observer Player of
the Year who went on to the University of Virginia and an All-ACC season (full surname not confirmed —
see Notes & Gaps). [Source: Cannon Athletics Hall of Fame, 2020 inductees]
5. Cross Country & Track & Field — Boys & Girls
Cross Country: the boys' 2001 NCISAA state title was Cannon's first state championship in any sport,
under a coach who also built the Cannon Cross Country Invitational into a 20-year program fixture. Track &
Field: a Cannon distance runner set program records in the 800m, 1600m, 3200m, the 4x800m relay, and
the cross country course record, and was a 2016 800m State Champion before running at the University of
Michigan (2020 NCAA Division I Cross Country Championships). Track scoring is by meet placement rather
than a traditional win-loss record. [Source: Cannon Athletics Hall of Fame]
Notes & Gaps
(cid:127) Full surnames for the 2015 boys' golf and 2014 girls' golf Hall of Fame honorees were not confirmed in this
research pass (the school's alumni page displays them via an image-click interface not captured in text
search); confirm directly with Cannon Athletics before stating on-air.
(cid:127) Exact season win-loss totals (e.g., a specific “X–Y” record) for golf and cross country/track were not
confirmed; MaxPreps' per-sport season pages are the recommended follow-up.
(cid:127) Per the standing rule, opponent names that would reference another researched school have been
generalized; scores and outcomes are preserved. Other opponents are named directly.
Source List
(cid:127) MaxPreps — Cannon girls basketball — https://www.maxpreps.com/nc/concord/cannon-cougars/basketball/girls/
(cid:127) MaxPreps — Cannon boys basketball — https://www.maxpreps.com/nc/concord/cannon-cougars/basketball/
(cid:127) MaxPreps — Cannon football — https://www.maxpreps.com/nc/concord/cannon-cannon-concord-academy-cougars/football/
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 2
CANNON SCHOOL COUGARS — ATHLETICS RESEARCH DOSSIER Concord, NC
(cid:127) HighSchoolOT — Cannon third straight girls basketball title — https://www.highschoolot.com/ncisaa/17383573/
(cid:127) Cannon Athletics Hall of Fame — 2020 Inductees (golf, cross country, track) —
https://alumni.cannonschool.org/page/hall-of-fame-2020-inductees
(cid:127) Cannon Men's Basketball (CISAA POY streak) — https://x.com/cannonmbb
Compiled June 17, 2026. Sources cited inline and listed at end of each document. Page 3


---

## Sources referenced across these documents

- http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_Cross_Country_Championships_2023/
- http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_Division_1_Track_and_Field_Championships/
- http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_XC_Championships_2020/
- http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_XC_Championships_2021/
- http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_XC_Championships_2024/
- https://247sports.com/college/cincinnati/Institution/Cannon-School-Concord-NC-3910/
- https://247sports.com/college/cornell/Sport/Basketball/AllTimeRecruits/
- https://247sports.com/player/austin-swartz-46133263/
- https://247sports.com/player/hayes-galloway-46118002/
- https://247sports.com/player/marcus-sales-jr-46150750/
- https://247sports.com/player/sean-birmingham-46137506/
- https://247sports.com/season/<year>-basketball/compositerecruitrankings/?InstitutionGroup=HighSchool&State=NC
- https://247sports.com/season/<year>-basketball/recruitrankings/?InstitutionGroup=HighSchool&State=NC
- https://247sports.com/season/<year>-football/compositerecruitrankings/?InstitutionGroup=HighSchool&State=NC
- https://247sports.com/season/<year>-football/recruitrankings/?InstitutionGroup=HighSchool&State=NC
- https://247sports.com/season/<year>-womens-basketball/compositerecruitrankings/?InstitutionGroup=HighSchool&State=NC
- https://247sports.com/season/<year>-womens-basketball/recruitrankings/?InstitutionGroup=HighSchool&State=NC
- https://admin.ncisaa.org/uploads/2021%20Boys%20Golf%20Championship%20Scores%20-%204A%20Team%20Results%20(1
- https://admin.ncisaa.org/uploads/Docs/NCISAA%20D1%20Final%20Results.pdf
- https://admin.ncisaa.org/uploads/Docs/Wrestling%20Team%20scores-2023.pdf
- https://admin.ncisaa.org/uploads/NCISAA%20D1%20Results.pdf
- https://admin.ncisaa.org/uploads/SWIMMING/2023/2023%20division%201%20Swim%20scores.pdf
- https://admin.ncisaa.org/uploads/SWIMMING/2024/2024%20NCISAA%20D1%20State%20Team%20Scores.pdf
- https://admin.ncisaa.org/uploads/SWIMMING/2025/division%201%20scores.pdf
- https://admin.ncisaa.org/uploads/SWIMMING/Div%201%20Final_Team_Ind.pdf
- https://admin.ncisaa.org/uploads/ncisaa%20division%20i%20scores.pdf
- https://alumni.cannonschool.org/page/hall-of-fame
- https://alumni.cannonschool.org/page/hall-of-fame-2020-inductees
- https://archives.ncisaa.org/
- https://archives.ncisaa.org/index.php?sport=1&years=2025-2026
- https://archives.ncisaa.org/index.php?sport=12&years=2020-2021
- https://archives.ncisaa.org/index.php?sport=13&years=2020-2021
- https://archives.ncisaa.org/index.php?sport=18&years=2021-2022
- https://archives.ncisaa.org/index.php?sport=21&years=2025-2026
- https://archives.ncisaa.org/index.php?sport=23&years=2020-2021
- https://archives.ncisaa.org/index.php?sport=31&years=2021-2022
- https://athletics.cannonschool.org/
- https://athletics.cannonschool.org/athletics-hall-of-fame
- https://athletics.cannonschool.org/facilities
- https://athletics.cannonschool.org/fit-for-life
- https://athletics.cannonschool.org/teams/team-details/~athletics-team-id/199
- https://athletics.cannonschool.org/teams/team-details/~athletics-team-id/<id>`
- https://athletics.cannonschool.org/teams/teams-list
- https://athletics.cannonschool.org/training/athletic-training
- https://athletics.hamilton.edu/sports/mens-basketball/roster/max-murash/8033
- https://basketball.realgm.com/highschool/teams/11518/Cannon-School
- https://blog.rallyfuel.com/north-carolina-nil-laws/
- https://bluehens.com/news/2024/10/30/mens-lacrosse-mens-lacrosse-welcomes-2025-newcomers
- https://bluehens.com/sports/mens-lacrosse/roster/ben-maynor/30488
- https://brownbears.com/news/2024/10/31/mens-lacrosse-announces-class-of-2028
- https://brownbears.com/sports/mens-lacrosse/roster/cole-frood/23961
- https://ca.sports.yahoo.com/news/meet-observer-lacrosse-teams-best-100000191.html
- https://catamountsports.com/sports/mens-basketball/roster
- https://charlottesocceracademy.com/commitments-and-alumni/
- https://clemsontigers.com/sports/football/roster/player/hayes-galloway
- https://cofcsports.com/sports/mens-tennis/roster/2025-26
- https://dartmouthsports.com/sports/mens-lacrosse/roster
- https://denisonbigred.com/sports/mens-basketball/roster
- https://depauwtigers.com/sports/mens-lacrosse/roster
- https://ecupirates.com/sports/mens-basketball/roster/jake-baker/13882
- https://ecupirates.com/sports/womens-lacrosse/roster/2027
- https://en.wikipedia.org/wiki/Austin_Cindric
- https://en.wikipedia.org/wiki/Jaden_Bradley
- https://en.wikipedia.org/wiki/Jarell_Eddie
- https://en.wikipedia.org/wiki/Vicky_Bruce
- https://fan.hudl.com/usa/nc/concord/organization/20702/cannon-high-school
- https://fanbuzz.com/college-basketball/jaden-bradley-recruiting/
- https://gamecocksonline.com/sports/football/roster/player/mitch-jeter/
- https://generalssports.com/sports/football/roster/2026
- https://goduke.com/sports/womens-basketball/roster/reigan-richardson/19442
- https://goheels.com/sports/football/roster/hayes-galloway/25647
- https://goheels.com/sports/mens-lacrosse/roster/brevin-wilson/27452
- https://guhoyas.com/news/2026/12/14/georgetown-football-signs-22-national-letters-of-intent.aspx
- https://highpointpanthers.com/sports/mens-lacrosse/roster/will-swartz/11872
- https://highschoolot.com/nrca-wins-8th-straight-volleyball-state-championship-takes-down-cannon/20545055
- https://hscathletics.com/sports/football/roster/2026
- https://hwsathletics.com/sports/womens-volleyball/roster
- https://hwsathletics.com/sports/womens-volleyball/roster/2025
- https://independenttribune.com/sports/
- https://issuu.com/cannonschool/docs/cannonmag_winterspring_2022issuurev/26
- https://mitathletics.com/sports/mens-lacrosse/roster/liam-gibbons/14277
- https://nc.milesplit.com/teams/7291/roster
- https://ncfootballnews.com/2026-north-carolina-high-school-football-college-commits/
- https://ncfootballnews.com/2027-north-carolina-high-school-football-college-commits/
- https://ncfootballnews.com/nc-recruiting-buzz-james-madison-ohio-land-commitments-from-2027-north-carolina-standouts/
- https://news.yahoo.com/repeat-cannon-school-beats-carmel-231728353.html
- https://prepgirlshoops.com/player/brooke-busby/
- https://prepgirlshoops.com/player/jakaila-gaskin/
- https://prepgirlshoops.com/player/madison-drayton/
- https://prepvolleyball.com/high-school-volleyball-details/women/cannon-school/hsid-14150
- https://redstormsports.com/sports/mens-lacrosse/roster/quinn-falasca/5856
- https://region10sports.com/sports/mbkb/2025-26/players/evaningram9qi6
- https://resources.finalsite.net/images/f_auto,q_auto/v1759885235/cannonschoolorg/xremb7jwvaylkgwac44v/Randy_Marion_Field.jpg
- https://resources.finalsite.net/images/f_auto,q_auto/v1759953848/cannonschoolorg/ls0bfkkto4lbxe3jpqis/andrews_primary.jpg
- https://resources.finalsite.net/images/f_auto,q_auto/v1760021841/cannonschoolorg/u614hckg6xdg497j1cfz/BOSWELL_final_PRIMARY.jpg
- https://rolltide.com/sports/mens-basketball/roster/jaden-bradley/8257
- https://skidmoreathletics.com/sports/mens-lacrosse/roster
- https://sports.yahoo.com/articles/best-high-school-swimmers-charlotte-100000360.html
- https://sports.yahoo.com/articles/everything-know-charlotte-area-girls-100000255.html
- https://sports.yahoo.com/articles/where-charlotte-area-high-school-103000087.html
- https://sports.yahoo.com/college-football/articles/where-charlotte-area-football-players-100000248.html
- https://sports.yahoo.com/national-signing-day-where-charlotte-111500448.html
- https://swimswam.com/junior-nationals-qualifier-tripp-cooler-sends-verbal-to-villanova-for-fall-2027/
- https://tampaspartans.com/sports/wvball/2025-26/releases/20250903oc9u83
- https://team91charlotte.substack.com/p/team-91-lacrosse-player-spotlight-9bb
- https://team91charlotte.substack.com/p/the-scoop-our-guys
- https://team91charlotte.substack.com/p/the-scoop-the-commitments
- https://trackxcportal.com/commitments
- https://wgmdesign.com/cannon-school-fieldhouse-stadium/
- https://www.basketball-reference.com/players/e/eddieja01.html
- https://www.cannonschool.org/about/history
- https://www.cannonschool.org/athletics
- https://www.cannonschool.org/athletics/athletic-training
- https://www.cannonschool.org/athletics/facilities
- https://www.cannonschool.org/athletics/strength-conditioning-program
- https://www.cannonschool.org/athletics/team-pages
- https://www.cannonschool.org/athletics/team-pages/team-details/~athletics-team-id/153
- https://www.cannonschool.org/cannon-school-news
- https://www.cannonschool.org/kelvin-drakeford
- https://www.cannonschool.org/kelvin-drakeford:
- https://www.cannonschool.org/news-and-stories/in-the-news-details/~board/cannon-news-cougar-news-internal-sources/post/qa-with-coach-jim-baker-on-500-wins
- https://www.cannonschool.org/news-and-stories/in-the-news-details/~board/cannon-news-cougar-news-internal-sources/post/qa-with-coach-jim-baker-on-500-wins:
- https://www.cannonschool.org/news-and-stories/in-the-news-details/~board/cannon-news-cougar-news-internal-sources/post/seven-cannon-seniors-celebrate-fall-signing-day
- https://www.cannonschool.org/support-cannon/a-flourishing-future
- https://www.cannonschool.org/support-cannon/capital-giving
- https://www.elonphoenix.com/sports/womens-basketball/roster
- https://www.espn.com/college-sports/basketball/recruiting/player/_/id/255025/austin-swartz
- https://www.highschoolot.com/ncisaa/17383573/
- https://www.highschoolot.com/story/cannon-school-claims-ncisaa-d1-boys-lacrosse-title-over-providence-day/21456320/
- https://www.highschoolot.com/story/cannon-school-dethrones-north-raleigh-christian-in-ncisaa-4a-volleyball-title-ends-8-year-reign/21144814/
- https://www.highschoolot.com/story/cannon-school-girls-basketball-wins-ncisaa-state-championship-against-providence-day/22329610/
- https://www.highschoolot.com/story/cannon-school-goes-back-to-back-in-ncisaa-4a-girls-basketball-fends-off-wesleyan-christian/21873856/
- https://www.highschoolot.com/story/cannon-school-guard-austin-swartz-commits-to-miami/21035500/
- https://www.highschoolot.com/story/cannon-school-takes-ncisaa-4a-girls-basketball-title-over-providence-day/21299705/
- https://www.highschoolot.com/story/hsot-girls-basketball-statewide-rankings-nc/22236781/
- https://www.highschoolot.com/story/north-carolina-high-school-boys-basketball-recruiting-tracker/21206000/
- https://www.highschoolot.com/story/north-carolina-high-school-boys-lacrosse-recruiting-tracker/21296821/
- https://www.highschoolot.com/story/north-carolina-high-school-boys-tennis-recruiting-tracker/21296816/
- https://www.highschoolot.com/story/north-carolina-high-school-girls-basketball-recruiting-tracker/21206037/
- https://www.highschoolot.com/story/north-carolina-high-school-girls-lacrosse-recruiting-tracker/21296823/
- https://www.highschoolot.com/story/north-carolina-high-school-volleyball-recruiting-tracker/21031942/
- https://www.highschoolot.com/story/private-schools-in-ncisaa-adopt-nil-policy-for-next-school-year/21265297/
- https://www.highschoolot.com/story/recruiting-tracker-see-where-nc-s-high-school-athletes-are-committed-to-play/21296096/
- https://www.highschoolot.com/story/state-board-of-education-bans-athlet
- https://www.highschoolot.com/story/the-2023-24-ncisaa-team-state-champions-in-every-sport/21461689/
- https://www.highschoolot.com/story/the-2024-25-ncisaa-team-state-champions-in-every-sport/22016545/
- https://www.highschoolot.com/story/the-2025-26-ncisaa-team-state-champions-in-every-sport/22322092/
- https://www.highschoolot.com/story/the-2026-highschoolot-all-state-girls-basketball-team/22367273/
- https://www.instagram.com/p/Ddhwz1vo3tJ/
- https://www.instagram.com/p/Df3Bd6jm91w/
- https://www.instagram.com/p/DfnECwXqw3c/
- https://www.instagram.com/p/DgdXSUDETmP/
- https://www.instagram.com/p/Dgpzj3Zxs8F/
- https://www.laxnumbers.com/recruits.php
- https://www.laxnumbers.com/team_info.php?y=2024&t=12767&s=2
- https://www.laxnumbers.com/team_info.php?y=2027&t=12767&s=2
- https://www.maxpreps.com/nc/concord/cannon-cannon-concord-academy-cougars/athletes/kingston-davis/?careerid=kfjfkcah7hpue
- https://www.maxpreps.com/nc/concord/cannon-cannon-concord-academy-cougars/football/
- https://www.maxpreps.com/nc/concord/cannon-cannon-concord-academy-cougars/football/schedule/all-time
- https://www.maxpreps.com/nc/concord/cannon-cougars/
- https://www.maxpreps.com/nc/concord/cannon-cougars/<sport>/<yy-yy>/roster/`
- https://www.maxpreps.com/nc/concord/cannon-cougars/basketball/
- https://www.maxpreps.com/nc/concord/cannon-cougars/basketball/girls/
- https://www.maxpreps.com/nc/concord/cannon-cougars/{volleyball,lacrosse,basketball,basketball/girls}/history/
- https://www.nba.com/draft/2026/prospects/jaden-bradley
- https://www.ncisaa.org/
- https://www.ncisaa.org/recognition/wells-fargo-cup/history/
- https://www.ncisaa.org/recognition/wells-fargo-cup/past-champions-2024-2025/
- https://www.ncisaa.org/recognition/wells-fargo-cup/past-champions-2025-2026/
- https://www.ncisaa.org/recognition/wells-fargo-cup/past-champions/past-champions-2020-2021/
- https://www.ncisaa.org/recognition/wells-fargo-cup/past-champions/past-champions-2021-2022/
- https://www.ncisaa.org/recognition/wells-fargo-cup/past-champions/past-champions-2022-2023/
- https://www.ncisaa.org/recognition/wells-fargo-cup/pastchampions2023-2024/
- https://www.ncisaa.org/sports/
- https://www.on3.com/nil/news/north-carolina-private-high-school-athletes-can-soon-begin-to
- https://www.perfectgame.org/College/CollegeCommitments.aspx
- https://www.pgatour.com/player/56762/will-gordon/bio
- https://www.stylelacrosse.com/commitments
- https://www.swimmingworldmagazine.com/news/villanova-lands-2027-verbal-pledge-from-breaststroker-tripp-cooler/
- https://x.com/KingstonDavis26
- https://x.com/cannonmbb
