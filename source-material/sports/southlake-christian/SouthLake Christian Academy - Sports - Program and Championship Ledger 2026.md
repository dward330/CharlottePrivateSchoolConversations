# SouthLake Christian Academy — Sports (Program and Championship Ledger 2026)

> **Provenance:** Compiled by Claude Code on 2026-12-27 during `/implement add-southlake-christian`
> (slice C, Sports). The school's own athletics pages were read in Chrome (the site answers
> curl with 403), one page at a time. The 2026–2027 Athletic Handbook was read from the PDF
> the school publishes. State results come from the NCISAA's own results archive, bracket by
> bracket, for every sport and every school year from 2015-16 to 2026-27. Season records come
> from MaxPreps, read in Chrome. This is the provenance file for the Sports Offered, Winning
> Record, Honors & Pro Alumni, Coaching and Facilities cards in
> `src/data/sportsPrograms/southlake-christian.ts`.
>
> **School:** SouthLake Christian Academy — **Eagles**, navy and gold. NCISAA **3A**; Metrolina
> Athletic Conference (MAC). 13820 Hagers Ferry Road, Huntersville, NC 28078.

## Sources

| Ref | URL | What it covers |
| --- | --- | --- |
| S1 | https://www.southlakechristian.org/athletics | Athletics home: mission paragraph, team list, athletic staff, ten news posts, NCISAA membership line |
| S2 | https://www.southlakechristian.org/athletics/our-teams | Teams by season (fall, winter, spring), with a link to each of 37 team pages |
| S3 | https://www.southlakechristian.org/athletics/athletic-facilities | On-campus and off-campus venues by sport |
| S4 | https://www.southlakechristian.org/athletics/athletic-forms | Required forms; DragonFly Max |
| S5 | https://www.southlakechristian.org/athletics/eagle-club | Booster club, membership levels, officers |
| S6 | https://www.southlakechristian.org/fs/resource-manager/view/ac75ea1c-d758-47e3-9a32-6a57b09c2e58 | 2026–2027 Athletic Handbook (PDF, "Updated: 08/19/2026"); a copy is in `source-material/_raw/southlake-christian/ath.pdf` |
| S7 | https://archives.ncisaa.org/ | NCISAA playoff results archive: one page per sport and school year (`index.php?sport=<id>&years=<yyyy-yyyy>`, or `&currentyear=1` for 2026-27) |
| S8 | https://archives.ncisaa.org/index.php?sport=31&currentyear=1&all_state=1 | NCISAA All-State pages, same pattern with `&all_state=1` |
| S9 | https://www.maxpreps.com/nc/huntersville/southlake-christian-academy-eagles/ | MaxPreps: season records and rosters, 2023-24 to 2026-27 |
| S10 | https://obsprepspot.blogspot.com/2011/05/former-nc-state-star-rodney-monroe-new.html | Charlotte Observer prep blog, May 3, 2011: Rodney Monroe hired as boys basketball coach |
| S11 | https://godeacs.com/sports/mens-basketball/roster/maddox-watson/9805 | Wake Forest bio of a 2024 graduate: "under head coach Rodney Monroe, the 1991 ACC Player of the Year" |
| S12 | https://floridagators.com/sports/mens-basketball/roster/handlogten-micah/17743 | Florida bio of Micah Handlogten: "High School: Southlake Christian Academy" |
| S13 | https://www.laxnumbers.com/team_info.php?y=2026&t=12789 | LaxNumbers: boys lacrosse records and head coach by season |

## 1. Sports offered (S1, S2, S6)

**The handbook's list** ("Teams Sponsored by the Athletic Department (subject to student
support)"), copied in its own order:

- **Men's Varsity (11):** Baseball, Basketball, Cross Country, Football, Golf, Lacrosse,
  Soccer, Swimming, Tennis, Track & Field, Wrestling.
- **Women's Varsity (11):** Basketball, Cheerleading, Cross Country, Golf, Lacrosse, Soccer,
  Softball, Swimming, Tennis, Track & Field, Volleyball.
- **Men's Junior Varsity (3):** Baseball, Basketball, Football.
- **Women's Junior Varsity (1):** Volleyball.
- **Men's Middle School (8):** Baseball, Basketball, Cross Country, Football, Lacrosse, Soccer,
  Swimming, Wrestling.
- **Women's Middle School (6):** Basketball, Cheerleading, Cross Country, Soccer, Swimming,
  Volleyball.

