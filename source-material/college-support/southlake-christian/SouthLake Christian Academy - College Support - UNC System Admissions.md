# SouthLake Christian Academy — College Support — UNC System Admissions

**Provenance:** Read by Claude from the UNC System **Insight** public Tableau dashboard on
**2026-12-27** (`/add-school` sweep), through the Claude in Chrome extension: real clicks,
clear-then-check-one filter selection, the filter panel text checked after every selection.
The method is recorded in the `nc-admissions-data` skill
(`.claude/skills/nc-admissions-data/reference/METHOD.md`).

**Why this source matters:** these are *government-published* admissions outcomes per
(high school × campus) pair — not the school's own marketing figure.

## Source

| Field | Value |
|---|---|
| Dashboard | https://insight.northcarolina.edu/t/Public/views/db_freshmen/AppliedAdmittedEnrolled?:embed=y&:isGuestRedirectFromVizportal=y |
| Sheet | `Applied, Admitted, Enrolled` |
| Publisher | The University of North Carolina System — UNC Insight |
| Fetched | 2026-12-27 |
| Dashboard range | Fall 2017 – Fall 2026 (as of 2026-12-27) |

### Exact filter values used

| Filter | Value |
|---|---|
| NC High School | `South Lake Christian Academy` (the dashboard's own spelling, two words) |
| Institution | one of the six below, selected one at a time |
| Recent High School Graduate | `Yes` **and** `No` (the dashboard default — left as-is) |
| General / Specific High School Type | left at `(All)` |
| Terms | Fall 2017 – Fall 2026 (every term the dashboard publishes for the pair) |

The dashboard spells the school **South Lake** and the school spells itself **SouthLake**.
An exact-match filter on the school's own spelling finds nothing.

## Per-term counts

Full counts, not just the derived rate: **a rate without its denominator is not
reconstructable.** A `—` cell is what the dashboard left blank — read that as
**not published**, never as zero. Where Enrolled is blank, the dashboard's own Yield Rate row
reads 0.0%, so it means no students from this school enrolled that fall (evidence in the
Charlotte Catholic record's `## Method`). It is still recorded `—`, never `0`.

### 1. UNC-Chapel Hill

| | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 15 | 6 | 13 | 14 | 8 | 11 | 6 | 12 | 16 | 18 |
| Admitted | 4 | 4 | 4 | 6 | 4 | 2 | 3 | 1 | 1 | 5 |
| Enrolled | 3 | 2 | — | 4 | 1 | 2 | 1 | 1 | 1 | 2 |
| Admit Rate | 26.7% | 66.7% | 30.8% | 42.9% | 50.0% | 18.2% | 50.0% | 8.3% | 6.2% | 27.8% |

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 2. NC State University

| | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 10 | 11 | 22 | 17 | 27 | 24 | 18 | 21 | 18 | 14 |
| Admitted | 5 | 8 | 11 | 13 | 14 | 12 | 7 | 8 | 5 | 6 |
| Enrolled | 3 | 2 | 5 | 7 | 4 | 6 | 2 | 5 | 1 | 3 |
| Admit Rate | 50.0% | 72.7% | 50.0% | 76.5% | 51.9% | 50.0% | 38.9% | 38.1% | 27.8% | 42.9% |

### 3. UNC Charlotte

| | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 23 | 19 | 14 | 16 | 13 | 17 | 17 | 13 | 19 | 16 |
| Admitted | 20 | 14 | 13 | 14 | 9 | 15 | 12 | 9 | 16 | 13 |
| Enrolled | 10 | 2 | 2 | 2 | 3 | 2 | 1 | 1 | 5 | 5 |
| Admit Rate | 87.0% | 73.7% | 92.9% | 87.5% | 69.2% | 88.2% | 70.6% | 69.2% | 84.2% | 81.2% |

### 4. East Carolina University

| | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 9 | 4 | 9 | 10 | 15 | 11 | 9 | 5 | 15 | 7 |
| Admitted | 9 | 3 | 9 | 9 | 15 | 11 | 9 | 4 | 14 | 7 |
| Enrolled | 1 | 2 | — | — | 3 | 1 | 1 | 1 | — | 2 |
| Admit Rate | 100.0% | 75.0% | 100.0% | 90.0% | 100.0% | 100.0% | 100.0% | 80.0% | 93.3% | 100.0% |

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 5. UNC Wilmington

| | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 11 | 6 | 16 | 10 | 13 | 16 | 15 | 13 | 17 | 16 |
| Admitted | 6 | 3 | 8 | 7 | 5 | 12 | 3 | 9 | 14 | 11 |
| Enrolled | 1 | 3 | 1 | 1 | — | 5 | 1 | 3 | 8 | 2 |
| Admit Rate | 54.5% | 50.0% | 50.0% | 70.0% | 38.5% | 75.0% | 20.0% | 69.2% | 82.4% | 68.8% |

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

### 6. UNC Greensboro

| | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 2 | 5 | 2 | 5 | 3 | 3 | 4 | 2 | 3 | 1 |
| Admitted | 2 | 5 | 2 | 4 | 3 | 3 | 4 | 2 | 2 | 1 |
| Enrolled | — | 2 | 1 | 1 | — | — | — | — | — | — |
| Admit Rate | 100.0% | 100.0% | 100.0% | 80.0% | 100.0% | 100.0% | 100.0% | 100.0% | 66.7% | 100.0% |

> One or more cells are blank on the dashboard and are recorded as `—` = **not published**. They are excluded from the pooled sums rather than counted as zero.

## All 16 UNC-system campuses together, for cross-checking

This table sits in its own section, outside `## Per-term counts`, on purpose: `scripts/nc_admissions.mjs`
reads every table row between one numbered campus heading and the next, so a seventh table under
UNC Greensboro would be read as UNC Greensboro (found 2026-12-27; counts unchanged).

| | F2017 | F2018 | F2019 | F2020 | F2021 | F2022 | F2023 | F2024 | F2025 | F2026 |
|---|---|---|---|---|---|---|---|---|---|---|
| Applied | 89 | 77 | 102 | 92 | 107 | 108 | 95 | 88 | 126 | 87 |
| Admitted | 59 | 57 | 69 | 70 | 72 | 81 | 64 | 55 | 86 | 56 |
| Enrolled | 25 | 16 | 18 | 20 | 17 | 19 | 17 | 15 | 24 | 19 |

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
| 1 | UNC-Chapel Hill | Fall 2026 | 18 | 5 | 2 | 27.8% | 19.0% | 12 of 63 | 7 |
| 2 | NC State University | Fall 2026 | 14 | 6 | 3 | 42.9% | 40.0% | 38 of 95 | 17 |
| 3 | UNC Charlotte | Fall 2026 | 16 | 13 | 5 | 81.3% | 79.3% | 65 of 82 | 14 |
| 4 | East Carolina University | Fall 2026 | 7 | 7 | 2 | 100.0% | 95.7% | 45 of 47 | 5 |
| 5 | UNC Wilmington | Fall 2026 | 16 | 11 | 2 | 68.8% | 63.6% | 49 of 77 | 19 |
| 6 | UNC Greensboro | Fall 2026 | 1 | 1 | — | 100.0% | 92.3% | 12 of 13 | — |

**Combined across the six campuses, Fall 2022–2026 (five fall terms): 221 admitted of 377 applied = 58.6%.**

## Interpretation cautions

- **This is not the university's admit rate, and not the school's selectivity.** It is
  the rate at which that university admitted *this high school's* applicants — a joint
  property of the pair. Label it that way wherever it is surfaced.
- **Carry the denominator.** Several cells here are single-digit; a bare percentage from a
  single-digit base must not be published.
- **UNC-system campuses only.** This says nothing about private or out-of-state
  destinations, so it complements an acceptance list and never replaces one.

## Sanity checks run

`Admitted ≤ Applied` and `Enrolled ≤ Admitted` in every published term. In every term the six
campuses together stay at or below the all-16 totals read separately from the same dashboard.
