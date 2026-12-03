# Davidson Day School — College Support — UNC System Admissions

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
| NC High School | `Davidson Day School` |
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
| Applied | 14 | 21 | 18 | 9 | 20 | 16 | 18 | 9 | 22 | 25 | 19 |
| Admitted | 10 | 9 | 10 | 5 | 10 | 10 | 8 | 3 | 9 | 10 | 12 |
| Enrolled | 3 | 6 | 6 | 2 | 5 | 4 | 5 | 1 | 4 | 5 | 3 |
| Admit Rate | 71.4% | 42.9% | 55.6% | 55.6% | 50.0% | 62.5% | 44.4% | 33.3% | 40.9% | 40.0% | 63.2% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

### 2. NC State University

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 12 | 14 | 16 | 7 | 12 | 16 | 20 | 10 | 25 | 21 | 18 |
| Admitted | 9 | 9 | 10 | 4 | 6 | 7 | 7 | 3 | 13 | 9 | 9 |
| Enrolled | 1 | 3 | 2 | 1 | 3 | — | 3 | 1 | 2 | 3 | 2 |
| Admit Rate | 75.0% | 64.3% | 62.5% | 57.1% | 50.0% | 43.8% | 35.0% | 30.0% | 52.0% | 42.9% | 50.0% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 3. UNC Charlotte

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 17 | 10 | 3 | 5 | 10 | 11 | 6 | 5 | 7 | 7 | 6 |
| Admitted | 13 | 9 | 2 | 2 | 10 | 8 | 5 | 5 | 7 | 6 | 5 |
| Enrolled | 3 | 2 | — | — | 3 | 2 | 3 | — | — | — | 1 |
| Admit Rate | 76.5% | 90.0% | 66.7% | 40.0% | 100.0% | 72.7% | 83.3% | 100.0% | 100.0% | 85.7% | 83.3% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 4. East Carolina University

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 7 | 2 | 3 | 2 | 3 | 10 | 6 | 3 | 3 | 6 | 1 |
| Admitted | 7 | 2 | 3 | — | 3 | 10 | 6 | 3 | 3 | 6 | 1 |
| Enrolled | — | — | 1 | — | — | — | — | — | — | — | — |
| Admit Rate | 100.0% | 100.0% | 100.0% | 0.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 5. UNC Wilmington

| | F2016 | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 14 | 7 | 7 | 8 | 12 | 9 | 6 | 7 | 11 | 9 | 13 |
| Admitted | 8 | 6 | 6 | 6 | 10 | 5 | 4 | 5 | 8 | 7 | 11 |
| Enrolled | 1 | 2 | 1 | — | 1 | 1 | 1 | — | 1 | 1 | — |
| Admit Rate | 57.1% | 85.7% | 85.7% | 75.0% | 83.3% | 55.6% | 66.7% | 71.4% | 72.7% | 77.8% | 84.6% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 6. UNC Greensboro

| | F2016 | F2017 | F2020 | F2021 | F2022 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|
| Applied | 1 | 3 | 1 | 2 | 1 | 3 | 2 |
| Admitted | — | 3 | 1 | 2 | 1 | 3 | 2 |
| Enrolled | — | 2 | 1 | — | — | — | — |
| Admit Rate | 0.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% |

Fall 2016 is no longer on the dashboard as of 2026-12-01; values kept from the 2026-08-19 scrape.

> **6 of the 10 terms on the dashboard (Fall 2017 – Fall 2026).** The dashboard publishes no column at all for Fall 2018, Fall 2019, Fall 2023, Fall 2024 for this pair — the axis skips it. Not a scrape gap. The Fall 2016 column is kept from the 2026-08-19 scrape.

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
| 1 | UNC-Chapel Hill | Fall 2026 | 19 | 12 | 3 | 63.2% | 45.2% | 42 of 93 | 18 |
| 2 | NC State University | Fall 2026 | 18 | 9 | 2 | 50.0% | 43.6% | 41 of 94 | 11 |
| 3 | UNC Charlotte | Fall 2026 | 6 | 5 | 1 | 83.3% | 90.3% | 28 of 31 | 4 |
| 4 | East Carolina University | Fall 2026 | 1 | 1 | — | 100.0% | 100.0% | 19 of 19 | — |
| 5 | UNC Wilmington | Fall 2026 | 13 | 11 | — | 84.6% | 76.1% | 35 of 46 | 3 |
| 6 | UNC Greensboro | Fall 2026 | 2 | 2 | — | 100.0% | 100.0% | 6 of 6 | — |

**Combined across the six campuses, Fall 2022–2026 (five fall terms): 171 admitted of 289 applied = 59.2%.**

## Refresh log

- **2026-12-01 — correction, no new scrape (plan `ncrefresh`).** The UNC Greensboro five-year
  pool was re-derived over Fall 2021–2025, the window the card names. It had pooled the
  last five *published columns*, which reached back to Fall 2017 and Fall 2020 because the dashboard
  publishes no column for Fall 2018, Fall 2019, Fall 2023 and Fall 2024 for this pair. UNC Greensboro: 10 of 10 → 6 of 6. Combined: 177 of 298 (59.4%) → 173 of 294 (58.8%).
  Found by `npm run check:ncsource` on its first run; figures written by `npm run nc:write`.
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
