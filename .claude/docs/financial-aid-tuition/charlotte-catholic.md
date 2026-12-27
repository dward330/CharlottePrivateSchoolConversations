# Charlotte Catholic High School — Financial Aid & Tuition
> Distilled from 1 source document(s) in `source-material/financial-aid-tuition/charlotte-catholic/`. Auto-extracted full text, lightly cleaned. Rebuilt 2026-12-26.
**Documents:** Schedule and Aid Programs 2026-2027


---

## Schedule and Aid Programs 2026-2027

*Source file: `Charlotte Catholic - Financial Aid & Tuition - Schedule and Aid Programs 2026-2027.md`*

# Charlotte Catholic High School — Financial Aid & Tuition (Schedule and Aid Programs 2026-2027)

**Provenance**

- **Compiled by:** Claude Code deep research pass (`/implement add-charlotte-catholic`).
- **Date compiled:** 2026-08-18
- **Method:** Tuition and fee figures fetched directly from the **MACS** tuition and
 affordability page — **not** from the CCHS site, which does not publish tuition. Every
 figure below is quoted as published. Two well-known wrong sources were checked and
 rejected; both are documented under the warnings.
- **School:** Charlotte Catholic High School, grades 9–12, part of **Mecklenburg Area
 Catholic Schools (MACS)**, Diocese of Charlotte.

### ⚠️ Tuition is set centrally by MACS, not by the school

Unlike every independent school on this roster, CCHS does not set or publish its own
tuition. **MACS publishes one high-school schedule covering grades 9–12** at
discovermacs.org, and the school site links to it. That is why the source below is a
diocesan page rather than a school page.

### Source URLs

| Ref | URL | What it covers |
| --- | --- | --- |
| S1 | https://www.discovermacs.org/admissions/tuitionandaffordability | **MACS Tuition & Affordability** — the 2026-27 high-school tuition schedule, all fees, Family Individualized Tuition, the Clarity application, multi-child discounts, OSP and ESA+, and every deadline below |
| S2 | https://catholicnewsherald.com/schools/94-news/schools/11321-apply-now-for-2025-26-opportunity-scholarships | NC Opportunity Scholarship context for diocesan families |

### Tuition 2026-2027, grades 9–12

| Rate | Amount |
| --- | --- |
| **Community rate** (non-parishioner) | **$21,562** |
| **Participating Catholic rate** | **$15,041** |
| **High International rate** | **$23,562** |

**The parishioner / non-parishioner split is a tuition structure no other school on this
roster shows.** A participating Catholic family pays **$6,521 less** than a community-rate
family for the same seat — a ~30% difference driven by parish participation rather than by
financial need. The app's `top-tuition` row uses the **$23,562** International rate as the
school's highest published tier, consistent with how that row is defined for other schools.

### Financial aid mechanisms

- **Family Individualized Tuition (FIT)** — the need-based program. Awards vary by family
 circumstance and fund availability.
- **Clarity** is the need-assessment application. ⚠️ **Not FACTS and not TADS** — FACTS
 appears in this system only as the **payment processor**, which is an easy
 mis-attribution. The Clarity application carries a **$65** fee.
- **Multi-child discounts** (participating Catholic families only): **2nd child 10%** ·
 **3rd child 25%** · **4th child 50%** · **5th and additional children 100%**.
- **NC Opportunity Scholarship Program (OSP)** — awards up to **$7,000+** annually, with
 **no income cap**.
- **Education Student Accounts (ESA+)** — **$9,000** or **$17,000** yearly for students with
 qualifying disabilities.

### Deadlines

- **FIT applications: May 15** for returning students; new families are encouraged to apply
 alongside the admission application.
- **NCSEAA scholarship applications open in February** for the following school year.
- **2026-27 enrollment opens 3/23/26.**

### ⚠️ Two sources that are wrong, and are deliberately not ingested

1. **PrivateSchoolReview lists CCHS tuition as $45,000.** That is **demonstrably wrong** —
 more than double the official community rate of $21,562 published by MACS itself. Not
 used.
2. **The CCHS page titled "Financial Aid and Scholarships" is about COLLEGE financial aid
 for seniors** (FAFSA, college scholarship search), **not** CCHS tuition assistance. It
 is an easy mis-ingest for a page with that exact title, and it is not the source of
 anything here.

### Confirmed structural nulls

- **`pct-aid`, `aid-awarded`, `avg-award` — permanently null.** MACS publishes aid figures
 **diocese-wide only**, never per school. There is no CCHS-specific percentage of students
 on aid, total aid awarded, or average award anywhere in the published record.
- **No Form 990 exists, structurally.** MACS operates under **EIN 56-1779865**, and
 ProPublica's Nonprofit Explorer states the organization "is not required to submit tax
 filings because the IRS designates it as a **religious organization**." **This is a
 permanent null, not a research gap** — no future pass will find a 990, and none should be
 spent looking. `hickory-grove-christian` already ships this same shape in the app.
- **`tuition-history` — not published.** MACS publishes only the **current** year's
 schedule. Secondary sources give conflicting older figures ($13,348 and $9,366) with no
 reliable year attribution; **those are not shipped**, because a tuition-history row built
 from unattributable figures is worse than no row. Archived MACS snapshots would be the
 path if this row is ever wanted.

