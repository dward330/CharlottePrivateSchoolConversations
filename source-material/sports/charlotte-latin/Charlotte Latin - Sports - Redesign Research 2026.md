# Charlotte Latin School — Sports — Redesign Research (2026)

> **Provenance:** Compiled by Claude Code on 2026-07-26 via live web research, to populate
> the consolidated Sports cards in the app (`src/data/sportsPrograms/charlotte-latin.ts`).
> Verifies and extends the existing dossier PDFs in this folder; corrections are listed
> below. Unconfirmed figures render a TO VERIFY tag in the app rather than being guessed at.

## Corrections to the prior dossier

| Prior claim | Corrected |
|---|---|
| Coach "**Tom** McNulty" | **Larry McNulty** (school's own Hall of Fame page) |
| Volleyball coach "Suzie" (surname a gap) | **Suzie Pignetti** — 745–150 career, NC record for wins; 2012 AVCA National COY |
| Boys golf champion 2023-24, 2024-25 | **Four straight titles, 2023–2026** |
| (2024 boys swimming title omitted) | **2024 NCISAA D1 boys swimming CHAMPION**, 462 pts, 4 records |
| Wrestling: 2024 and 2026 titles | **2025 = RUNNER-UP, lost by ONE point** (264.5–265.5) |
| Beck SAC = 45,000 sq ft | **50,000 sq ft** |
| Six tennis courts | **Nine tennis courts** |
| Five grass fields + one turf | **Seven playing fields, three turf** |
| 23 varsity sports / 60 teams | **17 sports / 66 teams, grades 7–12** |
| Football head coach "not confirmed" | **Drew Dayton, since 2023** — Wake Forest DB; coached at UNC Charlotte, Duke, Lenoir-Rhyne |
| (Brad Hoover not mentioned) | **10-year NFL fullback (Panthers), Associate Head Football Coach since 2023** |

## 1. Sports Offered
- **66 teams across 17 sports, grades 7–12**; ~90% of students play.
  https://www.charlottelatin.org/athletics/athletic-teams
- NCISAA **4A**, **CISAA** conference; football in the new "Big South". AD David Gatoux is
  the current CISAA president. https://clshawks.com/sports/2024/10/16/about.aspx
- **128-acre campus** — the largest of any Charlotte-area independent school.
  **200 NCISAA state titles through spring 2026**, per the school's athletics site (a graphic
  dated June 8, 2026, with 23 sport lines that sum to 200).
  https://clshawks.com/sports/2026/3/31/cls-team-championships.aspx
  **18 Wells Fargo Cups**, per the school's Cup page,
  https://clshawks.com/sports/2025/12/16/wells-fargo-cup.aspx (Wikipedia says 17,
  https://en.wikipedia.org/wiki/Charlotte_Latin_School; see the Wells Fargo Cup Standings
  2020-2026 record).

## 2. Winning Record — 8 state titles in three seasons

