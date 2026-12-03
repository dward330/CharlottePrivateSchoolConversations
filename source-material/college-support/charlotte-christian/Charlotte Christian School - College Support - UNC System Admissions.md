# Charlotte Christian School — College Support — UNC System Admissions

**Provenance:** Scraped by Claude from the UNC System **Insight** public Tableau
dashboard on **2026-08-19**, and refreshed on **2026-12-01** for the Fall 2026 term (see
`## Refresh log`), using the method recorded in the `nc-admissions-data`
skill (`.claude/skills/nc-admissions-data/reference/METHOD.md`) — headful Chrome
driven over the DevTools Protocol, real mouse events, clear-then-check-one filter
selection, values read from a screenshot because the table is canvas-rendered.

**Why this source matters:** these are *government-published* admissions outcomes per
(high school × campus) pair — not the school's own marketing figure.

## Source

| Field | Value |
|---|---|
| Dashboard | https://insight.northcarolina.edu/t/Public/views/db_freshmen/AppliedAdmittedEnrolled?:embed=y&:isGuestRedirectFromVizportal=y |
| Sheet | `Applied, Admitted, Enrolled` |
| Publisher | The University of North Carolina System — UNC Insight |
| Fetched | 2026-08-19; refreshed 2026-12-01 |
| Dashboard range | Fall 2017 – Fall 2026 (as of 2026-12-01; Fall 2016 – Fall 2025 on 2026-08-19) |
| Dashboard last updated | 11/10/2026 (read 2026-12-01, from the dashboard's *About the Dashboard* tab) |

### Exact filter values used

| Filter | Value |
|---|---|
| NC High School | `Charlotte Christian School` |
| Institution | one of the six below, selected one at a time |
| Recent High School Graduate | `Yes` **and** `No` (the dashboard default — left as-is) |
| General / Specific High School Type | left at `(All)` |
| NC High School District | auto-set to `Not Applicable` by the school selection |
| Terms | Fall 2016 – Fall 2026 (every term the dashboard publishes for the pair; Fall 2016 is kept from the 2026-08-19 scrape) |

The district/type side effects are Tableau relational filtering, documented in the
method file §3.3 — they are not a mis-selection and were not "fixed".

## Per-term counts

Full counts, not just the derived rate: **a rate without its denominator is not
reconstructable.** A `—` cell is what the dashboard left blank — read that as
**not published**, never as zero.

**The Enrolled row reads differently** (checked on the dashboard 2026-12-03, plan
`ncenrolled`): where Enrolled is blank, the dashboard's own Yield Rate row reads 0.0%, so a
blank Enrolled cell means no students from this school enrolled that fall. It is still
recorded `—` here and printed `—` on the card, never `0`, and it adds nothing to the
five-year enrolled sum. The evidence is in the Charlotte Catholic record's `## Method`.

### 1. UNC-Chapel Hill

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 35 | 28 | 42 | 24 | 34 | 28 | 24 | 42 | 31 | 38 | 43 |
| Admitted | 17 | 11 | 14 | 11 | 13 | 8 | 7 | 13 | 8 | 10 | 10 |
| Enrolled | 9 | 8 | 11 | 5 | 10 | 5 | 4 | 10 | 7 | 5 | 5 |
| Admit Rate | 48.6% | 39.3% | 33.3% | 45.8% | 38.2% | 28.6% | 29.2% | 31.0% | 25.8% | 26.3% | 23.3% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

### 2. NC State University

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 32 | 25 | 40 | 27 | 33 | 42 | 44 | 48 | 41 | 31 | 52 |
| Admitted | 18 | 16 | 25 | 14 | 16 | 14 | 17 | 18 | 10 | 14 | 17 |
| Enrolled | 4 | 4 | 11 | 5 | 2 | 3 | 8 | 3 | 5 | 2 | 4 |
| Admit Rate | 56.3% | 64.0% | 62.5% | 51.9% | 48.5% | 33.3% | 38.6% | 37.5% | 24.4% | 45.2% | 32.7% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

### 3. UNC Charlotte

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 19 | 18 | 20 | 26 | 18 | 34 | 18 | 32 | 24 | 11 | 23 |
| Admitted | 14 | 10 | 16 | 21 | 14 | 28 | 17 | 29 | 21 | 8 | 22 |
| Enrolled | 2 | 2 | 4 | 5 | 5 | 8 | 5 | 4 | 4 | 1 | 2 |
| Admit Rate | 73.7% | 55.6% | 80.0% | 80.8% | 77.8% | 82.4% | 94.4% | 90.6% | 87.5% | 72.7% | 95.7% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

### 4. East Carolina University

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 19 | 10 | 11 | 15 | 18 | 26 | 19 | 10 | 16 | 9 | 13 |
| Admitted | 16 | 8 | 11 | 15 | 17 | 26 | 19 | 9 | 15 | 8 | 13 |
| Enrolled | 2 | 1 | 1 | 1 | 5 | 6 | 2 | 1 | 2 | 1 | 2 |
| Admit Rate | 84.2% | 80.0% | 100.0% | 100.0% | 94.4% | 100.0% | 100.0% | 90.0% | 93.8% | 88.9% | 100.0% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

### 5. UNC Wilmington

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 12 | 18 | 15 | 17 | 20 | 29 | 30 | 13 | 22 | 15 | 34 |
| Admitted | 10 | 9 | 9 | 9 | 10 | 10 | 16 | 10 | 18 | 9 | 25 |
| Enrolled | 2 | 1 | — | 1 | 5 | 2 | 3 | — | 2 | 4 | 3 |
| Admit Rate | 83.3% | 50.0% | 60.0% | 52.9% | 50.0% | 34.5% | 53.3% | 76.9% | 81.8% | 60.0% | 73.5% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 6. UNC Greensboro

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 4 | 6 | 1 | 2 | 2 | 1 | 7 | 5 | 4 | 3 | 5 |
| Admitted | 4 | 5 | 1 | 2 | 2 | 1 | 7 | 5 | 4 | 3 | 5 |
| Enrolled | — | 1 | — | — | — | — | — | — | 1 | 1 | — |
| Admit Rate | 100.0% | 83.3% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

## Derived figures

The five-year figure is **pooled** — `sum(admitted) / sum(applied)` across the five
calendar fall terms ending at the latest one (Fall T−4 … Fall T) — and deliberately
**not** the mean of the five annual rates, which would weight a 6-applicant year the
same as a 60-applicant one. A term the dashboard publishes no column for leaves the
pool shorter; an older term is never pulled in to make up five. Written by
`npm run nc:write`; never edit this section by hand.
`Enrolled` is the latest term's Enrolled cell. `5-yr enrolled` is the sum of the published
Enrolled cells over the same terms as the pooled rate, or `—` when every one is blank.

| # | University | Latest term | Applied | Admitted | Enrolled | Admit rate | 5-yr pooled | 5-yr counts | 5-yr enrolled |
|---|---|---|---|---|---|---|---|---|---|
| 1 | UNC-Chapel Hill | Fall 2026 | 43 | 10 | 5 | 23.3% | 27.0% | 48 of 178 | 31 |
| 2 | NC State University | Fall 2026 | 52 | 17 | 4 | 32.7% | 35.2% | 76 of 216 | 22 |
| 3 | UNC Charlotte | Fall 2026 | 23 | 22 | 2 | 95.7% | 89.8% | 97 of 108 | 16 |
| 4 | East Carolina University | Fall 2026 | 13 | 13 | 2 | 100.0% | 95.5% | 64 of 67 | 8 |
| 5 | UNC Wilmington | Fall 2026 | 34 | 25 | 3 | 73.5% | 68.4% | 78 of 114 | 12 |
| 6 | UNC Greensboro | Fall 2026 | 5 | 5 | — | 100.0% | 100.0% | 24 of 24 | 2 |

**Combined across the six campuses, Fall 2022–2026 (five fall terms): 387 admitted of 707 applied = 54.7%.**

## Refresh log

- **2026-12-01 — Fall 2026 refresh (scrape).** The dashboard's *About the Dashboard* tab reads "Last Updated on
  11/10/2026". Every term it shows (Fall 2017 – Fall 2026) was re-read for all six campuses
  through the Claude in Chrome extension: real clicks in the user's own Chrome,
  clear-then-check-one, and the filter panel text verified after every selection. The
  Fall 2026 column was added. No Fall 2017 – Fall 2025 count changed on the dashboard.
  Fall 2016 is no longer on the dashboard; its values stay from the 2026-08-19 scrape.
  `## Derived figures` is rewritten by `npm run nc:write` in `/implement`.

## Interpretation cautions

- **This is not the university's admit rate, and not the school's selectivity.** It is
  the rate at which that university admitted *this high school's* applicants — a joint
  property of the pair. Label it that way wherever it is surfaced.
- **Carry the denominator.** Several cells here are single-digit; a 100% rate off 2
  applicants is not comparable to one off 200, and a bare percentage from a
  single-digit base must not be published.
- **UNC-system campuses only.** This says nothing about private or out-of-state
  destinations, so it complements a matriculation list and never replaces one.

## Sanity checks run

`Admitted ≤ Applied` and `Enrolled ≤ Admitted` in every published term; every displayed
Admit Rate re-derived from that term's own Applied/Admitted to within rounding. The
scrape was smoke-tested first against the method file's reference table (Cannon School
× UNC-Chapel Hill: Fall 2016 = 44 applied / 26 admitted / 13 enrolled / 59.1%; Fall
2025 = 63 applied / 20 admitted / 31.7%), which reproduced exactly.

The 2026-12-01 refresh passed the same checks on every cell, Fall 2026 included. It was
smoke-tested first against this project's Cannon School × UNC-Chapel Hill record, which the
dashboard reproduced in all nine Fall 2017 – Fall 2025 columns.