Counted from that list: 22 varsity teams, 4 JV teams and 14 Middle School teams, **40 teams**
in **14 sports** (baseball, basketball, cheerleading, cross country, football, golf, lacrosse,
soccer, softball, swimming, tennis, track and field, volleyball, wrestling).

**The site's team pages by season** (S2; 37 pages):

- **Fall:** Cheer (Varsity, Middle School) · Cross Country (Varsity CoEd) · Football (Varsity,
  JV, Middle School) · Girls Golf (Varsity) · Boys Soccer (Varsity, Middle School) · Girls
  Tennis (Varsity) · Volleyball (Varsity, JV, Middle School).
- **Winter:** Boys Basketball (Varsity, JV, MS Blue, MS Gold) · Girls Basketball (Varsity, MS) ·
  Cheer · Swimming (Varsity) · Wrestling (Varsity, with a Middle School page in the menu).
- **Spring:** Baseball (Varsity, with JV and Middle School pages in the menu) · Boys Golf
  (Varsity) · Girls Lacrosse (Varsity) · Boys Lacrosse (Varsity, Middle School) · Girls Soccer
  (Varsity, Middle School) · Softball (Varsity) · Boys Tennis (Varsity) · Track & Field
  (Varsity CoEd).

**Affiliation (handbook, section 05):** "SLCA is a member of the North Carolina Independent
School Athletic Association (NCISAA) for Varsity competition. We are members of the Metrolina
Athletic Conference (MAC) for most MS, Junior Varsity, and Varsity competitions."

**Eligibility (handbook, section 08):** "Athletic participation is open to all students in
grades 7-12. Sixth grade participation is allowed in some, but not all sports." A cumulative
average of 75% in all coursework and no failures, checked at the 6, 12 and 18-week points.

**Baseball and Davidson Day.** The school's varsity baseball roster page marks four players
"(Davidson Day)", and the NCISAA lists the team as "SouthLake / Davidson Day" (2025-26) and
"SouthLake/ DD" (2023-24) in its **4A** baseball bracket. Football carries no such mark on the
school's roster page, so nothing is said about football.

**Divisions differ by sport.** The Wells Fargo Cup files the school in 3A. Its teams play in
the 3A brackets for basketball, soccer, volleyball and girls tennis, in Division II for
football, lacrosse, softball and boys tennis, and in 4A for baseball.

## 2. NCISAA team results, 2015-16 to 2026-27 (S7)

The archive starts in 2015-16. Records in brackets are the ones the NCISAA prints going
**into** a game, so they are never typed as a season record.

**A 2010 volleyball title, on the school's word only.** The 2026-27 New Family Guide (p. 8) dates
the school's first state title, in volleyball, to 2010. The archive starts five years later, so
this cannot be checked there. The card prints it as the school's own claim.

**State titles (3):**

| Year | Sport | Bracket | Path |
|---|---|---|---|
| 2017 | Football (11-man) | Division III, No. 3 seed | Rabun Gap 30–17 · Concord Academy 16–9 in overtime · Village Christian Academy 20–16 in the championship, Nov. 17, 2017 |
| 2018 | Boys Lacrosse | Division II, No. 1 seed | Davidson Day 19–3 · St. David's 8–4 · Cape Fear Academy 17–14 in the final, May 19, 2018 |
| 2019 | Boys Lacrosse | Division II, No. 1 seed | Arendell Parrott 17–4 · Asheville School 15–6 · Cape Fear Academy 15–12 in the final, May 18, 2019 |

Pages: https://archives.ncisaa.org/index.php?sport=10&years=2017-2018 (the 2017-18 football
page holds the 11-man Division III bracket) · https://archives.ncisaa.org/index.php?sport=18&years=2017-2018 ·
https://archives.ncisaa.org/index.php?sport=18&years=2018-2019

**Runner-up finishes (3):**

| Year | Sport | Bracket | Final |
|---|---|---|---|
| 2019 | Football (11-man) | Division III | Beat Harrells Christian 42–34 in the semifinal; lost the final 64–16 to Trinity Christian |
| 2020 | Girls Swimming | Division II | "Division II: Girls- Champions - Forsyth Country Day School Runners-Up - Southlake Christian School" |
| 2022 | Baseball | 3A, No. 1 seed | Best-of-three final against High Point Christian: won 12–1, lost 2–1 and 8–4 |