| Program | 2023–24 | 2024–25 | 2025–26 |
|---|---|---|---|
| Boys Golf | STATE | STATE | STATE (4th straight, 561 / −15) |
| Wrestling | STATE (250 pts) | RUNNER-UP (264.5, lost by 1) | STATE (321 pts, 26th title, 30–4) |
| Girls Golf | — | — | STATE (won on a playoff hole) |
| Girls Lacrosse | STATE 15–3 | SEMIFINAL 12–8 | RUNNER-UP 10–13 |
| Boys Swimming | STATE (462 pts, 4 records) | 2nd | — |
| Volleyball | 12–9 | 17–6 | RUNNER-UP 29–2 |
| Field Hockey | 14–6 | 15–9 | RUNNER-UP 19–5–1 |
| Girls Soccer | RUNNER-UP | RUNNER-UP | — (quarterfinal) |
| Girls Cross Country | — (3rd, 94 pts) | RUNNER-UP (86 to Country Day's 79) | not confirmed |
| Boys Tennis | — (quarterfinal) | RUNNER-UP | RUNNER-UP |
| Softball | — (quarterfinal) | RUNNER-UP | — (quarterfinal) |

- 2024 swimming: https://www.highschoolot.com/story/charlotte-latin-wins-ncisaa-d1-boys-swimming-championship-sets-four-records/21295043/
- 2025 wrestling one-point loss: https://www.highschoolot.com/story/metrolina-christian-takes-ncisaa-wrestling-championship-by-one-point/21863211/
- 2026 wrestling: https://clshawks.com/news/2026/2/16/wrestling-mat-hawks-dominant-performance-wins-ncisaa-team-title-4-individual-titles-and-coach-of-the-year.aspx
- 2026 boys golf: https://www.highschoolot.com/story/the-2026-ncisaa-4a-boys-golf-championships-scores-and-top-ten-results/22357812/
- 2025–26 champions list: https://www.highschoolot.com/story/the-2025-26-ncisaa-team-state-champions-in-every-sport/22322092/

Three-year win %, from the school's own schedule pages (clshawks.com; updated 2026-12-06, plan
consistency7, LAT-W1, replacing the MaxPreps figures first recorded here): volleyball 58–17 (.773) ·
field hockey 48–20–1 (.703) · girls basketball 52–28 (.650) · baseball 44–31 (.587) · football 17–14
(.548) · boys basketball 45–38 (.542). See the 2026-12-06 implement re-verification under ## Method.
Volleyball's arc — rank 128 to rank 17 — is the best story in the data.
https://www.maxpreps.com/nc/charlotte/charlotte-latin-hawks/volleyball/history/

## 3. College Pipeline — 48 commits, 14 D1, 3 P4

> **Superseded 2026-11-08.** This section was the first pass, which used five of the nine
> school signing posts in the 2024–26 window. The `/athlete-commits` graduate refresh read
> all nine (Latin holds November, February and April events) and found 63 commitments, 22
> Division I and 8 Power 4. It added Ivy Monk (UNC), Aidan Hill (Tennessee), Wiley Spinner
> (Northwestern), Ardyn Henry (Cal) and Evie McMahan (Virginia) as Power 4, plus Jackson
> DiRoma (Bucknell), Sean Rose (Navy) and Matthew Barber (Georgetown) as Division I. It also
> filled in every "Not published" sport. The pipeline is led by swimming and lacrosse, and
> football has two Division I commits, not one. See
> `Charlotte Latin - Sports - College Commitments 2024-2026.md` and
> `Charlotte Latin - Sports - Varsity Roster Cross-Reference 2026.md`.

**The pipeline is swimming- and golf-led, not football-led** — football produced exactly
one D1 commit across three classes, inverting the historical narrative.

D1 by sport: Swimming 4 (1 P4) · Golf 3 (1 P4) · Lacrosse 2 · Football 1 (1 P4) ·
Tennis 1 · Baseball 1 · Wrestling 1.

Full roster in `src/data/sportsPrograms/charlotte-latin.ts`. Sources — signing-day posts:
- https://clshawks.com/news/2026/2/4/general-seven-hawks-celebrated-on-signing-day-2026.aspx
- https://clshawks.com/news/2025/11/12/football-12-hawks-celebrated-on-signing-day.aspx
- https://clshawks.com/news/2025/2/5/general-nine-hawks-celebrated-on-signing-day.aspx
- https://clshawks.com/news/2024/2/7/general-six-student-athletes-celebrated-for-collegiate-commitments.aspx

**Ranked recruits:** Spear Gorelick '26 — 2025 National Prep All-American, pre-seeded **No. 6
nationally at 150 lbs** for 2026 National Preps, 100 career wins, signed to Davidson.
https://www.flowrestling.org/articles/15454487-2026-national-prep-wrestling-championship-pre-seeds
Griffin Cheatwood — NCISAA medalist, Charlotte Observer Golfer of the Year.

## 4. Honors & Pro Alumni