## Fees

| Fee | Amount |
| --- | --- |
| Application fee | **$120 per student** |
| Continuous enrollment fee | **$150 per new student**; per returning student, **$150** on the web page and **$75** in the PDF schedule |
| **Capital fee** | **$1,995 per family** |
| FACTS payment plan fee | **$15–$45 per family** |

Note the capital fee is charged **per family**, not per student — so it does not scale with
the number of children enrolled, unlike the application and enrollment fees.

## Method

### Re-verification 2026-11-20 (plan `consistency`)

Fetched https://www.discovermacs.org/admissions/tuitionandaffordability (HTTP 200, full text), "2026-2027 Tuition Rates".

- HIGH, 9th-12th Grade: Community $21,562 · Participating Catholic $15,041.
- International: $23,562, printed in the Community column; Participating Catholic column "N/A". The page has no sentence saying who pays the International rate.
- The column is headed "Community"; the word "non-parishioner" does not appear on the page.
- Options – CCHS: Community $24,077 · Participating Catholic $18,345.
- Capital Fee $1,995 per family; Application Fee $120 per student; Continuous Enrollment Fee $150; FACTS plan fee $15-$45 per family.
- Multiple Child Tuition Discount (Participating Catholic families only): 2nd 10%, 3rd 25%, 4th 50%, 5th+ 100%.

### Re-verification 2026-11-22 (plan consistency4, self-scan)

- https://www.discovermacs.org/admissions/tuitionandaffordability (fetched 2026-11-22). Continuous Enrollment Fee: "$150 per new student", "$150 per returning student", "$75 per PK student". Capital Fee: "Assessed annually to each family". Payment plans: Annual (June 20th), Semi-Annual (June 20th & December 20th), Quarterly, Monthly, "Monthly-10** 20th of each month (skip December & May)". "credit & debit cards are subject to a 2.95% service fee". Important Dates: "November 2026: 2027-28 FIT applications open"; "3/16/27: 2027-28 FIT determinations emailed to families whose FIT applications are completed by 3/1/27". Participating Catholic requirements are listed (registered parish, Mass attendance, service, sacraments, verified by the parish).
- https://resources.finalsite.net/images/v1783870190/charlottecatholicorg/noikdbslslpxnkvxqrcc/2026-2027TuitionandFeeScheduleUPDATED.pdf (fetched, image read). Continuous Enrollment Fee: "$150 per new student", "$150 per PK student", "$75 per returning student". The PDF and the web page swap the PK and returning figures.

### Re-verification 2026-11-22 (plan consistency4, implement)

- https://www.discovermacs.org/admissions/tuitionandaffordability re-opened: Semi-Annual, Quarterly and Monthly-10 plans "are only offered for enrollments completed before June 10th"; Quarterly is "June 20th, Sept. 20th, Dec. 20th, & Mar. 20th"; parishes "generally require up to six months of verified active engagement".
- The page gives no percentage of tuition for ESA+ or the Opportunity Scholarship.
- https://resources.finalsite.net/images/v1783870190/charlottecatholicorg/noikdbslslpxnkvxqrcc/2026-2027TuitionandFeeScheduleUPDATED.pdf re-opened (image read): "$150 per new student", "$75 per returning student".

### Re-verification 2026-11-22 (plan consistency5, self-scan)

- https://www.discovermacs.org/admissions/tuitionandaffordability (fetched): the 2026-2027 rate table has an Options block after the High block, with "Options – CCHS $24,077 $18,345".
- Same page: "$150 per new student", "$150 per returning student", "$75 per PK student". Opportunity Scholarship: "There is no income cap to apply for this program."

### Re-verification 2026-12-26 (plan transportcatholic)

- MACS bus registration form for 2026-2027, linked from https://www.discovermacs.org/admissions/transportation: https://resources.finalsite.net/images/v1776092495/discovermacsorg/ulx7sto3xhhdrckbcwfn/BusPackage2026-27.pdf (PDF, read 2026-12-26). "RATES ARE PER CHILD": Two-Way Rider $2,146.00; One-Way Rider $1,452.00. "$75 per child registration fee", non-refundable. The rides to and from Harris YMCA ($823.00 and $485.00) are on the Transportation & Carpool card only.
- https://www.charlottecatholic.org/about-us/admissions (read 2026-12-26): tuition assistance funds "do not include bus, activity or graduation fees".


---

## Sources referenced across these documents

- https://catholicnewsherald.com/schools/94-news/schools/11321-apply-now-for-2025-26-opportunity-scholarships
- https://resources.finalsite.net/images/v1776092495/discovermacsorg/ulx7sto3xhhdrckbcwfn/BusPackage2026-27.pdf
- https://resources.finalsite.net/images/v1783870190/charlottecatholicorg/noikdbslslpxnkvxqrcc/2026-2027TuitionandFeeScheduleUPDATED.pdf
- https://www.charlottecatholic.org/about-us/admissions
- https://www.discovermacs.org/admissions/transportation:
- https://www.discovermacs.org/admissions/tuitionandaffordability
