# Charlotte Christian School — College Support — Acceptance-Window Research (2023–2026 harmonization)

> **Superseded 2026-11-03.** Charlotte Christian's **2026–27 Academic & Student Profile**
> (PDF created 2026-10-27) prints a full **Classes of 2024–26** acceptance list (213 rows, 211
> distinct institutions), with an asterisk marking each college where a Class of 2026 graduate
> enrolled. Finding 2 below — that "no Class of 2026 acceptance list exists" — therefore no
> longer holds. The app now **merges** the two lists into one **2023–2026** window: the
> profile's 211 institutions plus the 38 that appear only on the brochure's 2023–2025 list, 249
> in all. Bold marks a college where a Class of 2025 graduate (the brochure's bold) or a Class of
> 2026 graduate (the profile's asterisk) enrolled. Where both lists name a college, the profile's
> spelling is kept. 20 colleges are spelled differently on the two lists (e.g. the brochure's
> `University of Michigan-Ann Arbor` and the profile's `University of Michigan`) and count once. The new profile was published at the same Finalsite asset as the 2024–25 edition, so the
> `2024_USprofile_admiss.pdf` URL now serves the 2026–27 document. See
> `Charlotte Christian - College Support - School Profile 2026-2027.md` in this folder.


**Provenance:** Researched by Claude via web research, 2026-08-04, for the `acceptance-years`
plan (harmonize the "Where Graduates Go" window to a 2023 floor).
**School:** Charlotte Christian School, 7301 Sardis Road, Charlotte, NC 28270.
**Question asked:** Can the 2023–2025 acceptance list be extended to include a Class of 2026?

## Sources read

| Source | URL | What it gave |
|---|---|---|
| College Counseling page (live, fetched 2026-08-04) | https://www.charlottechristian.com/academics/college-counseling | Links to the current School Profile + College & Career Planning brochure |
| Class of 2025 page (live) | https://www.charlottechristian.com/academics/seniorclass | The **Class of 2025** is the current graduating-class document ("Celebrating the Class of 2025") — $6.4M scholarships, 99% four-year |
| College & Career Planning brochure (basis on file) | (see charlotte-christian.ts `CCS`) | The **2023–2025** three-year acceptance list, 186 institutions |

## Findings — already at the 2023 floor; 2026 not published

1. **The window already starts at 2023.** Christian's list is a three-year aggregate covering
   the **Classes of 2023, 2024 and 2025** — it satisfies the 2023 floor as-is. There is no
   pre-2023 data to remove. (The `buckets[].note` correctly observes that Yale "appears only on
   the older list" — i.e. a pre-2023 edition — confirming the current list is already
   2023-floored and the older data is already excluded.)

2. **No Class of 2026 acceptance list exists.** The school's current graduating-class document
   is "Celebrating the Class of 2025"; the Class of 2026 has not been published as a graduating
   class. No Class of 2026 acceptance list is available — the window cannot be extended forward.

3. **Update, 2026-12-16 (plan `addschoolglancecc`): the Class of 2026 document is now
   published, and the school's pages give two scholarship totals for that class.** Read in
   Claude in Chrome (the site challenges scripted fetches); the PDF with `pdftotext -layout`.
   - **"Celebrating Seniors 2026"** (8 pages, created 2026-06-05), linked from the live
     College Counseling page and the Upper School page:
     https://resources.finalsite.net/images/v1780683834/charlotte/rq9d9rffc8nnpwdia6gn/CelebratingSeniors2026.pdf
     — "**$3,164,588** in College and University Scholarships (through 5/18/26)". (The
     document lists graduates by name; none is recorded here.)
   - **Upper School page** (https://www.charlottechristian.com/academics/upper-school): "The
     senior class of 2026 was awarded more than $3 million in scholarships and awards."
   - **2026–27 profile**: "Over $3 million in scholarships offered to the class of 2026 based on
     outstanding academic achievement."
   - **Admissions FAQs** (https://www.charlottechristian.com/admissions/faqs): "The senior class
     of 2026 was awarded more than $6.4 million in scholarships and awards."
   - **Diagnosis:** the FAQ's $6.4 million is the **Class of 2025** total ("Celebrating the Class
     of 2025": "$6,400,00 in College and University Scholarships (through 5/19/25)", recorded in
     `Charlotte Christian - College Support - Redesign Research 2026.md`) with the class year
     changed and the figure not. Three school sources, one of them a dated document for that
     class, agree on about $3 million for 2026. The app's two lines are both right as written
     ("Over $3M … Class of 2026", "$6.4M … Class of 2025"). The exact 2026 figure is now
     $3,164,588.
   - The Class of 2026 acceptance list is **not** in this document (it lists honors and
     graduates, not colleges by acceptance). The window decision above is unchanged.

## Decision

**No window change.** Christian stays `2023–2025`. The `colleges` array, `buckets`, `stats`,
`collegesTotal` and `metricValues.ts` rows are unchanged. The existing `caveat` already
explains this is a three-year acceptance list (asterisk = Class of 2025 enrollment only) and
reads correctly under the harmonized framing. This school required verification only, per the
plan.

## Note carried to PR body (out of scope here)

Charlotte Christian's `collegeSupportPrograms/charlotte-christian.ts` `year` field is one of
the seven known English strings that ship untranslated in all non-English locales (documented
in CLAUDE.md). This plan does **not** widen `i18n_fields.mjs`, and adds no new prose to that
skipped field path. Recorded so it is not re-discovered as a new bug.