| Athlete | Class | Path | Accomplishment |
|---|---|---|---|
| Daniel Jones | 2015 | Latin → Duke → NFL | 6th overall pick 2019; re-signed with the Colts March 2026 |
| Anthony Morrow | 2004 | Latin → Georgia Tech → NBA | 37 pts in his first NBA start (undrafted-rookie record); only rookie to win the 3PT% title; NC Mr. Basketball |
| Chris Canty | 2000 | Latin → Virginia → NFL | 2× second-team All-ACC; 89 tackles/7 sacks as a Latin senior |
| Kathy Baker Guadagnino | — | Latin → LPGA | LPGA Tour professional |
| Ross Cockrell '09 · Brenton Bersin '08 | — | → NFL | NFL cornerback / wide receiver |

https://clshawks.com/honors/hall-of-fame · https://clshawks.com/honors/hall-of-fame/anthony-morrow/23

**Coach of the Year:** Larry McNulty — **2016 Bronko Nagurski National Coach of the Year**;
David Paige — 2026 NCISAA Wrestling COY; Chris Berger — 4 consecutive Observer Golf COY;
Suzie Pignetti — 2012 AVCA National HS Coach of the Year.

**Gatorade POY / McDonald's All-American: none found** for Charlotte Latin — explicitly
searched, treat as a negative finding rather than an unknown.

## 5. Coaching
**AD: David Gatoux, since 2012**; 30th year in independent-school athletics; CISAA president.
https://www.charlottelatin.org/athletics/meet-the-staff

- **Brad Hoover** — Associate Head Football Coach since 2023; **10-year NFL fullback,
  Carolina Panthers (2000–2010)**; head of program at Cannon 2015–2020; also MS baseball
  head coach. https://clshawks.com/staff-directory/brad-hoover/162
- **Chris Berger** — at Latin since **1994** (32 years), a Latin alum; boys basketball head
  coach since 2009, boys golf since 2014; four straight golf titles.
- **Eric Smith** — MS Athletic Director since **August 1993** (33 years), the longest tenure
  on staff; girls basketball head coach 1995–2005 with two state titles.
- **David Paige** — wrestling head coach since 2016 and Director of S&C; 26 program titles.
- **Caitlin Peters** — volleyball since 2018; **12 years as a professional player**.
- **Giavonni Mack** — girls basketball; played professionally in Istanbul.
- Historic: **Larry McNulty** (football/track 1985–2016) — 11 football state titles, three
  undefeated seasons, 15 track titles, five NFL alumni.
  https://clshawks.com/honors/hall-of-fame/coach-larry-mcnulty/13

**S&C is four deep and every coach also runs a varsity program** (Paige, Mack, Peters, Dayton).

## 6. Facilities & Athlete Care

| Venue | Specs |
|---|---|
| Beck Student Activities Center | **50,000 sq ft**, 2001 — arena, indoor track, wrestling room |
| Patten Stadium | **1,450 seats**, 1974 — football/soccer + all-weather track |
| Belk Gymnasium | 1973, the original gym; **three gymnasiums** on campus |
| Olympic Pool (SwimMAC) | **50m × 25yd**, built 1990 — **owned and operated by SwimMAC Carolina, not the school** |
| Tennis Center | **nine courts** |
| Playing fields | **seven fields, three turf** |
| Sports medicine | **two treatment centers** + athletic training room |

https://www.charlottelatin.org/athletics/athletics-facilities

### Photos used in the app
Downloaded to `public/facilities/` from Latin's own Finalsite CDN, scraped from the
facilities page above; verified HTTP 200 on 2026-07-26.
- `charlotte-latin-patten-stadium.jpg` — https://resources.finalsite.net/images/f_auto,q_auto/v1747693354/charlottelatin/odda3ocdsoggmtfny2kh/PattenStadium.jpg
- `charlotte-latin-beck-sac.jpg` — https://resources.finalsite.net/images/f_auto,q_auto/v1755883423/charlottelatin/ot9obsaakrlb2z738urx/BeckStudentActivitiesCenter.jpg
- `charlotte-latin-strength-center.jpg` — https://resources.finalsite.net/images/f_auto,q_auto/v1755883675/charlottelatin/pmf1fudad6pvqb7qbepm/StrengthCenter.jpg

