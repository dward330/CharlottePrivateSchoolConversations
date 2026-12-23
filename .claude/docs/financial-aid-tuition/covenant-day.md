# Covenant Day School — Financial Aid & Tuition
> Distilled from 2 source document(s) in `source-material/financial-aid-tuition/covenant-day/`. Auto-extracted full text, lightly cleaned. Rebuilt 2026-12-22.
**Documents:** Deep Dive Report, Tuition History


---

## Deep Dive Report

*Source file: `Covenant Day School - Financial Aid and Tuition - Deep Dive Report.md`*

# Covenant Day School — Financial Aid and Tuition — Deep Dive Report

> **Provenance:** Compiled by Claude Code on 2026-08-15 from the school's tuition
> page (2026-27) and the 2025-2026 Tuition Payment Terms and Conditions PDF
> (extracted with `pdftotext -layout` — the highest-value single document: full
> tuition table, both payment plans, all fees, withdrawal and aid policy).
> Nonprofit-disclosure status verified on ProPublica.

### Sources

- https://www.covenantday.org/admissions/tuition-financial-aid (2026-27 table,
 aid program, contacts)
- 2025-2026 Tuition Payment Terms and Conditions:
 https://resources.finalsite.net/images/v1754326613/covenant/bhpp1ljaepvofjcqlxnh/2025-2026TuitionPaymentTermsandConditions.pdf
- ProPublica Nonprofit Explorer (EIN 56-1656570 — no Form 990 on file):
 https://projects.propublica.org/nonprofits/organizations/561656570
- https://www.schooltuitions.org/school/matthews-nc-covenant_day_school (20% aid,
 third-party)
- https://www.privateschoolreview.com/covenant-day-school-profile (20% aid,
 third-party)

### Tuition — two years published

| Grade band | 2026-27 | 2025-26 |
|---|---|---|
| JK and K | $15,490 | $14,290 |
| Grades 1-5 | $17,790 | $16,590 |
| Grades 6-8 | $20,490 | $19,290 |
| Grades 9-12 | **$22,790** | $21,590 |

Year-over-year increase 2025-26 → 2026-27: $1,200 at every band (+5.6% at the
top band). **The app's `top-tuition` figure is $22,790 (grades 9-12, 2026-27)** —
the site's live table year, matching the year used for the other six schools.

### What tuition includes, and the fees beside it

- Tuition covers "use of on-campus computers/iPads, technology expenses, school
 retreats and required field trips, science lab and elective fees, and most
 athletic expenses."
- **$1,000 enrollment deposit** per student — non-refundable, applied to tuition.
 Halvable while a financial-aid application is pending.
- **$50/year FACTS fee** on the monthly plan; **3.05% card-processing fee** on
 debit/credit payments.
- Students in grades 9-12 must supply their own laptop.
- Extended Day and special-learning programs cost extra; tutoring/special testing
 beyond classroom help is billed.

### Payment plans (FACTS)

- **Annual** — full balance by May 1.
- **Monthly** — nine equal installments, May–January, autopay on the 5th or 20th;
 $50/year plan fee. Withdrawal must be official by the 10th to skip that month;
 refunds equal installments not yet due.

### Discounts

- **Multi-child:** $1,500 off the third and each additional student (applied to
 lowest grades).
- **Christ Covenant Church members:** $400 per student (membership affirmed at
 enrollment; February 1 cutoff for full-year eligibility).

### The aid engine

- **Need-based aid via FACTS** assessment; new application every year; decisions
 only on complete applications.
- **Mandatory prerequisite: proof of application for the NC Opportunity
 Scholarship** — "To be eligible for financial aid from Covenant Day, families
 must first provide proof of application for the NC Opportunity Scholarship."
- Accepts **NC Opportunity Scholarship and ESA+** (NCSEAA-administered).
- Contact: Christen Marshall, Student Accounts Coordinator, 704-708-6102.
- Only the party responsible for tuition may apply; aid is need-based only — no
 merit scholarships are published.

### Aid numbers — the structural dead end

- **~20% of students receive aid** — third-party only (PrivateSchoolReview,
 schooltuitions.org). The school's own pages state no percentage.
- **Total aid awarded and average award: NOT PUBLISHED, and not recoverable.**
 Covenant Day is a ministry of Christ Covenant Church (PCA); the IRS designates
 it a **religious organization not required to file Form 990** (tax-exempt since
 June 1989). ProPublica: "Nonprofit Explorer has no Form 990 data for Covenant
 Day School Inc." Every other school in this project is a 990 filer — this is a
 first for the roster. No filing exists to find; `aid-awarded` and `avg-award`
 are deliberate nulls.
