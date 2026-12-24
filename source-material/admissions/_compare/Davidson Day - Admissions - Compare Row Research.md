# Davidson Day - Admissions - Compare Row Research

**Provenance.** Researched 2026-12-08 by Claude Code for the draft Admissions Compare rows
(current cycle: fall 2027 entry, the 2027–28 entry cycle). Method: the school's own live
pages, read in a real browser through the Claude in Chrome extension because davidsonday.org
answers scripted fetches (WebFetch) with HTTP 403. A web search restricted to davidsonday.org
was used only as a lead to further school pages. No third-party site is evidence here. No
student is named.

| Row key | Cell | Source URL | Supporting quote (school's own page) |
|---|---|---|---|
| adm-deadline-k | Not stated | https://www.davidsonday.org/admission/admission-process | The live admission-process page lists five steps and gives no application date |
| adm-deadline-9 | Not stated | https://www.davidsonday.org/admission/admission-process | As above; no grade-level deadline on any live admission page |
| adm-decision-9 | First round: beginning of March | https://www.davidsonday.org/admission/admission-process | "The first round of admission decisions are released at the beginning of March." |
| adm-app-fee | $100 | https://www.davidsonday.org/admission/admission-process | "you'll also send an application fee of $100" |
| adm-testing-fee | Not stated | https://www.davidsonday.org/admission/admission-process | No testing fee named on any live page |
| adm-deposit | Required; amount not stated | https://www.davidsonday.org/enrollment-instructions | "the enrollment deposit will be drafted immediately from the bank account on file" |
| adm-test-k | Gesell Readiness Assessment (JK–1st) | https://www.davidsonday.org/admission/admission-process | "Junior Kindergarten through 1st Grade students will take the Gesell Readiness Assessment" |
| adm-test-9 | ISEE (grades 5–12) | https://www.davidsonday.org/admission/admission-process | "5th through 12th Grade students will take the Independent School Entrance Exam (ISEE)" |
| adm-visit-9 | Shadow day (half or full day), a step in the process | https://www.davidsonday.org/admission/admission-process | Step 3, "Schedule Your Child's On-Campus Visit … during the shadow day" |
| adm-interview-9 | Family interview with admission team | https://www.davidsonday.org/admission/admission-process | "set up a time for your family to meet with our admission team" (step 1, "initial interview and tour") |
| adm-recs-9 | Teacher recommendations (number not stated) | https://www.davidsonday.org/admission/admission-process | "we request current transcripts and teacher recommendations" |
| adm-priority | Not stated | https://www.davidsonday.org/enrollment-instructions | The page mentions current families enrolling a sibling only about the deposit bank account, not admission priority |

### Grade-split rows (added 2026-12-08)

| Row key | Cell | Source URL | Supporting quote (school's own page) |
|---|---|---|---|
| adm-deadline-tk | JK (Junior Kindergarten): Not stated | https://www.davidsonday.org/admission/admission-process | The school's grade is "Junior Kindergarten"; no application date on any live page |
| adm-decision-tk | JK: first round, beginning of March | https://www.davidsonday.org/admission/admission-process | "The first round of admission decisions are released at the beginning of March." (one line for all grades) |
| adm-deadline-k-split | Not stated | https://www.davidsonday.org/admission/admission-process | No grade-level deadline on any live admission page |
| adm-decision-k | First round: beginning of March | https://www.davidsonday.org/admission/admission-process | "The first round of admission decisions are released at the beginning of March." |
| adm-deadline-6 | Not stated | https://www.davidsonday.org/admission/admission-process | No grade-level deadline on any live admission page |
| adm-decision-6 | First round: beginning of March | https://www.davidsonday.org/admission/admission-process | "The first round of admission decisions are released at the beginning of March." |
| adm-test-tk | Gesell Readiness Assessment | https://www.davidsonday.org/admission/admission-process | "Junior Kindergarten through 1st Grade students will take the Gesell Readiness Assessment" |
| adm-test-6 | ISEE (grades 5–12) | https://www.davidsonday.org/admission/admission-process | "5th through 12th Grade students will take the Independent School Entrance Exam (ISEE)" |

## Source URLs

- https://www.davidsonday.org/admission/admission-process (live; read 2026-12-08 in Chrome)
- https://www.davidsonday.org/enrollment-instructions (live; read 2026-12-08 in Chrome)
- https://www.davidsonday.org/admission/tuition-and-affordability (live; read 2026-12-08; covers financial aid only: Clarity application, $60 fee, February 15 aid deadline, no admission deadline or deposit amount)
- https://www.davidsonday.org/admission/visit-our-campus (live; tours and open houses, no dates or fees)

## Method

- WebFetch of https://www.davidsonday.org/admission/admission-process returned HTTP 403, so every
  school page was read in Chrome through the extension (page textContent).
- https://www.davidsonday.org/admission redirects to /admission/visit-our-campus.
- https://www.davidsonday.org/financial-aid-faqs and https://www.davidsonday.org/deposit-instructions
  both return the site's 404 page on 2026-12-08. A search-engine summary attributes a $2,400
  per-student deposit labeled for 2022–2023 to the deposit page; that page is gone, so the
  amount is not carried (old, not live).
- A search-engine summary also cited an application "priority deadline" of February 1 with
  rolling review afterwards. That wording does not appear on the live admission-process page
  (full text read, no date in it), so it is treated as a lead from an older page version and
  the deadline cells are "Not stated". Worth a question to the admission office.
- The admission application itself lives on the school's myschoolapp portal
  (davidsonday.myschoolapp.com), which needs a login and was not opened.
- 2026-12-08 (follow-up): grade-split rows (JK, K, 6th) added from the same live
  admission-process page read in Chrome earlier the same day. The school names the grade
  before kindergarten "Junior Kindergarten". Its one decision line ("beginning of March") is
  not grade-specific, so it is applied to JK, K and 6th alike. No grade-level application
  deadline is published on any live page. `adm-deadline-k-split` repeats `adm-deadline-k`
  above (same value).

### Re-verification 2026-12-24 (plan voicepass5, implement)

Read in Claude in Chrome. https://www.davidsonday.org/enrollment-instructions still says "Once the signed enrollment
contract is submitted, the enrollment deposit will be drafted immediately from the bank account on file." No amount is
given. The `adm-deposit` cell now names that trigger.