### Care model
**3 certified athletic trainers:** Andy Russo (head, joined summer 2024; JMU / The Citadel;
five years at College of Charleston), Kristin Edwards (2021), Cheri Pratt (**since 2001**,
four years as a Wake Forest AT). Tim Kelly is Asst. AD for Sports Medicine and a **2017
national finalist for Training & Conditioning MVP Athletic Trainer**.

**Team physician / hospital partnership: NOT CONFIRMED.** Actively searched for Atrium and
Novant affiliations; none surfaced. Appears in-house, but this is absence of evidence.
**Concussion protocol: NOT FOUND** as a published document.

**Broadcast:** BoxCast + NFHS Network, home and away, with student broadcasters; **GoFan**
ticketing; Angel Trimble is Asst. AD for Sports Information and head swimming coach.
https://clshawks.com/sports/2022/11/3/game-streaming.aspx

## 7. National Stage & NIL — CONFIRMED NEGATIVES

**No national team ranking** (MaxPreps/ESPN/SBLive national Top 25) was found for any Latin
program in any sport, any year. **No published out-of-state schedule** — Rabun Gap (GA) is
the only confirmed out-of-state opponent and it competes within the NCISAA. **No named
Charlotte Latin NIL deal exists** in public sources; the only named Charlotte-area high
school NIL deal found was Bryce Slay of **Carmel Christian**, a different school.
https://www.wccbcharlotte.com/2025/08/12/local-high-school-star-athlete-signs-nil-deal-with-national-brand/

Latin's genuine national credential is **individual** — National Prep wrestling seeds — which
the app carries on cards 1c and 1d. **Card 1g is therefore omitted for Latin.**

## GAPS / UNCONFIRMED
- JV/MS levels confirmed for only 8 of 17 sports; the school publishes no full breakdown.
- "17 sports" vs "23/24 varsity programs" is the school's own unreconciled counting.
- Wrestling dual records for 2023-24 and 2024-25 not published; golf has no W–L record.
- Tenure start years unknown for 11 of 20 head coaches; career records unknown for the same.
- Boys soccer head coach ambiguous: staff directory says Kyle Searles, MaxPreps credits Lee Horton.
- Football titles: resolved 2026-11-23. The program has 12 (the school's graphic); 11 of them
  came under one coach, 1987–2016 (his Hall of Fame page).
- Square footage unpublished for the Strength Center, Fitness Center and Belk Gym.
- Claudia Dickey's professional soccer status is inferred from her HOF induction, not verified.

## Method

### Re-verification 2026-11-20 (plan `consistency`, re-scan)

- Re-fetched https://www.charlottelatin.org/athletics/athletic-teams (HTTP 200, 123,351 bytes,
  `curl`, tag-stripped). The page states, verbatim: "WE OFFER 17 SPORTS and FIELD 66 TEAMS IN
  GRADES 7-12." The team directory beneath it lists 24 entries: Baseball · Basketball (Boys) ·
  Basketball (Girls) · Cheerleading · Cross Country (Boys) · Cross Country (Girls) · Dance Team ·
  Field Hockey · Football · Golf (Boys) · Golf (Girls) · Lacrosse (Boys) · Lacrosse (Girls) ·
  Soccer (Boys) · Soccer (Girls) · Softball · Swimming (Boys) · Swimming (Girls) · Tennis (Boys) ·
  Tennis (Girls) · Track & Field (Boys) · Track & Field (Girls) · Volleyball · Wrestling.
- Collapsing boys' and girls' entries, those 24 are **16 distinct sports**, not 17. The page
  names no 17th sport. The school's "17 sports" and its own directory therefore disagree by one;
  which sport the 17th is (if any) is not published.

### Re-verification 2026-11-22 (plan consistency5, planning)