Pages: https://archives.ncisaa.org/index.php?sport=31&years=2019-2020 ·
https://archives.ncisaa.org/index.php?sport=15&years=2019-2020 ·
https://archives.ncisaa.org/index.php?sport=1&years=2021-2022

**Boys lacrosse, Division II, every season since the titles** (sport id 18):

| Season | Result |
|---|---|
| 2017 | Semifinal: beat Davidson Day 10–9, lost 14–12 to Forsyth Country Day |
| 2020 | No season (spring 2020 was not played) |
| 2021 | Semifinal: beat Asheville School 14–2, lost 8–6 to Cape Fear Academy |
| 2022 | Semifinal: beat Cary Christian 20–1, lost 8–7 to Cape Fear Academy |
| 2023 | Semifinal: beat John Paul II 16–3, lost 16–9 to Greensboro Day |
| 2024 | Semifinal: beat John Paul II 17–5, lost 18–10 to Cape Fear Academy |
| 2025 | Semifinal: No. 2 seed with a first-round bye, lost 10–9 to Greensboro Day |
| 2026 | Semifinal: No. 3 seed with a first-round bye, lost 12–9 to Forsyth Country Day |

Six straight semifinals in the six seasons played from 2021 to 2026. The champions in the
last three were Greensboro Day (2024), Forsyth Country Day (2025) and Greensboro Day (2026).

**The last three school years and fall 2026, sport by sport:**

| Sport | 2023-24 | 2024-25 | 2025-26 | Fall 2026 |
|---|---|---|---|---|
| Football (Division II) | not in the bracket | Quarterfinal: lost 48–0 at Trinity Christian | Quarterfinal: lost 58–20 at Trinity Christian | **Semifinal**: beat Harrells Christian 42–29, lost 62–19 to Asheville School |
| Boys Soccer (3A) | not in the bracket | not in the bracket | First round: lost 4–0 to Asheville Christian | Quarterfinal: beat Hickory Grove 4–2 and Asheville School 2–0, lost 2–1 to Concord Academy |
| Volleyball (3A) | Second round: beat Greensboro Day 3–0, lost 3–1 to High Point Christian | not in the bracket | not in the bracket | First round: lost 3–2 to Concord Academy |
| Girls Tennis (3A) | Second round: beat Gaston Christian 6–0, lost 5–1 to St. David's | not in the bracket | not in the bracket | First round: lost 5–1 to Asheville School |
| Boys Basketball (3A) | Second round: beat Thales Academy–Apex 97–48, lost 65–62 to Calvary Day | Second round: beat Carolina Day 75–58, lost 66–57 to Davidson Day | First round: lost 53–52 to Asheville School | — |
| Girls Basketball (3A) | First round: lost 64–22 to Asheville School | not in the bracket | First round: lost 51–37 to Calvary Day | — |
| Baseball (4A, with Davidson Day) | First round: lost 12–2 to Charlotte Latin | not in the bracket | First round: lost 11–7 to Rabun Gap | — |
| Softball (Division II) | not in the bracket | Second round: beat Hickory Grove 6–1, lost 7–0 to Wayne Christian | not in the bracket | — |
| Girls Soccer (3A) | Quarterfinal: beat Greensboro Day 4–0 and Asheville School 2–1, lost 4–1 to Cape Fear Academy | Quarterfinal (No. 4 seed, two byes): lost 2–0 to Gaston Christian | Quarterfinal (No. 3 seed, two byes): lost 1–0 in overtime to Grace Christian (Raleigh) | — |
| Boys Lacrosse (Division II) | Semifinal | Semifinal | Semifinal | — |
| Girls Lacrosse (Division II) | Quarterfinal: forfeited to Asheville School | not in the bracket | Quarterfinal: lost 9–8 to Forsyth Country Day | — |
| Boys Tennis (Division II) | not in the bracket | First round: lost 5–3 to Gaston Christian | not in the bracket | — |

Cross country, golf, swimming, track and wrestling are meet sports. Their archive pages hold
PDFs or outside links rather than a table, so team places for those sports were not read,
apart from the two findings above and the wrestling team scores the pages print: 5th in 2016
(157.0 points) and 2017 (142.5), 8th in 2019, 11th in 2020, 9th in 2021 and 12th in 2022.

## 3. Season records (S9) and the win-percentage bars

MaxPreps "Overall" figures, read in Chrome on 2026-12-27. The school publishes no season
records, so MaxPreps is the source, as the house rule sets out.

