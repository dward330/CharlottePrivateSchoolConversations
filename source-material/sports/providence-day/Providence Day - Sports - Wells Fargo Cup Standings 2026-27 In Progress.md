# Providence Day - Sports - Wells Fargo Cup Standings 2026-27 In Progress

## Method

Retrieved 2027-01-01 with curl from the NCISAA's Current Standings page, while planning `/wells-fargo-cup`'s refresh mode (plan `cuprefresh`). Rows were transcribed by script from the published tables.

**These are not final.** Only the fall column is filled in; winter and spring are blank for every school in all four classes. Nothing in this file belongs in the Cup ledger (`src/data/wellsFargoCup.ts`) or on a card, which hold finished seasons only. When the final 2026–27 table posts, its record replaces this file.

This file holds 4A, the class of seven roster schools: Providence Day, Charlotte Latin, Charlotte Country Day, Cannon, Covenant Day, Charlotte Christian and Carmel Christian. 2A and 3A are in Davidson Day's file of the same name. Against 2025–26, Greensboro Day and Gaston Christian are new to 4A and Forsyth Country Day has left it.

In the same pass all six final seasons were fetched and compared with the ledger: all 407 NCISAA rows in `CUP_RECORDS` match on class, place, tie, splits and total.

A blank place is copied as "(blank)". The association prints 0 points for those schools. A dash in Winter and Spring means the cell was empty.

Sources:

- 2026–27 current standings: https://www.ncisaa.org/recognition/wells-fargo-cup/current-champions/
- 2025–26 final standings, moved to its own page by this date: https://www.ncisaa.org/recognition/wells-fargo-cup/past-champions-2025-2026/

## Wells Fargo Cup 4A standings, 2026–27, fall points only

| Place | School | Fall | Winter | Spring | Total |
|---|---|---|---|---|---|
| 1 | Charlotte Latin School | 285 | — | — | 285 |
| 2 | Providence Day School | 242.5 | — | — | 242.5 |
| 3 | Charlotte Country Day School | 230 | — | — | 230 |
| 4 | Durham Academy | 187.5 | — | — | 187.5 |
| 5 | Cary Academy | 167.5 | — | — | 167.5 |
| 6 | Christ School | 125 | — | — | 125 |
| 7 | Rabun Gap School | 110 | — | — | 110 |
| 8 | North Raleigh Christian Academy | 107.5 | — | — | 107.5 |
| T9 | Cannon School | 105 | — | — | 105 |
| T9 | Greensboro Day School | 105 | — | — | 105 |
| T9 | Covenant Day School | 105 | — | — | 105 |
| 12 | Ravenscroft School | 100 | — | — | 100 |
| 13 | Wesleyan Christian Academy | 60 | — | — | 60 |
| 14 | Metrolina Christian Academy | 47.5 | — | — | 47.5 |
| 15 | Charlotte Christian School | 22.5 | — | — | 22.5 |
| (blank) | Gaston Christian School | 0 | — | — | 0 |
| (blank) | Carmel Christian School | 0 | — | — | 0 |
| (blank) | Saint Mary’s School | 0 | — | — | 0 |