https://archives.ncisaa.org/index.php?sport=11&currentyear=1: 2026 4A girls tennis
champion "#1 Charlotte Latin School (17-2)", 5-0 over Providence Day.
https://archives.ncisaa.org/index.php?sport=12&currentyear=1: 2026 4A volleyball, out in the semifinals.
https://archives.ncisaa.org/index.php?sport=9&currentyear=1: 2026 Division 1 field hockey, out in the semifinals.

### Re-verification 2026-11-23 (plan consistency6, self-scan)

- https://clshawks.com/sports/2026/3/31/cls-team-championships.aspx (HTTP 200) links a graphic,
  https://clshawks.com/images/2026/6/8/CLS_State_Championship_Graphic__1_.png (dated June 8, 2026
  in its path; read as an image). It prints "200 NCISAA STATE TITLES" and a per-sport list that
  sums to 200 across 23 sport lines, including "26 WRESTLING", "15 TENNIS - GIRLS" and
  "12 FOOTBALL". The Sports Offered card's "165 state championships across 21 sports" (Wikipedia)
  is therefore below the school's own count, and the graphic predates the fall 2026 girls tennis
  title.
- https://clshawks.com/honors/hall-of-fame/coach-larry-mcnulty/13 (HTTP 200): "leading the team to
  11 state football championships (1987, 1989, 1991, 1996, 1999, 2003, 2005, 2006, 2007, 2009,
  2016)". So 11 is the McNulty-era count and 12 is the school's program count. The College
  Pipeline card's "the program's eleven historic state titles" uses the coach's figure.
- https://clshawks.com/staff-directory/brad-hoover/162 (HTTP 200): "After a very successful 10-year
  stint playing fullback in the NFL, Hoover retired from the Panthers in 2010"; "joining the
  Carolina Panthers franchise as a free agent in 2000". The card's "10 yrs" and "2000–10" are the
  school's own.

### Re-verification 2026-11-23 (plan consistency6, implement)

Re-opened before typing. Every value below matches the self-scan's read of the same day.

- https://clshawks.com/sports/2026/3/31/cls-team-championships.aspx (HTTP 200) still links
  `CLS_State_Championship_Graphic__1_.png` (dated 2026/6/8; a 302 to the Sidearm image CDN, read
  before following). The graphic reads "200 NCISAA STATE TITLES". Its 23 lines sum to 200, and
  one is "12 FOOTBALL". The Sports Offered card now prints 200 "through spring 2026" and drops
  Wikipedia's "165 … across 21 sports". 201 is not typed for the fall 2026 girls tennis title.
- https://clshawks.com/honors/hall-of-fame/coach-larry-mcnulty/13 (HTTP 200): still "11 state
  football championships (1987, … 2016)". The College Pipeline card now says twelve.
- Matrix rows added from the NCISAA archive (bracket depth read from the table columns):
  - Girls soccer (`sport=17`): 2023–24 and 2024–25 4A finals lost to Providence Day; 2025–26 out
    in the quarterfinal as the #6 seed.
  - Boys tennis (`sport=16`): 2023–24 out in the quarterfinal (Cary Academy won); 2024–25 final
    lost to Carmel Christian; 2025–26 final lost to Durham Academy.
  - Girls cross country (`sport=2` links Mitchell Timing): fall 2023 4A girls, Latin 3rd with 94
    (Providence Day 41, Country Day 83),
    http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_Cross_Country_Championships_2023/ ; fall
    2024, Latin 2nd with 86 to Country Day's 79,
    http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_XC_Championships_2024/ . The 2025–26 page
    links no results and no Mitchell Timing page was found for fall 2025, so that cell is held as
    NONE with a dev-only `toVerify` (plan default). The Cup ledger has no 2025 girls cross country
    finish, and HighSchoolOT's 2025–26 champions list names Durham Academy.
  - No bracket prints a season-ending record for a runner-up, so those cells carry none.

### Re-verification 2026-12-06 (plan consistency7, self-scan)

