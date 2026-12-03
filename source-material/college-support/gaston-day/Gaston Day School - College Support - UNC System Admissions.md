# Gaston Day School — College Support — UNC System Admissions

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
| NC High School | `Gaston Day School` |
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
| Applied | 21 | 12 | 10 | 11 | 11 | 14 | 18 | 13 | 15 | 11 | 10 |
| Admitted | 9 | 9 | 4 | 7 | 5 | 2 | 5 | 6 | 5 | 3 | 8 |
| Enrolled | 3 | 2 | 3 | 5 | 1 | 1 | 4 | 3 | 1 | 2 | 6 |
| Admit Rate | 42.9% | 75.0% | 40.0% | 63.6% | 45.5% | 14.3% | 27.8% | 46.2% | 33.3% | 27.3% | 80.0% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

### 2. NC State University

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 12 | 18 | 12 | 17 | 15 | 16 | 17 | 15 | 13 | 15 | 11 |
| Admitted | 8 | 17 | 7 | 13 | 8 | 9 | 8 | 9 | 5 | 7 | 6 |
| Enrolled | 4 | 6 | 3 | 4 | 4 | 5 | 3 | 5 | 2 | 4 | 1 |
| Admit Rate | 66.7% | 94.4% | 58.3% | 76.5% | 53.3% | 56.3% | 47.1% | 60.0% | 38.5% | 46.7% | 54.5% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

### 3. UNC Charlotte

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 3 | 3 | 2 | 5 | 7 | 5 | 7 | 11 | 5 | 7 | 6 |
| Admitted | 2 | 3 | 2 | 4 | 4 | 5 | 7 | 9 | 4 | 6 | 4 |
| Enrolled | — | 2 | 1 | — | 2 | 1 | 1 | 4 | 1 | 1 | 2 |
| Admit Rate | 66.7% | 100.0% | 100.0% | 80.0% | 57.1% | 100.0% | 100.0% | 81.8% | 80.0% | 85.7% | 66.7% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 4. East Carolina University

| | F2016 | F2017 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 4 | 3 | 3 | 5 | 5 | 3 | 3 | 2 | 4 | 7 |
| Admitted | 4 | 3 | 3 | 5 | 5 | 3 | 3 | 2 | 4 | 7 |
| Enrolled | 1 | — | — | — | 1 | — | 2 | 1 | — | 1 |
| Admit Rate | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> **9 of the 10 terms on the dashboard (Fall 2017 – Fall 2026).** The dashboard publishes no column at all for Fall 2018 for this pair — the axis skips it. Not a scrape gap. The Fall 2016 column is kept from the 2026-08-19 scrape.

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 5. UNC Wilmington

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 3 | 1 | 1 | 5 | 3 | 4 | 6 | 4 | 9 | 8 | 7 |
| Admitted | 3 | — | 1 | 4 | 3 | 1 | 3 | 3 | 8 | 6 | 5 |
| Enrolled | — | — | — | — | 1 | — | 2 | — | 3 | 1 | — |
| Admit Rate | 100.0% | 0.0% | 100.0% | 80.0% | 100.0% | 25.0% | 50.0% | 75.0% | 88.9% | 75.0% | 71.4% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 6. UNC Greensboro

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 4 | 2 | 5 | 7 | 4 | 1 | 2 | 4 | 1 | 4 | 3 |
| Admitted | 4 | 2 | 5 | 6 | 4 | 1 | 2 | 4 | 1 | 4 | 3 |
| Enrolled | — | — | 4 | 1 | 2 | — | — | — | — | — | — |
| Admit Rate | 100.0% | 100.0% | 100.0% | 85.7% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% |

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
| 1 | UNC-Chapel Hill | Fall 2026 | 10 | 8 | 6 | 80.0% | 40.3% | 27 of 67 | 16 |
| 2 | NC State University | Fall 2026 | 11 | 6 | 1 | 54.5% | 49.3% | 35 of 71 | 15 |
| 3 | UNC Charlotte | Fall 2026 | 6 | 4 | 2 | 66.7% | 83.3% | 30 of 36 | 9 |
| 4 | East Carolina University | Fall 2026 | 7 | 7 | 1 | 100.0% | 100.0% | 19 of 19 | 4 |
| 5 | UNC Wilmington | Fall 2026 | 7 | 5 | — | 71.4% | 73.5% | 25 of 34 | 6 |
| 6 | UNC Greensboro | Fall 2026 | 3 | 3 | — | 100.0% | 100.0% | 14 of 14 | — |

**Combined across the six campuses, Fall 2022–2026 (five fall terms): 150 admitted of 241 applied = 62.2%.**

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
