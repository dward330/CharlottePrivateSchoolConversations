# Cannon School — College Support — UNC System Admissions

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
| NC High School | `Cannon School` |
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
| Applied | 44 | 45 | 48 | 42 | 40 | 47 | 55 | 59 | 49 | 63 | 50 |
| Admitted | 26 | 27 | 23 | 23 | 18 | 16 | 15 | 28 | 23 | 20 | 15 |
| Enrolled | 13 | 14 | 9 | 15 | 9 | 8 | 5 | 14 | 11 | 9 | 6 |
| Admit Rate | 59.1% | 60.0% | 47.9% | 54.8% | 45.0% | 34.0% | 27.3% | 47.5% | 46.9% | 31.7% | 30.0% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

### 2. NC State University

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 29 | 27 | 29 | 48 | 38 | 45 | 40 | 59 | 40 | 52 | 49 |
| Admitted | 21 | 16 | 16 | 31 | 20 | 23 | 25 | 28 | 27 | 34 | 28 |
| Enrolled | 3 | 1 | 6 | 8 | 8 | 7 | 10 | 7 | 9 | 10 | 7 |
| Admit Rate | 72.4% | 59.3% | 55.2% | 64.6% | 52.6% | 51.1% | 62.5% | 47.5% | 67.5% | 65.4% | 57.1% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

### 3. UNC Charlotte

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 14 | 13 | 21 | 25 | 16 | 17 | 21 | 17 | 19 | 25 | 25 |
| Admitted | 9 | 13 | 14 | 25 | 16 | 14 | 21 | 16 | 19 | 25 | 24 |
| Enrolled | 1 | 4 | 2 | 4 | 1 | 2 | 5 | 3 | 6 | 1 | 3 |
| Admit Rate | 64.3% | 100.0% | 66.7% | 100.0% | 100.0% | 82.4% | 100.0% | 94.1% | 100.0% | 100.0% | 96.0% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

### 4. East Carolina University

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 10 | 9 | 6 | 13 | 11 | 20 | 14 | 7 | 9 | 12 | 20 |
| Admitted | 9 | 8 | 6 | 13 | 10 | 19 | 13 | 7 | 9 | 12 | 20 |
| Enrolled | 1 | 2 | — | 1 | 2 | 4 | — | 1 | 1 | 2 | 1 |
| Admit Rate | 90.0% | 88.9% | 100.0% | 100.0% | 90.9% | 95.0% | 92.9% | 100.0% | 100.0% | 100.0% | 100.0% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 5. UNC Wilmington

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 13 | 17 | 21 | 21 | 12 | 22 | 25 | 16 | 14 | 17 | 24 |
| Admitted | 11 | 9 | 12 | 14 | 8 | 10 | 19 | 10 | 10 | 12 | 14 |
| Enrolled | 5 | — | 2 | 5 | 3 | 2 | 2 | 1 | — | 1 | 1 |
| Admit Rate | 84.6% | 52.9% | 57.1% | 66.7% | 66.7% | 45.5% | 76.0% | 62.5% | 71.4% | 70.6% | 58.3% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 6. UNC Greensboro

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 1 | 1 | 3 | 4 | 1 | 6 | 2 | 4 | 4 | 8 | 5 |
| Admitted | 1 | 1 | 2 | 4 | 1 | 6 | 2 | 4 | 4 | 8 | 5 |
| Enrolled | — | — | — | 1 | — | 1 | — | 1 | — | 1 | 1 |
| Admit Rate | 100.0% | 100.0% | 66.7% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% |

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
| 1 | UNC-Chapel Hill | Fall 2026 | 50 | 15 | 6 | 30.0% | 36.6% | 101 of 276 | 45 |
| 2 | NC State University | Fall 2026 | 49 | 28 | 7 | 57.1% | 59.2% | 142 of 240 | 43 |
| 3 | UNC Charlotte | Fall 2026 | 25 | 24 | 3 | 96.0% | 98.1% | 105 of 107 | 18 |
| 4 | East Carolina University | Fall 2026 | 20 | 20 | 1 | 100.0% | 98.4% | 61 of 62 | 5 |
| 5 | UNC Wilmington | Fall 2026 | 24 | 14 | 1 | 58.3% | 67.7% | 65 of 96 | 5 |
| 6 | UNC Greensboro | Fall 2026 | 5 | 5 | 1 | 100.0% | 100.0% | 23 of 23 | 3 |

**Combined across the six campuses, Fall 2022–2026 (five fall terms): 497 admitted of 804 applied = 61.8%.**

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