Field hockey 2025–26 season record. The Winning Record card shows RUNNER-UP 17–5 and a three-year
bar of 42–19 (.689); section 2 above records 16–5 and 41–19 (.683). Read 2026-12-06 with curl
(no redirect followed blindly; one 302 on clshawks.com stayed on the same host):

- https://archives.ncisaa.org/index.php?sport=9&years=2025-2026 (HTTP 200), Division I bracket:
  "#2 Charlotte Latin School (15-4)", then "(16-4)", then "(17-4)" in the final, which "#1 Charlotte
  Country Day School" won (champion cell "(20-1)"). A bracket cell is the record going into that
  round, so 17–5 is computed from it, not printed.
- https://www.maxpreps.com/nc/charlotte/charlotte-latin-hawks/field-hockey/history/ (HTTP 200):
  2025-26 "overallRecord":"16-5"; 2024-25 "11-8"; 2023-24 "14-6".
- https://clshawks.com/sports/field-hockey/schedule/2025-26 (HTTP 200), the school's own page:
  "Season Record Overall 19-5-1". Its result rows, scrimmages excluded, are 19 W, 5 L, 1 T, ending
  with the Oct 25 loss at Charlotte Country Day, 0-1.
- https://clshawks.com/sports/field-hockey/schedule/2024-25 (HTTP 200): "Overall 15-9".
  https://clshawks.com/sports/field-hockey/schedule/2023-24 (HTTP 200): "Overall 14-6".
- The other five win-percentage bars match MaxPreps history exactly (volleyball 13-11, 18-6,
  29-2; boys basketball 14-14, 12-14, 19-10; baseball 12-13, 18-6-1, 14-12; football 2-8, 8-3,
  7-4; girls basketball not re-read). Field hockey is the only bar off that basis.