- **2026-12-22 (plan `addschoolglancecovenant`): the school's 2025–2026 Annual Report
 publishes the operating budget**, with aid and discounts as one line. Page 4,
 "Operating Budget 2025-2026", reads "Less: Financial Aid & Base Discounts $1,406,137"
 (https://issuu.com/covenantday/docs/annual_report_2026_pages, linked from the school's
 Lions Fund page as "ANNUAL REPORT"; read by eye from the page image on 2026-12-22). It
 combines financial aid with base discounts, so it is not an aid total by itself, and
 `aid-awarded` stays null. User decision 2026-12-22: *Aid in Numbers* prints the combined line,
 labeled as aid plus discounts, and its "Not published" tile is narrowed to aid alone, averages
 and the share on aid, because School at a Glance's Finances card prints the budget
 ($19,045,463 total revenue).

### Force majeure and account terms

Standard force-majeure clause (tuition obligations survive closure);
30-days-past-due accounts can suspend re-enrollment, report cards, transcripts,
and class access.

## Method

### Re-verification 2026-11-22 (plan consistency4, self-scan)

- https://www.covenantday.org/admissions/tuition-financial-aid (fetched 2026-11-22). The page links "Tuition Payment Terms and Conditions" (file `2026-2027TuitionPaymentTermsandConditions.pdf`) and "Financial Aid Information Packet 2026-2027".
- https://resources.finalsite.net/images/v1768486957/covenant/gmuysnpyrcfzpsnlxnnc/2026-2027TuitionPaymentTermsandConditions.pdf (fetched). Tuition $15,490 / $17,790 / $20,490 / $22,790. "Annual Payment – Families may choose to pay the entire balance of tuition owed by May 1, 2026." "Families who submit a completed financial aid application prior to enrollment may contact the Business Office to reduce their non-refundable, non-transferable enrollment deposit by half."
- https://resources.finalsite.net/images/v1768487046/covenant/i3e3yxqehr2pidswgeyq/FinancialAidatCovenantDay-2026-27.pdf (fetched). "The charge for the application is $45.00". New students: "by February 10, 2026, will receive a decision at the time they receive their offer letter from Admissions". Current students: contact "no later than February 10, 2026, to ensure that a reduced enrollment deposit requirement can be applied prior to the February 17 re-enrollment deadline"; "must submit all required tax documents by March 10, 2026".


---

## Tuition History

*Source file: `Covenant Day School - Financial Aid and Tuition - Tuition History.md`*

# Covenant Day School — Financial Aid and Tuition — Tuition History

> **Provenance:** Compiled by Claude Code on 2026-08-15. Two tuition years are
> live simultaneously — the website table shows 2026-27 while the linked payment
> terms PDF shows 2025-26 — so both are recorded with their sources, and the app
> pins its figure to one year explicitly.

### Tuition by band and year

| Grade band | 2025-26 (terms PDF) | 2026-27 (website) | Δ |
|---|---|---|---|
| JK and K | $14,290 | $15,490 | +$1,200 (+8.4%) |
| Grades 1-5 | $16,590 | $17,790 | +$1,200 (+7.2%) |
| Grades 6-8 | $19,290 | $20,490 | +$1,200 (+6.2%) |
| Grades 9-12 | $21,590 | $22,790 | +$1,200 (+5.6%) |

A flat-dollar (not percentage) increase across bands.

### Source snapshots

- 2026-27 table: https://www.covenantday.org/admissions/tuition-financial-aid
 (captured 2026-08-15)
- 2025-26 table: 2025-2026 Tuition Payment Terms and Conditions PDF, page 1:
 https://resources.finalsite.net/images/v1754326613/covenant/bhpp1ljaepvofjcqlxnh/2025-2026TuitionPaymentTermsandConditions.pdf

### The year-pinning decision

**The app uses 2026-27 ($22,790, grades 9-12)** for `top-tuition` and every
tuition figure in prose, matching the 2026-27 basis used for the six existing
schools. The 2025-26 figures above exist so a reader reconciling against the
payment-terms PDF understands the two live years; no app figure mixes years.


---

## Sources referenced across these documents

- https://issuu.com/covenantday/docs/annual_report_2026_pages
- https://projects.propublica.org/nonprofits/organizations/561656570
- https://resources.finalsite.net/images/v1754326613/covenant/bhpp1ljaepvofjcqlxnh/2025-2026TuitionPaymentTermsandConditions.pdf
- https://resources.finalsite.net/images/v1768486957/covenant/gmuysnpyrcfzpsnlxnnc/2026-2027TuitionPaymentTermsandConditions.pdf
- https://resources.finalsite.net/images/v1768487046/covenant/i3e3yxqehr2pidswgeyq/FinancialAidatCovenantDay-2026-27.pdf
- https://www.covenantday.org/admissions/tuition-financial-aid
- https://www.privateschoolreview.com/covenant-day-school-profile
- https://www.schooltuitions.org/school/matthews-nc-covenant_day_school