| Sport | 2023-24 | 2024-25 | 2025-26 | 2026-27 |
|---|---|---|---|---|
| Football | 0–9 | 4–6 | 3–8 | 6–6 |
| Volleyball | 10–9 | 3–14 | 5–11 | 11–7 |
| Boys Soccer | 2–12 | 6–9–1 | 9–9 | 9–8 |
| Girls Tennis | 5–9 | 0–7 | 1–10 | 3–10 |
| Boys Basketball | 18–16 | 13–16 | 17–15 | in progress |
| Girls Basketball | 6–14 | 3–15 | 5–17 | in progress |
| Baseball | 5–18 | 9–10 | 14–11 | — |
| Softball | 4–6 | 10–5 | no record posted | — |
| Girls Soccer | 14–4 | 15–2 | 15–1 | — |
| Boys Lacrosse | 8–9 | 12–6 | 8–7 | — |
| Girls Lacrosse | 6–7 | 8–5 | 12–6 | — |
| Boys Tennis | 0–12 | 3–4 | no record posted | — |

**Bars on the card** (the three school years 2023-24 to 2025-26, the window every other
school's bars use; ties count half):

| Program | Sum | Percentage |
|---|---|---|
| Girls Soccer | 14–4 + 15–2 + 15–1 = **44–7** | 44 ÷ 51 = .863 |
| Boys Lacrosse | 8–9 + 12–6 + 8–7 = **28–22** | 28 ÷ 50 = .560 |
| Boys Basketball | 18–16 + 13–16 + 17–15 = **48–47** | 48 ÷ 95 = .505 |
| Baseball | 5–18 + 9–10 + 14–11 = **28–39** | 28 ÷ 67 = .418 |
| Football | 0–9 + 4–6 + 3–8 = **7–23** | 7 ÷ 30 = .233 |

Girls soccer's conference line on MaxPreps reads 6–0, 12–0 and 11–0 for the three seasons,
first place each time.

## 4. Honors (S1, S7, S8, S12)

**Athletic Hall of Fame, Class of 2026** (six posts on the school's athletic news board, Oct. 1
to Oct. 8, 2026):

- **Hamilton Hewitt ’15** — "the first four-time state champion wrestler in school history":
  138 pounds in 2012, then 145 pounds in 2013, 2014 and 2015.
- **Josh Haney ’18** — baseball. "A two-time NCISAA All-State selection and three-time MAC all
  conference honoree", "SouthLake's all-time base hits leader", ".410 batting average along
  with having 100 RBIs"; played at UNC Charlotte and Liberty.
- **Kennedy (Smith) Dorta ’19** — volleyball and lacrosse. "more than 1,600 kills, 1,100 digs,
  and 330 aces"; four-time All-Conference; played Division I volleyball at Wofford.
- **Madison Monroe** — basketball. "SouthLake Basketball All-Time Leading Scorer", "2x 3A
  All-State Team"; played at Army West Point, Oakland, Western Carolina and Christian Brothers.
- **John Baker ’14** — cross country and swimming; "Eagle Swimming won 6 consecutive Metrolina
  Conference Championships"; signed with Gardner-Webb.
- **Rich Davis** — coached "the school's first middle school basketball team" in 2001, kept
  the scorebook from 2006 to 2020, and was a varsity assistant in 2021.

**NCISAA All-State (S8):**

| School year | SouthLake selections |
|---|---|
| 2023-24 (5) | Boys lacrosse: Anthony Alexanian, Alex Ordoqui · Girls soccer: Myla Roberts · Swimming: Lucinda Brown, 200 IM · Wrestling: Kaden Simpson, 120 |
| 2024-25 (11 entries, 10 athletes) | Football: Hunter Tedder, Power Mba · Boys golf: Braxton Hill · Boys lacrosse: Alex Ordoqui, Christian McConnell, Jacob Hondros, Quentin Pugh · Girls soccer: Bella Stone · Swimming: Lucy Brown, 200 IM and 100 butterfly · Track: Nolan Boovy, high jump 6-02.00 |
| 2025-26 (7) | Baseball: Evan Hogg · Football: Kaeden Eddie · Boys lacrosse: Anthony Alexanian, River Lewis · Girls soccer: Georgia Anderson · Track: Peyton Morrison, 300m hurdles 40.40; Nolan Boovy, high jump 6-02.00 |
| Fall 2026 (5) | Football: Carter Eberhart, Riley Falk, Preston Pruitt · Boys soccer: Josias Stein · Girls tennis: Belle Whalen |

**NCISAA individual wrestling champions in the archive:** 2016 — Harrison Helms (132), Hunter
Allen (182). 2017 — Tristan Black (122), Gideon Nelson (147), Roman Rubrecht (184).

**Alumni note.** Micah Handlogten (’22), a 7-1 center, is listed by Florida with "High School:
Southlake Christian Academy". Florida's page says he came from Marshall in 2023 and gave up a
redshirt in 2025 "to help Florida make its run to the national title".

**Professional alumni:** none found on the school's pages.

## 5. Coaches and athletic staff (S1, S2, S10, S11)

**Athletic staff (S1):** Joe Haney, Athletic Director (jhaney@southlakechristian.org) ·
Nathaniel McBride, Associate Athletic Director (nmcbride@southlakechristian.org) · Lisa
Stegall, Assistant Athletic Director (lstegall@southlakechristian.org) · Sarah (Brown) Whitt,
Athletic Trainer (sbrown@southlakechristian.org).

**Varsity head coaches, as each team page names them (read 2026-12-27):** Baseball, Michael
Causey · Boys Basketball, Rodney Monroe · Girls Basketball, Mitchell Browning · Cheer, Jessica
Freeman · Cross Country and Track & Field, Jeff Metzler · Football, Caleb Hughes · Boys Golf
and Girls Golf, John Gary · Boys Lacrosse and Girls Lacrosse, Brian McCarthy · Boys Soccer,
Jeff Foltz · Girls Soccer, Brandi Anderson · Swimming, Ian Johnson · Boys Tennis, Ben Bivens ·
Girls Tennis, Emily Munao · Volleyball, Robert Stout · Wrestling, Marc Surphlis · Softball, no
coach named.

**JV and Middle School:** JV Boys Basketball, Anthony Moncrieft · JV Baseball, Tom Dodson · JV
Football, Michael Foster · JV Volleyball, Scott Knox · MS Baseball, Luis Arce · MS Blue Boys
Basketball, Chris Hunt · MS Gold Boys Basketball, Deon Haughton · MS Girls Basketball, Sara
Thomas · MS Cheer, Jessica Ebersberger · MS Boys Lacrosse, Tommy Ottman · MS Boys Soccer and MS
Girls Soccer, Jason Piteo. No coach is named for MS Football, MS Volleyball or MS Wrestling.

**Rodney Monroe.** The Observer's prep blog, May 3, 2011: "Former N.C. State basketball
standout Rodney Monroe is the new boys basketball coach at SouthLake Christian School in
Huntersville. His first day is June 1." and "Monroe, 43, was ACC player of the year in 1991,
when he averaged 27 points per game and broke David Thompson’s school scoring record." and
"Monroe is fifth all-time in scoring in the ACC with 2,551 points." Two college bios of
SouthLake graduates name him as their high school head coach (S11, S12), and the school's
team page names him as head coach today. No page gives his record at SouthLake.

**Michael Causey.** The school's Hall of Fame post for Hamilton Hewitt (’15) thanks "middle
school head coach Michael Causey and high school head coach John Nerness" for wrestling. He
is the varsity baseball head coach today.

## 6. Venues and athlete care (S3, S4, S5, S6)

**Venues (S3):** "SouthLake Christian Academy offers multiple athletic facilities on campus
and also utilizes additional sports complexes throughout the local community."

- SouthLake Christian Fields and Gyms, 13820 Hagers Ferry Road — Basketball, Baseball,
  Lacrosse, Soccer, Volleyball, Wrestling, Cross Country, Track & Field.
- Cowan's Ford Golf Course, 761 Club Dr, Stanley — Varsity Golf.
- Huntersville Family Fitness and Aquatics Center, 11725 Verhoeff Dr, Huntersville — Swimming.
- Hornets Nest Park, 6301 Beatties Ford Rd, Charlotte — Varsity Tennis.
- Westmoreland Athletic Complex, 8430 Westmoreland Rd, Cornelius — Varsity Softball.

**Venue names on the schedules:** "Wilcox Gym" and "SouthLake Wilcox Center" (basketball,
volleyball, wrestling) · "Eagles Stadium" (football) · "Eagle Park (SLCA Home)" (baseball).

**Buildings and fields (the school's own documents):** the Upper School Quick Facts sheet lists "a
gymnasium, a field house (with weightlifting, classroom and training rooms), a baseball complex, a
cross-country course, and a turf athletic field for soccer, lacrosse and football"
(https://www.southlakechristian.org/fs/resource-manager/view/8bf0f52a-c6b9-4a7d-854c-47503468bd19).
The 2026-27 New Family Guide (p. 5) calls it "a recently new turf field"
(https://www.southlakechristian.org/admissions/new-family-guide). No size, seating or build date is given.

**Forms (S4, S6):** a sports physical, consent to treat, a concussion form and the NCISAA
consent-to-participate form, filed online through DragonFly Max before an athlete may
"practice, participate, or travel".

**Insurance (S6):** "all student-athletes participating on SLCA athletic teams must be covered
by health insurance", and the school "does not assume any financial responsibility for
injuries".

**Participation fee (S6):** charged "only once per school year" through FACTS. The handbook
gives no amount.

**Attendance (S6):** in class by 11:30 a.m. to practice or play that day.

**Homeschool students (S6):** the NCISAA "does not allow homeschool participation in sports
except for Varsity football"; the MAC does not allow it.

**Playing time (S6):** Middle School, "every effort to allow each participant to play in every
game"; JV, the best players with substitutions "as much as possible"; varsity, at the head
coach's discretion.

**Eagle Club (S5):** the booster club. 2026-27 memberships: Golden Eagle $750, Blue Eagle $500,
Individual $250, Eagle Grandparent $100, Young Alumni $50.

## 7. Wells Fargo Cup Compare cells (derived, not researched here)

The ledger in `src/data/wellsFargoCup.ts` already holds SouthLake's six seasons in NCISAA 3A
(17th, 11th, 18th, 18th, 17th and 19th, from 2020-21 to 2025-26). `check:cup` derives the
three Compare cells from it: `cup-finish` `'19th of 26'` (107.5 points), `cup-titles` `'0'`
and `cup-best` `'11th'` in 2021-22 (165 points). The card itself, and its source record, are
the `/wells-fargo-cup` follow-up.

## Method

- **A 2017 boys soccer state title is not supported.** The planning sweep noted one from a
  school video. The NCISAA's 2017-18 boys soccer page prints the 1A, 2A and 3A brackets, and
  SouthLake is in none of them. Nothing about it is printed.
- **Two record disagreements.** Boys lacrosse 2023-24: MaxPreps 8–9, LaxNumbers 7–9, and the
  bracket implies 8–8 (7–7 going in, one win, one loss). Girls lacrosse 2025-26: MaxPreps
  12–6, LaxNumbers 10–4, and the bracket implies 11–4. The card uses MaxPreps for boys
  lacrosse and shows no girls lacrosse or volleyball bar (volleyball 2023-24 is 10–9 on
  MaxPreps and 11–9 by the bracket).
- **Where sources disagree on levels, coaches and spellings.** (1) The site's team menu lists
  "Track & Field - MS Coed"; the handbook lists no Middle School track team. The card shows
  track at varsity only. (2) LaxNumbers names a different girls lacrosse coach than the
  school's page; the school's page is used. (3) MaxPreps names Nathaniel McBride as athletic
  director; the school's page names Joe Haney, with McBride as associate. The school's page
  is used. (4) The fall 2026 football roster page spells two All-State players differently
  from the NCISAA's All-State page and the school's own news post. The honors rows copy the
  NCISAA spelling, since they cite the NCISAA.
- **Football and cheerleading carry no B or G letter** on the card, to match the existing
  sport names every other school uses, although the handbook files football under "Men's
  Varsity" and cheerleading under "Women's Varsity".
- **The "new turf field" video** on the athletics home page is identified only by its file
  name. No page says when the field opened. The New Family Guide calls the field recently new, and the
  card says that much.
- The school's winter and spring roster pages still show 2025-26 rosters under 2026-27
  schedules (see the Varsity Roster Cross-Reference file).
- NCISAA sport ids: 1 baseball, 13 boys basketball, 23 girls basketball, 2 cross country,
  31 football (11-man), 10 football (8-man; the 2017-18 page also holds the 11-man
  brackets), 7 boys golf, 20 girls golf, 18 boys lacrosse, 19 girls lacrosse, 8 boys soccer,
  17 girls soccer, 21 softball, 15 swimming, 16 boys tennis, 11 girls tennis, 22 track, 12
  volleyball, 14 wrestling.