- Matrix against the Wells Fargo Cup point sources (round 6's LAT-V3 check, re-run): every point
  source year inside '23–24 to '25–26 has its matching STATE or RUNNER-UP cell, and no matrix
  STATE cell lacks a point source.

### Re-verification 2026-12-06 (plan consistency7, implement)

The user ruled 2026-12-06 that the school's own live figures win over MaxPreps for all six win-%
bars. Each sport's schedule page on the school's athletics site was read with curl (HTTP 200; the
volleyball slug is `womens-volleyball`, the bare `volleyball` path 302s to the home page). Each page
prints "Season Record Overall W-L[-T]":

| Sport | 2023-24 | 2024-25 | 2025-26 | Three seasons | MaxPreps basis it replaces |
|---|---|---|---|---|---|
| Volleyball | 12-9 | 17-6 | 29-2 | 58–17 | 13-11, 18-6, 29-2 (60–19) |
| Field hockey | 14-6 | 15-9 | 19-5-1 | 48–20–1 | 14-6, 11-8, 16-5 (41–19); card had 42–19 |
| Girls basketball | 13-12 | 17-9 | 22-7 | 52–28 | same total (52–28) |
| Baseball | 12-13 | 18-6 | 14-12 | 44–31 | 12-13, 18-6-1, 14-12 (44–31–1) |
| Boys basketball | 14-14 | 12-14 | 19-10 | 45–38 | same (45–38) |
| Football | 2-7 | 8-3 | 7-4 | 17–14 | 2-8, 8-3, 7-4 (17–15) |

URLs: https://clshawks.com/sports/womens-volleyball/schedule/2023-24 (and /2024-25, /2025-26);
https://clshawks.com/sports/field-hockey/schedule/2023-24 (…); https://clshawks.com/sports/womens-basketball/schedule/2023-24 (…);
https://clshawks.com/sports/baseball/schedule/2023-24 (…); https://clshawks.com/sports/mens-basketball/schedule/2023-24 (…);
https://clshawks.com/sports/football/schedule/2023-24 (…). Each season's dates were checked to be the
season the label names (fall 2023 for football and volleyball 2023-24, spring 2024 for baseball 2023-24).

- Win percentage is W ÷ (W + L), ties left out, the formula every existing bar used (baseball
  44–31–1 at .587, field hockey 42–19 at .689). So: volleyball .773, field hockey .706, girls
  basketball .650, baseball .587, boys basketball .542, football .548.
- One caveat, recorded rather than resolved: the 2023 football page lists the Oct 27 game at
  Providence Day with no score, so its "2-7" counts nine games where MaxPreps counts ten (2-8). The
  ruling (the school's own figure wins) is applied as written.
- The volleyball and field hockey matrix cells restate these seasons, so they move to the school's
  figures too: volleyball 12–9 and 17–6 ('23–24, '24–25), field hockey 15–9 ('24–25) and 19–5–1
  ('25–26).

### Re-verification 2026-12-06 (plan consistency7, three-season win-% bars)

Ties now count half at every school, as the school's own pages compute it ("19-5-1", PCT .780): field hockey 48–20–1 is (48 + 0.5) ÷ 69 = .703 (was .706). No other Latin bar has a tie.

### Re-verification 2026-12-06 (plan consistency8, self-scan)

Read with curl on 2026-12-06 (HTTP 200, no redirects). Only team records were read.

- https://clshawks.com/sports/womens-lacrosse/schedule/2023-24: "Overall 15-3".
  https://clshawks.com/sports/womens-lacrosse/schedule/2024-25: "Overall 12-8".
  https://clshawks.com/sports/womens-lacrosse/schedule/2025-26: "Overall 10-13". All three agree
  with the Winning Record cells (STATE 15–3, SEMIFINAL 12–8, RUNNER-UP 10–13), so the 2026
  runner-up cell carries the school's season-ending record, not a bracket figure.
- https://archives.ncisaa.org/index.php?sport=21&years=2024-2025, Division I Softball: "#4 Charlotte
  Latin School (16-4)" in the final, "Game 1 - Charlotte Christian 3, Charlotte Latin 2", "Game 2 -
  Charlotte Christian 3, Charlotte Latin 1". So Latin was the 2025 Division I softball runner-up
  (the 2024–25 season). The Winning Record matrix has no softball row; the Wells Fargo Cup Standings
  record already lists this finish as "confirmed but left off" the point sources.
- The win-percentage line in section 2 above still reads field hockey "(.706)"; the card and the
  three-season note above use .703 (ties counted half).

### Re-verification 2026-12-07 (plan consistency8, implement)

- LAT-X1: the matrix and win-% summary near the top of this record now match the card. Field
  hockey reads .703 ((48 + 0.5) ÷ 69, ties half), girls lacrosse 2024–25 reads SEMIFINAL 12–8 and
  boys swimming 2025–26 reads — (no posted result), as corrected in earlier rounds.
- Softball (user ruling 2026-12-06): NCISAA Division I brackets, fetched by curl (HTTP 200):
  - https://archives.ncisaa.org/index.php?sport=21&years=2023-2024 — "#7 Charlotte Latin School
    (7-8)" beat Saint Mary's 15-0 in the first round, then lost 3-0 to "#2 North Raleigh Christian
    Academy" in the quarterfinal. Card cell: NONE.
  - https://archives.ncisaa.org/index.php?sport=21&years=2024-2025 — "#4 Charlotte Latin School"
    reached the final series: "Game 1 - Charlotte Christian 3, Charlotte Latin 2 | Game 2 -
    Charlotte Christian 3, Charlotte Latin 1". Card cell: RUNNER-UP.
  - https://archives.ncisaa.org/index.php?sport=21&years=2025-2026 — "#6 Charlotte Latin School
    (7-12)" won its first-round game 14-4, then lost 4-1 to "#3 Metrolina Christian Academy" in the
    quarterfinal. Card cell: NONE.
  The Softball row is appended after Boys Tennis in the Winning Record matrix, with no record in
  the runner-up cell. The 2024-25 bracket is in the card's sources. Softball's 2025–26 title went
  to Covenant Day, as `didNotWin` already says. The Cup point list is unchanged.
