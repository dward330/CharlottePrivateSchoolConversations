# Providence Day - Sports - Wells Fargo Cup Standings 2020-2026

## Method

Retrieved 2026-10-31 with curl from the NCISAA's own Wells Fargo Cup pages, for the planned Wells Fargo Cup card (plan `wellsfargocup`). Rows below are transcribed from the published tables and machine-checked: fall + winter + spring equals the published total for all 132 school rows here (the 60 roster rows and the 72 for the rest of the 4A field). Two rows in other divisions do not sum as published: 2021–22 1A Victory Christian Center and 2021–22 2A Westminster Catawba Christian. Neither school is in this file. No figure here is an estimate, so `isEstimate` is false on every row.

**This file supersedes the Gemini report** (`charlotte_schools_wells_fargo_cup_comprehensive_report.md`, supplied by the user 2026-10-31). Against the official tables its matrix matched 10 of 60 school-season cells on classification + place + points: all ten 2025–26 cells, and none of the 50 cells for 2020–21 through 2024–25. Consequences: Providence Day is 5 of 6, not 6 of 6 (Charlotte Country Day won 4A in 2021–22 with 682.5; PD finished 3rd with 627.5); PD's peak is 782.5 in 2022–23, not 772.5 in 2023–24; Gaston Day won 2A in 2021–22 (the report says no titles); Carmel Christian stayed in 4A in 2024–25 (the report says 3A, 3rd); Hickory Grove Christian was 3A in all six years (the report says 4A in 2024–25). Every `~` in the report is resolved by a published figure.

Other report claims that failed: Conference Cup points do NOT feed the NCHSAA State Cup (NCHSAA: "State Cup points are determined totally separately from Conference Cup points"); cheerleading is not on the NCISAA's sport list; PD football was the 2025 state CHAMPION, not a finalist (WBTV; 13-0); PD girls lacrosse titles are 2025 and 2026, not 2022 and 2023; PD girls soccer titles are 2024-2026, not 2022-2024. The title years used below come from the repo's already-vetted Winning Record data for PD. "Came down to the final event" could not be confirmed and is not used; the 2.5-point margin is published.

Published oddities are copied as published: in 2022–23 4A Carmel Christian is listed 14th with 142.5, below Wesleyan's 14th with 147.5; in 2024–25 3A the list runs T7, T7, 8 and Hickory Grove sits at 12. 2019–20 is left out because the season was cut short (spring is DNF). PD's school-stated count of 12 Cups through 2024–25, "4th Cup Title in five years", agrees with these tables. The results table holds the app's roster; the following table holds the rest of the 4A field, so Providence Day's table shows the whole division, including Metrolina Christian, a Charlotte 4A school outside the roster.

Seen 2027-01-01 (plan `cuprefresh`): the NCISAA moved its 2025–26 table to its own page, `past-champions-2025-2026/`, and `current-champions/` now shows the unfinished 2026–27 season. The source link below is updated, and every 2025–26 row on the moved page still matches the ledger.

### Re-verification 2027-01-02 (plan `consistency11`, implement)

The point-source list was six sports long because it was first taken from the Winning Record card, which covers three seasons and only some sports. It is now read the way the other 4A records were: every NCISAA sport Providence Day plays, every season from 2020–21 to 2025–26. That adds ten sports and, for three sports already listed, more years.

**A line this file used to carry was wrong.** It said track and cross country were not listed because no retrieved source supported them. Official timing and the NCISAA's own results do: two boys cross country titles, one girls cross country title, three boys track titles and two girls track titles.

The claim above that the girls soccer titles are "2024-2026, not 2022-2024" was about the Gemini report's three-year run. The NCISAA brackets also show titles in 2021 and 2022, with a lost final in 2023.

**HighSchoolOT's 2024 girls golf story disagrees with itself on the margin, not on the finish.** Its text says Durham Academy won by four strokes, and its table prints 461 to Providence Day's 474. Both put Providence Day second, which is all the card uses, so no margin is printed. Its 2026 girls swimming story does the same: the text says "88 points clear" above a table reading 420 to 328, which is 92. The Winning Record card used to print the 88 and now prints only the two scores.

**What was not read, and why it cannot change the list.** `ncisaa.shotstat.com`, which hosts the NCISAA's golf scoreboards, does not resolve from this environment, so girls golf places for 2021–2023 and boys golf places for 2022–2025 were not read. The published Cup points settle them. A runner-up scores 45, or 42.5 when two schools tie for second. The finishes confirmed above, with the lost quarterfinals and semifinals in the brackets, leave less than that:

- Girls golf: none in fall 2021, at most 20 points in fall 2022 and 25 in fall 2023. So 2024 and 2025 are its only runner-up years. Providence Day was outside the top eight in 2020.
- Boys golf: none in spring 2022, 2023, 2024 or 2025. Providence Day was not on the 4A list in 2021 and was 10th in 2026. So it has no runner-up season.

Boys swimming 2026 was not read either, and one runner-up season would not list it. No runner-up's season record is typed: a bracket prints the record going into the final.

Sources read, beyond those listed below:

- NCISAA results archive: https://archives.ncisaa.org/ (per sport: `index.php?sport=<id>&years=<yyyy-yyyy>`; ids: baseball 1, cross country 2, boys golf 7, boys soccer 8, field hockey 9, girls tennis 11, volleyball 12, boys basketball 13, wrestling 14, swimming 15, boys tennis 16, girls soccer 17, boys lacrosse 18, girls lacrosse 19, girls golf 20, softball 21, track 22, girls basketball 23, football 31)
- 2020 cross country: http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_XC_Championships_2020/
- 2021 cross country: http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_XC_Championships_2021/
- 2022 cross country, 4A girls and boys: https://nc.milesplit.com/meets/503458-ncisaa-state-xc-championships-2022/results/861203/raw and https://nc.milesplit.com/meets/503458-ncisaa-state-xc-championships-2022/results/861204/raw
- 2023 cross country: http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_Cross_Country_Championships_2023/
- 2024 cross country: http://results.tfmeetpro.com/Mitchell_Timing/NCISAA_XC_Championships_2024/
- 2025 cross country, 4A boys and girls: https://nc.milesplit.com/meets/711485-ncisaa-state-xc-championships-2025/results/1235854/raw and https://nc.milesplit.com/meets/711485-ncisaa-state-xc-championships-2025/results/1235904/raw
- 2021 track: https://admin.ncisaa.org/uploads/NCISAA%20D1%20Results.pdf
- 2022 track: https://news.yahoo.com/ncisaa-saturday-rewind-weather-delays-210719781.html and https://www.christschool.org/article/track-claims-five-gold-medals-places-2nd-state-track-meet
- 2023 track: https://nc.milesplit.com/meets/555797-ncisaa-division-i-state-championships-2023/results/938443/raw
- 2024 track: https://sports.yahoo.com/super-saturday-seven-charlotte-area-011100010.html, https://www.christschool.org/article/track-ends-school-year-state-championship and https://www.highschoolot.com/story/charlotte-country-day-claims-ncisaa-d1-girls-track-field-championship/21454823/
- 2025 track: https://admin.ncisaa.org/uploads/Docs/NCISAA%20D1%20Final%20Results.pdf
- 2023 wrestling: https://admin.ncisaa.org/uploads/Docs/Wrestling%20Team%20scores-2023.pdf
- 2024 wrestling: https://ca.news.yahoo.com/charlotte-latin-wins-ncisaa-high-050000023.html
- 2025 wrestling: https://www.highschoolot.com/story/metrolina-christian-takes-ncisaa-wrestling-championship-by-one-point/21863211/
- 2026 wrestling: https://www.highschoolot.com/story/ncisaa-2026-wrestling-championship-coverage-results-placers/22322289/
- 2025 swimming: https://admin.ncisaa.org/uploads/SWIMMING/2025/division%201%20scores.pdf
- 2024 girls golf: https://www.highschoolot.com/story/sophomore-jenna-kim-3-peats-ncisaa-di-girls-golf-title-as-does-durham-academy/21683327/
- 2025 girls golf: https://admin.ncisaa.org/uploads/25-26%20Championship%20Logos/NCISAA%20Division%20I%20Girls%20Golf%20Team%20Results.pdf
- 2021 boys golf, 4A team results: https://admin.ncisaa.org/uploads/2021%20Boys%20Golf%20Championship%20Scores%20-%204A%20Team%20Results%20%281%29.pdf
- 2026 boys golf: https://www.highschoolot.com/story/the-2026-ncisaa-4a-boys-golf-championships-scores-and-top-ten-results/22357812/

Sources:

- 2020–21 standings: https://www.ncisaa.org/recognition/wells-fargo-cup/past-champions/past-champions-2020-2021/
- 2021–22 standings: https://www.ncisaa.org/recognition/wells-fargo-cup/past-champions/past-champions-2021-2022/
- 2022–23 standings: https://www.ncisaa.org/recognition/wells-fargo-cup/past-champions/past-champions-2022-2023/
- 2023–24 standings: https://www.ncisaa.org/recognition/wells-fargo-cup/pastchampions2023-2024/
- 2024–25 standings: https://www.ncisaa.org/recognition/wells-fargo-cup/past-champions-2024-2025/
- 2025–26 standings: https://www.ncisaa.org/recognition/wells-fargo-cup/past-champions-2025-2026/
- Scoring and history: https://www.ncisaa.org/recognition/wells-fargo-cup/history/
- NCISAA sport list: https://www.ncisaa.org/sports/
- 2025–26 NCISAA champions by sport: https://www.highschoolot.com/story/the-2025-26-ncisaa-team-state-champions-in-every-sport/22322092/
- PD 2025 football title: https://www.wbtv.com/2025/11/22/providence-day-tops-christian-42-6-ncisaa-division-i-state-championship/
- NCHSAA 2025–26 Cup winners (the association's own post, top five per class): https://www.nchsaa.org/2025-2026-wells-fargo-cup-champions/
- NCHSAA press release as reprinted: https://varsitync.com/article/nchsaa-announces-wells-fargo-cup-winners-for-2025-2026
- NCHSAA scoring: https://www.nchsaa.org/calculating-state-cup-points/

## Wells Fargo Cup results by school

| School | Association | Class | Season | Place | Fall | Winter | Spring | Total |
|---|---|---|---|---|---|---|---|---|
| Providence Day | NCISAA | 4A | 2020–21 | 1 | 267.5 | 157.5 | 245 | 670 |
| Providence Day | NCISAA | 4A | 2021–22 | 3 | 192.5 | 165 | 270 | 627.5 |
| Providence Day | NCISAA | 4A | 2022–23 | 1 | 250 | 175 | 357.5 | 782.5 |
| Providence Day | NCISAA | 4A | 2023–24 | 1 | 257.5 | 195 | 305 | 757.5 |
| Providence Day | NCISAA | 4A | 2024–25 | 1 | 217.5 | 180 | 252.5 | 650 |
| Providence Day | NCISAA | 4A | 2025–26 | 1 | 222.5 | 200 | 270 | 692.5 |
| Charlotte Latin | NCISAA | 4A | 2020–21 | 3 | 165 | 157.5 | 212.5 | 535 |
| Charlotte Latin | NCISAA | 4A | 2021–22 | 2 | 185 | 197.5 | 272.5 | 655 |
| Charlotte Latin | NCISAA | 4A | 2022–23 | 2 | 180 | 185 | 247.5 | 612.5 |
| Charlotte Latin | NCISAA | 4A | 2023–24 | 3 | 137.5 | 162.5 | 212.5 | 512.5 |
| Charlotte Latin | NCISAA | 4A | 2024–25 | 2 | 225 | 147.5 | 267.5 | 640 |
| Charlotte Latin | NCISAA | 4A | 2025–26 | 2 | 277.5 | 205 | 207.5 | 690 |
| Charlotte Country Day | NCISAA | 4A | 2020–21 | 2 | 237.5 | 107.5 | 300 | 645 |
| Charlotte Country Day | NCISAA | 4A | 2021–22 | 1 | 272.5 | 87.5 | 322.5 | 682.5 |
| Charlotte Country Day | NCISAA | 4A | 2022–23 | 3 | 235 | 150 | 185 | 570 |
| Charlotte Country Day | NCISAA | 4A | 2023–24 | 2 | 272.5 | 132.5 | 285 | 690 |
| Charlotte Country Day | NCISAA | 4A | 2024–25 | 3 | 265 | 127.5 | 155 | 547.5 |
| Charlotte Country Day | NCISAA | 4A | 2025–26 | 3 | 237.5 | 142.5 | 222.5 | 602.5 |
| Cannon | NCISAA | 4A | 2020–21 | 4 | 98.75 | 190 | 175 | 463.75 |
| Cannon | NCISAA | 4A | 2021–22 | 5 | 85 | 140 | 192.5 | 417.5 |
| Cannon | NCISAA | 4A | 2022–23 | 5 | 115 | 107.5 | 167.5 | 390 |
| Cannon | NCISAA | 4A | 2023–24 | 4 | 115 | 112.5 | 142.5 | 370 |
| Cannon | NCISAA | 4A | 2024–25 | 5 | 60 | 117.5 | 202.5 | 380 |
| Cannon | NCISAA | 4A | 2025–26 | 5 | 80 | 97.5 | 230 | 407.5 |
| Charlotte Christian | NCISAA | 4A | 2020–21 | 9 | 70 | 75 | 192.5 | 337.5 |
| Charlotte Christian | NCISAA | 4A | 2021–22 | 7 | 102.5 | 37.5 | 180 | 320 |
| Charlotte Christian | NCISAA | 4A | 2022–23 | 9 | 67.5 | 30 | 207.5 | 305 |
| Charlotte Christian | NCISAA | 4A | 2023–24 | 5 | 97.5 | 50 | 215 | 362.5 |
| Charlotte Christian | NCISAA | 4A | 2024–25 | 6 | 82.5 | 35 | 260 | 377.5 |
| Charlotte Christian | NCISAA | 4A | 2025–26 | 8 | 67.5 | 45 | 235 | 347.5 |
| Covenant Day | NCISAA | 4A | 2020–21 | 14 | 142.5 | 15 | 15 | 172.5 |
| Covenant Day | NCISAA | 4A | 2021–22 | 11 | 132.5 | 22.5 | 60 | 215 |
| Covenant Day | NCISAA | 4A | 2022–23 | 8 | 205 | 0 | 117.5 | 322.5 |
| Covenant Day | NCISAA | 4A | 2023–24 | 10 | 137.5 | 37.5 | 127.5 | 302.5 |
| Covenant Day | NCISAA | 4A | 2024–25 | 10 | 145 | 22.5 | 127.5 | 295 |
| Covenant Day | NCISAA | 4A | 2025–26 | 15 | 67.5 | 0 | 117.5 | 185 |
| Carmel Christian | NCISAA | 4A | 2020–21 | 15 | 65 | 45 | 45 | 155 |
| Carmel Christian | NCISAA | 4A | 2021–22 | T14 | 75 | 50 | 80 | 205 |
| Carmel Christian | NCISAA | 4A | 2022–23 | 14 | 75 | 45 | 22.5 | 142.5 |
| Carmel Christian | NCISAA | 4A | 2023–24 | 15 | 30 | 42.5 | 60 | 132.5 |
| Carmel Christian | NCISAA | 4A | 2024–25 | 15 | 37.5 | 70 | 95 | 202.5 |
| Carmel Christian | NCISAA | 4A | 2025–26 | 16 | 37.5 | 62.5 | 60 | 160 |
| Davidson Day | NCISAA | 2A | 2020–21 | 9 | 95 | 50 | 37.5 | 182.5 |
| Davidson Day | NCISAA | 2A | 2021–22 | 3 | 162.5 | 45 | 152.5 | 360 |
| Davidson Day | NCISAA | 2A | 2022–23 | 3 | 110 | 55 | 137.5 | 302.5 |
| Davidson Day | NCISAA | 2A | 2023–24 | 1 | 237.5 | 95 | 165 | 497.5 |
| Davidson Day | NCISAA | 3A | 2024–25 | 2 | 167.5 | 62.5 | 137.5 | 367.5 |
| Davidson Day | NCISAA | 3A | 2025–26 | 8 | 90 | 37.5 | 140 | 267.5 |
| Gaston Day | NCISAA | 2A | 2020–21 | 2 | 120 | 75 | 107.5 | 302.5 |
| Gaston Day | NCISAA | 2A | 2021–22 | 1 | 175 | 87.5 | 132.5 | 395 |
| Gaston Day | NCISAA | 2A | 2022–23 | 4 | 117.5 | 72.5 | 95 | 285 |
| Gaston Day | NCISAA | 2A | 2023–24 | 4 | 150 | 35 | 95 | 280 |
| Gaston Day | NCISAA | 2A | 2024–25 | 7 | 185 | 30 | 17.5 | 232.5 |
| Gaston Day | NCISAA | 2A | 2025–26 | 6 | 145 | 45 | 42.5 | 232.5 |
| Hickory Grove Christian | NCISAA | 3A | 2020–21 | 16 | 22.5 | 22.5 | 87.5 | 132.5 |
| Hickory Grove Christian | NCISAA | 3A | 2021–22 | T13 | 20 | 22.5 | 102.5 | 145 |
| Hickory Grove Christian | NCISAA | 3A | 2022–23 | 8 | 85 | 22.5 | 130 | 237.5 |
| Hickory Grove Christian | NCISAA | 3A | 2023–24 | 15 | 62.5 | 0 | 85 | 147.5 |
| Hickory Grove Christian | NCISAA | 3A | 2024–25 | 12 | 67.5 | 0 | 87.5 | 155 |
| Hickory Grove Christian | NCISAA | 3A | 2025–26 | 18 | 25 | 22.5 | 62.5 | 110 |
| Charlotte Catholic | NCHSAA | 6A | 2025–26 | 1 | — | — | — | 655 |

Charlotte Catholic beat Watauga (580) and East Chapel Hill (515) for the 2025–26 NCHSAA 6A Cup. Its earlier seasons are not verified here and stay out of the ledger until that school's card is built.

## Wells Fargo Cup results for the rest of the 4A field

Every school outside the app's roster that competed in NCISAA 4A in any of these six seasons, with all six seasons shown. Forsyth Country Day moved up to 4A in 2024–25; Greensboro Day and Wake Christian moved down to 3A in 2022–23.

| School | Class | Season | Place | Fall | Winter | Spring | Total |
|---|---|---|---|---|---|---|---|
| Cary Academy | 4A | 2020–21 | 6 | 172.5 | 95 | 145 | 412.5 |
| Cary Academy | 4A | 2021–22 | 6 | 155 | 130 | 115 | 400 |
| Cary Academy | 4A | 2022–23 | 7 | 167.5 | 120 | 72.5 | 360 |
| Cary Academy | 4A | 2023–24 | 8 | 110 | 102.5 | 130 | 342.5 |
| Cary Academy | 4A | 2024–25 | 9 | 162.5 | 80 | 82.5 | 325 |
| Cary Academy | 4A | 2025–26 | 7 | 150 | 112.5 | 110 | 372.5 |
| Christ School | 4A | 2020–21 | 11 | 75 | 20 | 125 | 220 |
| Christ School | 4A | 2021–22 | 12 | 50 | 42.5 | 120 | 212.5 |
| Christ School | 4A | 2022–23 | 10 | 87.5 | 50 | 145 | 282.5 |
| Christ School | 4A | 2023–24 | 12 | 100 | 50 | 117.5 | 267.5 |
| Christ School | 4A | 2024–25 | 13 | 60 | 50 | 110 | 220 |
| Christ School | 4A | 2025–26 | 10 | 122.5 | 0 | 135 | 257.5 |
| Durham Academy | 4A | 2020–21 | 5 | 240 | 37.5 | 185 | 462.5 |
| Durham Academy | 4A | 2021–22 | 4 | 245 | 65 | 197.5 | 507.5 |
| Durham Academy | 4A | 2022–23 | 4 | 227.5 | 70 | 240 | 537.5 |
| Durham Academy | 4A | 2023–24 | 7 | 182.5 | 50 | 122.5 | 355 |
| Durham Academy | 4A | 2024–25 | 4 | 192.5 | 65 | 207.5 | 465 |
| Durham Academy | 4A | 2025–26 | 4 | 217.5 | 50 | 220 | 487.5 |
| Forsyth Country Day | 3A | 2020–21 | 1 | 112.5 | 117.5 | 352.5 | 582.5 |
| Forsyth Country Day | 3A | 2021–22 | 1 | 150 | 155 | 300 | 605 |
| Forsyth Country Day | 3A | 2022–23 | 1 | 170 | 135 | 287.5 | 592.5 |
| Forsyth Country Day | 3A | 2023–24 | 1 | 180 | 167.5 | 287.5 | 635 |
| Forsyth Country Day | 4A | 2024–25 | 7 | 107.5 | 90 | 177.5 | 375 |
| Forsyth Country Day | 4A | 2025–26 | 6 | 115 | 87.5 | 190 | 392.5 |
| Greensboro Day | 4A | 2020–21 | 12 | 15 | 100 | 82.5 | 197.5 |
| Greensboro Day | 4A | 2021–22 | 13 | 62.5 | 45 | 100 | 207.5 |
| Greensboro Day | 3A | 2022–23 | 2 | 142.5 | 132.5 | 232.5 | 507.5 |
| Greensboro Day | 3A | 2023–24 | 4 | 60 | 115 | 210 | 385 |
| Greensboro Day | 3A | 2024–25 | 1 | 82.5 | 167.5 | 207.5 | 457.5 |
| Greensboro Day | 3A | 2025–26 | 2 | 115 | 117.5 | 187.5 | 420 |
| Metrolina Christian | 4A | 2020–21 | 16 | 15 | 25 | 82.5 | 122.5 |
| Metrolina Christian | 4A | 2021–22 | T14 | 37.5 | 70 | 97.5 | 205 |
| Metrolina Christian | 4A | 2022–23 | 13 | 30 | 62.5 | 110 | 202.5 |
| Metrolina Christian | 4A | 2023–24 | 14 | 82.5 | 45 | 105 | 232.5 |
| Metrolina Christian | 4A | 2024–25 | 8 | 125 | 70 | 167.5 | 362.5 |
| Metrolina Christian | 4A | 2025–26 | 11 | 55 | 35 | 137.5 | 227.5 |
| North Raleigh Christian | 4A | 2020–21 | 8 | 100 | 75 | 180 | 355 |
| North Raleigh Christian | 4A | 2021–22 | 9 | 100 | 60 | 85 | 245 |
| North Raleigh Christian | 4A | 2022–23 | 12 | 95 | 37.5 | 110 | 242.5 |
| North Raleigh Christian | 4A | 2023–24 | 11 | 112.5 | 22.5 | 155 | 290 |
| North Raleigh Christian | 4A | 2024–25 | 16 | 95 | 0 | 60 | 155 |
| North Raleigh Christian | 4A | 2025–26 | 12 | 95 | 57.5 | 67.5 | 220 |
| Rabun Gap | 4A | 2020–21 | 13 | 120 | 20 | 37.5 | 177.5 |
| Rabun Gap | 4A | 2021–22 | 10 | 130 | 70 | 37.5 | 237.5 |
| Rabun Gap | 4A | 2022–23 | 11 | 87.5 | 107.5 | 67.5 | 262.5 |
| Rabun Gap | 4A | 2023–24 | 13 | 95 | 62.5 | 90 | 247.5 |
| Rabun Gap | 4A | 2024–25 | 14 | 100 | 52.5 | 60 | 212.5 |
| Rabun Gap | 4A | 2025–26 | 9 | 122.5 | 60 | 85 | 267.5 |
| Ravenscroft | 4A | 2020–21 | 7 | 107.5 | 135 | 122.5 | 365 |
| Ravenscroft | 4A | 2021–22 | 8 | 45 | 80 | 142.5 | 267.5 |
| Ravenscroft | 4A | 2022–23 | 6 | 120 | 122.5 | 135 | 377.5 |
| Ravenscroft | 4A | 2023–24 | 6 | 130 | 145 | 82.5 | 357.5 |
| Ravenscroft | 4A | 2024–25 | 12 | 57.5 | 95 | 72.5 | 225 |
| Ravenscroft | 4A | 2025–26 | 14 | 85 | 55 | 52.5 | 192.5 |
| Saint Mary’s | 4A | 2020–21 | 18 | 0 | 0 | 22.5 | 22.5 |
| Saint Mary’s | 4A | 2021–22 | 17 | 85 | 0 | 22.5 | 107.5 |
| Saint Mary’s | 4A | 2022–23 | 15 | 85 | 0 | 22.5 | 107.5 |
| Saint Mary’s | 4A | 2023–24 | 16 | 62.5 | 0 | 37.5 | 100 |
| Saint Mary’s | 4A | 2024–25 | 17 | 0 | 0 | 22.5 | 22.5 |
| Saint Mary’s | 4A | 2025–26 | 17 | 0 | 0 | 22.5 | 22.5 |
| Wake Christian | 4A | 2020–21 | 17 | 22.5 | 0 | 22.5 | 45 |
| Wake Christian | 4A | 2021–22 | 18 | 37.5 | 0 | 0 | 37.5 |
| Wake Christian | 3A | 2022–23 | 10 | 107.5 | 0 | 110 | 217.5 |
| Wake Christian | 3A | 2023–24 | 14 | 60 | 0 | 120 | 180 |
| Wake Christian | 3A | 2024–25 | 18 | 37.5 | 0 | 65 | 102.5 |
| Wake Christian | 3A | 2025–26 | 9 | 90 | 30 | 145 | 265 |
| Wesleyan Christian | 4A | 2020–21 | 10 | 122.5 | 45 | 105 | 272.5 |
| Wesleyan Christian | 4A | 2021–22 | 16 | 37.5 | 37.5 | 45 | 120 |
| Wesleyan Christian | 4A | 2022–23 | 14 | 37.5 | 37.5 | 72.5 | 147.5 |
| Wesleyan Christian | 4A | 2023–24 | 9 | 82.5 | 75 | 152.5 | 310 |
| Wesleyan Christian | 4A | 2024–25 | 11 | 60 | 97.5 | 87.5 | 245 |
| Wesleyan Christian | 4A | 2025–26 | 13 | 75 | 70 | 60 | 205 |

## Wells Fargo Cup division leaders

First and second place in each division, including schools we do not cover, because a selected school's nearest rival can be one of them.

| Class | Season | Place | School | Fall | Winter | Spring | Total |
|---|---|---|---|---|---|---|---|
| 2A | 2020–21 | 1 | The O'Neal School | 112.5 | 102.5 | 120 | 335 |
| 2A | 2020–21 | 2 | Gaston Day | 120 | 75 | 107.5 | 302.5 |
| 3A | 2020–21 | 1 | Forsyth Country Day | 112.5 | 117.5 | 352.5 | 582.5 |
| 3A | 2020–21 | 2 | Cary Christian | 180 | 110 | 200 | 490 |
| 4A | 2020–21 | 1 | Providence Day School | 267.5 | 157.5 | 245 | 670 |
| 4A | 2020–21 | 2 | Charlotte Country Day School | 237.5 | 107.5 | 300 | 645 |
| 2A | 2021–22 | 1 | Gaston Day School | 175 | 87.5 | 132.5 | 395 |
| 2A | 2021–22 | 2 | The O’Neal School | 110 | 125 | 157.5 | 392.5 |
| 3A | 2021–22 | 1 | Forsyth Country Day School | 150 | 155 | 300 | 605 |
| 3A | 2021–22 | 2 | Cape Fear Academy | 177.5 | 117.5 | 230 | 525 |
| 4A | 2021–22 | 1 | Charlotte Country Day School | 272.5 | 87.5 | 322.5 | 682.5 |
| 4A | 2021–22 | 2 | Charlotte Latin School | 185 | 197.5 | 272.5 | 655 |
| 2A | 2022–23 | 1 | The O’Neal School | 130 | 102.5 | 90 | 322.5 |
| 2A | 2022–23 | 2 | Trinity Academy | 147.5 | 47.5 | 110 | 305 |
| 3A | 2022–23 | 1 | Forsyth Country Day School | 170 | 135 | 287.5 | 592.5 |
| 3A | 2022–23 | 2 | Greensboro Day School | 142.5 | 132.5 | 232.5 | 507.5 |
| 4A | 2022–23 | 1 | Providence Day School | 250 | 175 | 357.5 | 782.5 |
| 4A | 2022–23 | 2 | Charlotte Latin School | 180 | 185 | 247.5 | 612.5 |
| 2A | 2023–24 | 1 | Davidson Day School | 237.5 | 95 | 165 | 497.5 |
| 2A | 2023–24 | 2 | The O’Neal School | 87.5 | 130 | 155 | 372.5 |
| 3A | 2023–24 | 1 | Forsyth Country Day School | 180 | 167.5 | 287.5 | 635 |
| 3A | 2023–24 | 2 | Cape Fear Academy | 162.5 | 47.5 | 197.5 | 407.5 |
| 4A | 2023–24 | 1 | Providence Day School | 257.5 | 195 | 305 | 757.5 |
| 4A | 2023–24 | 2 | Charlotte Country Day School | 272.5 | 132.5 | 285 | 690 |
| 2A | 2024–25 | 1 | Caldwell Academy | 157.5 | 110 | 157.5 | 425 |
| 2A | 2024–25 | 2 | Rocky Mount Academy | 112.5 | 70 | 197.5 | 380 |
| 3A | 2024–25 | 1 | Greensboro Day School | 82.5 | 167.5 | 207.5 | 457.5 |
| 3A | 2024–25 | 2 | Davidson Day School | 167.5 | 62.5 | 137.5 | 367.5 |
| 4A | 2024–25 | 1 | Providence Day School | 217.5 | 180 | 252.5 | 650 |
| 4A | 2024–25 | 2 | Charlotte Latin School | 225 | 147.5 | 267.5 | 640 |
| 2A | 2025–26 | 1 | Caldwell Academy | 150 | 152.5 | 180 | 482.5 |
| 2A | 2025–26 | 2 | Burlington Christian Academy | 107.5 | 0 | 275 | 382.5 |
| 3A | 2025–26 | 1 | Cape Fear Academy | 170 | 57.5 | 222.5 | 450 |
| 3A | 2025–26 | 2 | Greensboro Day School | 115 | 117.5 | 187.5 | 420 |
| 4A | 2025–26 | 1 | Providence Day School | 222.5 | 200 | 270 | 692.5 |
| 4A | 2025–26 | 2 | Charlotte Latin School | 277.5 | 205 | 207.5 | 690 |

## Wells Fargo Cup scoring

NCISAA: the top eight in each State Championship score 50, 45, 40, 35, 30, 25, 20 and 15. The rule applies to sports that compete by division as well as by classification. In a tie, the points are divided evenly among the schools involved, so two losing semifinalists each receive 37.5 and quarterfinalists 22.5. The Cup has been presented since 1985.

NCHSAA: the same 50-to-15 scale for the top eight within a school's classification, plus 5 points per varsity team fielded. For tennis and wrestling, only Dual Team Tournament advancement counts. Conference Cup points are separate. The Cup carried the Wachovia name before Wells Fargo acquired the bank.

## Wells Fargo Cup sports by association

NCISAA, Fall. Boys: Cross Country, Football (11-man), Football (8-man), Soccer. Girls: Cross Country, Field Hockey, Golf, Tennis, Volleyball.

NCISAA, Winter. Boys: Basketball, Swimming, Wrestling. Girls: Basketball, Swimming.

NCISAA, Spring. Boys: Baseball, Golf, Lacrosse, Tennis, Track and Field. Girls: Lacrosse, Soccer, Softball, Track and Field.

NCHSAA, Fall: Cheerleading, Cross Country, Flag Football, Football, Men's Soccer, Women's Golf, Women's Tennis, Women's Volleyball.

NCHSAA, Winter: Basketball, Indoor Track, Swimming & Diving, Wrestling.

NCHSAA, Spring: Baseball, Lacrosse, Men's Golf, Men's Tennis, Men's Volleyball, Softball, Track & Field, Women's Soccer.

## Wells Fargo Cup point sources for Providence Day

The card lists a sport with one state title, or with two or more runner-up seasons, from 2020–21 to 2025–26. Years are the calendar year of the final.

| Sport | Gender | Term | State titles | Runner-up | Evidence |
|---|---|---|---|---|---|
| Soccer | Girls | Spring | 2021, 2022, 2024, 2025, 2026 | 2023 | Bracket for all six. 2021 beat Charlotte Latin 4–3; 2022 beat Latin 1–0 on penalty kicks; 2023 lost to Latin 2–1 |
| Football (Division I) | Boys | Fall | 2021, 2022, 2023, 2025 | 2024 | Bracket; 2025 also WBTV |
| Track & Field | Boys | Spring | 2021, 2022, 2023 | 2024 | 2021 official results, 151 to Christ School's 107; 2022 143.5 to Christ School's 119.5; 2023 results on MileSplit, 151 to Christ School's 102; 2024 lost to Christ School 124.5 to 112 |
| Track & Field | Girls | Spring | 2021, 2022 | 2023, 2024, 2025 | 2021 official results, 202.5 to 118; 2022 164 to Charlotte Country Day's 134.5; then second to Country Day three times: 2023 160 to 90.5, 2024 138 to 125, 2025 107.5 to 107 |
| Lacrosse | Girls | Spring | 2025, 2026 | 2023 | Bracket; 2023 lost to Latin 18–3 |
| Field Hockey | Girls | Fall | 2020, 2022 | 2021 | Bracket: 2020 beat Country Day 2–0, 2022 beat Covenant Day 2–0, 2021 lost to Country Day 1–0 |
| Cross Country | Boys | Fall | 2020, 2023 | — | Official timing: 2020 51 points to Cary Academy's 70; 2023 87 to Country Day's 90 (low score wins) |
| Lacrosse | Boys | Spring | 2021 | 2023, 2024 | Bracket: 2021 beat Christ School 10–6; lost to Cannon 20–4 and 8–7 |
| Wrestling | Boys | Winter | 2022 | 2021, 2023 | NCISAA archive team results: 2021 187 to Latin's 203; 2022 233 to 172 for Latin and Metrolina; 2023 2nd to Latin |
| Swimming | Girls | Winter | 2026 | 2025 | 2026 HighSchoolOT; 2025 NCISAA team scores, 314 to Country Day's 385 |
| Cross Country | Girls | Fall | 2023 | 2021 | Official timing: 2023 41 to Country Day's 83; 2021 49 to Country Day's 33 |
| Tennis | Girls | Fall | — | 2020, 2023, 2024 | Bracket: lost to Latin 5–2, then Country Day 5–0 and 5–2 |
| Tennis | Boys | Spring | — | 2023, 2024 | Bracket: lost to Cary Academy 5–3 and 5–4 |
| Golf | Girls | Fall | — | 2024, 2025 | 2024 HighSchoolOT team standings, behind Durham Academy; 2025 NCISAA team results, tied with Latin at 476 and lost the tiebreak |
| Basketball | Boys | Winter | — | 2024, 2026 | Bracket |
| Basketball | Girls | Winter | — | 2024, 2026 | Bracket; both lost to Cannon |

One runner-up season only, so not listed: baseball 2023 (lost the series to Wesleyan Christian).

Other team finishes read, none in the top two: boys cross country 5th, 4th, 5th and 11th in 2021, 2022, 2024 and 2025; girls cross country 3rd, 4th, 8th and 5th in 2020, 2022, 2024 and 2025; boys track 3rd in 2025; girls track outside the top three in 2026; wrestling 3rd, 3rd and 5th in 2024–2026; girls swimming 3rd, 4th, 5th and 4th in 2021–2024; boys swimming 4th in 2021 and 2022. Volleyball, boys soccer and softball show no final.
