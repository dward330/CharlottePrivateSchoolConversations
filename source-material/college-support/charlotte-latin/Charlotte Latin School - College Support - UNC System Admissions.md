# Charlotte Latin School — College Support — UNC System Admissions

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
| NC High School | `Charlotte Latin School` |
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
| Applied | 54 | 61 | 69 | 51 | 42 | 48 | 60 | 57 | 66 | 69 | 63 |
| Admitted | 35 | 28 | 21 | 20 | 24 | 26 | 24 | 21 | 21 | 23 | 27 |
| Enrolled | 17 | 12 | 9 | 8 | 12 | 10 | 11 | 12 | 11 | 14 | 10 |
| Admit Rate | 64.8% | 45.9% | 30.4% | 39.2% | 57.1% | 54.2% | 40.0% | 36.8% | 31.8% | 33.3% | 42.9% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

### 2. NC State University

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 30 | 31 | 32 | 35 | 29 | 41 | 47 | 46 | 50 | 67 | 56 |
| Admitted | 21 | 19 | 14 | 18 | 13 | 16 | 18 | 13 | 13 | 23 | 18 |
| Enrolled | 2 | 5 | — | 4 | 1 | 3 | 6 | 2 | 2 | 4 | 5 |
| Admit Rate | 70.0% | 61.3% | 43.8% | 51.4% | 44.8% | 39.0% | 38.3% | 28.3% | 26.0% | 34.3% | 32.1% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 3. UNC Charlotte

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 6 | 12 | 9 | 11 | 10 | 5 | 10 | 9 | 15 | 14 | 21 |
| Admitted | 5 | 10 | 8 | 11 | 9 | 4 | 9 | 7 | 13 | 11 | 21 |
| Enrolled | 1 | 3 | 1 | 1 | 3 | — | — | — | 2 | 2 | 1 |
| Admit Rate | 83.3% | 83.3% | 88.9% | 100.0% | 90.0% | 80.0% | 90.0% | 77.8% | 86.7% | 78.6% | 100.0% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 4. East Carolina University

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 1 | 3 | 4 | 8 | 9 | 9 | 7 | 9 | 8 | 10 | 7 |
| Admitted | 1 | 3 | 4 | 8 | 9 | 8 | 7 | 8 | 6 | 10 | 7 |
| Enrolled | — | 1 | 1 | 2 | — | 2 | 1 | 3 | — | 4 | — |
| Admit Rate | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 88.9% | 100.0% | 88.9% | 75.0% | 100.0% | 100.0% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 5. UNC Wilmington

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 6 | 6 | 4 | 13 | 10 | 9 | 4 | 13 | 17 | 25 | 13 |
| Admitted | 5 | 3 | 1 | 12 | 7 | 8 | 1 | 6 | 7 | 13 | 8 |
| Enrolled | 1 | 1 | 1 | 2 | 3 | 1 | — | 2 | 2 | 1 | — |
| Admit Rate | 83.3% | 50.0% | 25.0% | 92.3% | 70.0% | 88.9% | 25.0% | 46.2% | 41.2% | 52.0% | 61.5% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 6. UNC Greensboro

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 2 | 2 | 1 | 4 | 4 | 3 | 3 | 4 | 1 | 8 | 4 |
| Admitted | 2 | 2 | 1 | 4 | 4 | 3 | 3 | 3 | 1 | 8 | 4 |
| Enrolled | — | 1 | — | — | — | — | — | — | 1 | — | — |
| Admit Rate | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 75.0% | 100.0% | 100.0% | 100.0% |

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
| 1 | UNC-Chapel Hill | Fall 2026 | 63 | 27 | 10 | 42.9% | 36.8% | 116 of 315 | 58 |
| 2 | NC State University | Fall 2026 | 56 | 18 | 5 | 32.1% | 32.0% | 85 of 266 | 19 |
| 3 | UNC Charlotte | Fall 2026 | 21 | 21 | 1 | 100.0% | 88.4% | 61 of 69 | 5 |
| 4 | East Carolina University | Fall 2026 | 7 | 7 | — | 100.0% | 92.7% | 38 of 41 | 8 |
| 5 | UNC Wilmington | Fall 2026 | 13 | 8 | — | 61.5% | 48.6% | 35 of 72 | 5 |
| 6 | UNC Greensboro | Fall 2026 | 4 | 4 | — | 100.0% | 95.0% | 19 of 20 | 1 |

**Combined across the six campuses, Fall 2022–2026 (five fall terms): 354 admitted of 783 applied = 45.2%.**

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
