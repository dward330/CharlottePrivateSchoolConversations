# Providence Day School — College Support — UNC System Admissions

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
| NC High School | `Providence Day School` |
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
| Applied | 72 | 64 | 70 | 79 | 58 | 71 | 70 | 82 | 93 | 103 | 87 |
| Admitted | 53 | 41 | 41 | 41 | 40 | 32 | 26 | 33 | 38 | 47 | 41 |
| Enrolled | 27 | 14 | 20 | 15 | 18 | 12 | 10 | 18 | 20 | 24 | 18 |
| Admit Rate | 73.6% | 64.1% | 58.6% | 51.9% | 69.0% | 45.1% | 37.1% | 40.2% | 40.9% | 45.6% | 47.1% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

### 2. NC State University

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 47 | 34 | 47 | 54 | 60 | 48 | 58 | 58 | 69 | 71 | 56 |
| Admitted | 33 | 26 | 30 | 38 | 27 | 18 | 29 | 20 | 27 | 23 | 18 |
| Enrolled | 7 | 10 | 3 | 13 | 2 | 2 | 10 | 4 | 6 | — | 8 |
| Admit Rate | 70.2% | 76.5% | 63.8% | 70.4% | 45.0% | 37.5% | 50.0% | 34.5% | 39.1% | 32.4% | 32.1% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 3. UNC Charlotte

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 11 | 9 | 8 | 15 | 16 | 6 | 15 | 12 | 14 | 20 | 21 |
| Admitted | 9 | 8 | 5 | 10 | 14 | 6 | 14 | 11 | 12 | 17 | 20 |
| Enrolled | — | 1 | — | 3 | 3 | 1 | 1 | 3 | 4 | 4 | 5 |
| Admit Rate | 81.8% | 88.9% | 62.5% | 66.7% | 87.5% | 100.0% | 93.3% | 91.7% | 85.7% | 85.0% | 95.2% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 4. East Carolina University

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 4 | 7 | 5 | 14 | 8 | 24 | 16 | 7 | 7 | 13 | 16 |
| Admitted | 4 | 5 | 4 | 12 | 8 | 22 | 14 | 7 | 6 | 12 | 16 |
| Enrolled | 2 | 3 | 1 | 1 | 1 | 1 | 3 | 1 | — | — | — |
| Admit Rate | 100.0% | 71.4% | 80.0% | 85.7% | 100.0% | 91.7% | 87.5% | 100.0% | 85.7% | 92.3% | 100.0% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 5. UNC Wilmington

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 16 | 9 | 10 | 17 | 13 | 12 | 20 | 14 | 18 | 19 | 28 |
| Admitted | 13 | 5 | 6 | 14 | 8 | 5 | 10 | 9 | 14 | 10 | 21 |
| Enrolled | 2 | 2 | 1 | 3 | 1 | 2 | 2 | 3 | 2 | 2 | 5 |
| Admit Rate | 81.3% | 55.6% | 60.0% | 82.4% | 61.5% | 41.7% | 50.0% | 64.3% | 77.8% | 52.6% | 75.0% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

### 6. UNC Greensboro

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 5 | 1 | 1 | 6 | 4 | 6 | 10 | 8 | 6 | 7 | 15 |
| Admitted | 5 | 1 | 1 | 6 | 4 | 6 | 10 | 8 | 6 | 7 | 12 |
| Enrolled | 4 | — | — | 1 | 1 | — | 2 | — | 1 | — | 2 |
| Admit Rate | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 80.0% |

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
| 1 | UNC-Chapel Hill | Fall 2026 | 87 | 41 | 18 | 47.1% | 42.5% | 185 of 435 | 90 |
| 2 | NC State University | Fall 2026 | 56 | 18 | 8 | 32.1% | 37.5% | 117 of 312 | 28 |
| 3 | UNC Charlotte | Fall 2026 | 21 | 20 | 5 | 95.2% | 90.2% | 74 of 82 | 17 |
| 4 | East Carolina University | Fall 2026 | 16 | 16 | — | 100.0% | 93.2% | 55 of 59 | 4 |
| 5 | UNC Wilmington | Fall 2026 | 28 | 21 | 5 | 75.0% | 64.6% | 64 of 99 | 14 |
| 6 | UNC Greensboro | Fall 2026 | 15 | 12 | 2 | 80.0% | 93.5% | 43 of 46 | 5 |

**Combined across the six campuses, Fall 2022–2026 (five fall terms): 538 admitted of 1033 applied = 52.1%.**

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
