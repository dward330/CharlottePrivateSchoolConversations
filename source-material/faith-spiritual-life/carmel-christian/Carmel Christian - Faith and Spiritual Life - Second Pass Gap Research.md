# Carmel Christian School — Faith & Spiritual Life — Second Pass (Gap Research)

**Provenance.** Claude Code /faith-life second pass, 2026-11-28. A targeted pass after
`Carmel Christian - Faith and Spiritual Life - Official Site Research.md` in this folder. It
tried to close that file's "Not found" and "Could not read" items and its INFERENCE lines from
public official pages only: carmelchristian.org, documents the site links as its own, the
school's calendar (the FMX calendar embedded on its Calendar page), the site's sitemap and
the Edlio endpoints. Two site-restricted web searches were used only to find pages; their
summaries are never a source. School confirmed as Carmel Christian School, "1145 Pineville
Matthews Road Matthews, NC 28105" (site footer). Quotes are char-for-char from the raw
downloads.

**Names.** No student is named in this file. New sources that name a student: three news posts
on team Impact Week projects (they name athletes in their athletic roundups: withheld). Adults
in adult roles are named as the school publishes them.

**Kept out on purpose.** Trip prices and exact travel dates (season and year only). Under the
site's E-for-everyone rule, the conduct passages of the 2021-22 Family Handbook are not
recorded.

**LEADs.** Anything dated, read by eye from an image, found only by search, or found only on an
unlinked page is marked LEAD and supports no parent-facing fact.

## Source URLs (new in this pass), and what failed

**Pages and documents (base `https://www.carmelchristian.org`), all read 2026-11-28**

| URL | Holds |
|---|---|
| /sitemap.xml | 59 URLs; two not reached from the menus: `u487093` ("Clay Classic", empty staff list) and `u487136` (menu only). No faith content |
| /apps/events/?id=0 and /apps/events/view_calendar.jsp?id=0 | Edlio "Main Calendar": "No events found" (the school uses the FMX calendar instead) |
| FMX calendar: 3 more event pages (`requests/<id>/occurrences/<id>`) | Event details; no Imago Dei Week description |
| /pdf/Int_Student_Homestay_2025-26%20.pdf (linked from u487080 and its sub-pages) | "INTERNATIONAL HOMESTAY PROGRAM FAMILY HANDBOOK" (2025-26 edition, still the linked one): FAITH section |
| /apps/news/show_news.jsp?REC_ID=977903&id=0 and REC_ID=978157 (image folders 2025/8/25 and 2025/8/26) | Team service during Impact Week (2024-25 school year: dated) |
| /pdf/International_Student_Policies__.pdf (re-read) | Student church attendance with homestay families ("Revised February 2022": LEAD) |
| /pdf/carmel_parent/Family%20Handbook-Final.pdf (re-read) | Chapel uniform, chapel day (2021-22: LEAD) |

**LEADS (not card sources)**

- **2025-26 Homestay Family Handbook**, FAITH: "Your international student may not be a Christian but has chosen to study at CCS with the full awareness that he or she will be living with a Christian homestay family and studying in a Christian school. Your student understands that he or she is expected to attend church functions with your family." It is the edition the live International pages link, but it is the 2025-26 edition: LEAD.
- **International Student Policies** ("Revised February 2022"): "It is not required that our international students profess a saving faith in Jesus Christ. As is the case with other families in our community, we partner with a believing host parent for the purpose of the student’s education and discipleship" … (the sentence continues; cut short here) and "Students are required to attend church regularly with their respective homestay families." Dated: LEAD.
- **2021-22 Family Handbook**: "Regulation Chapel Uniform - Must be worn on Chapel Day" (elementary and middle school uniform pages); "Chapel days or other pre-announced special assemblies require regulation (Chapel) uniforms." Dated and unlinked: LEAD.
- **Search-only**: a site-restricted web search summary described an older job posting for a "Spiritual Life Program Director" leading chapel, missions partnerships, the Windy Gap retreat and student mentoring. The posting was not found on the live Employment page and was not opened: LEAD only, unverified.
- **News, 2024-25 Impact Week** (posted August 2025 by image folder; dated): "The Varsity Men's Basketball team processed almost 6k shoes at Samaritans Feet during Impact Week." and "The CCS JV and Varsity Baseball teams traveled to Western NC to help with disaster relief from Hurricane Helene during Impact Week. The team worked alongside Baptist on Mission, local churches, and residents."

**Tried and failed**

| Tried | Result |
|---|---|
| /apps/search/?q=chapel and /apps/search/index.jsp?q=chapel | 200, "Search Results" shell only (results render in the browser) |
| /apps/events/?id=0, /apps/events/view_calendar.jsp?id=0 | 200, "No events found" |
| /apps/pages/index.jsp?uREC_ID=503056&type=d&pREC_ID=parentuniversity | 200, returns the Community page; no Parent University page |
| /pdf/2022-23%20International%20Student%20Policies%20copy.pdf (linked from u487080/p971146) | 404 (HTML error page). The newer `International_Student_Policies__.pdf` loads |
| Calaméo page images for the 2025-26 IMPACT Report (`p.calameoassets.com/<key>/p2.jpg`, `p6.jpg`) | 403. Only the cover image carries an access token; no further Calaméo attempts were made |
| Site-restricted web search: parent statement of faith, enrollment, chapel, Impact Week | Returned the 2021-22 handbook (LEAD) and pages already read |
| Site-restricted web search: "Parent University", "Connexion Week", "Spiritual Life" | Returned pages already read. The search summary said the HS Discipleship page names Connexion Week; the downloaded page (u587914/p1133090) does not |
| grep of every download for a Bible translation (ESV, NIV, KJV, CSB, NLT, NKJV, NASB) | No match on any live page or current PDF |
| grep of every download for a chapel attendance rule | None outside the 2021-22 handbook (LEAD) |

## Findings (new in this pass)

### Gap 1. What a parent must believe, sign or belong to

- No public page states that a parent signs a statement of faith, a parent agreement or a covenant at enrollment. The application and re-enrollment run inside Veracross and Carmel Parent, both behind logins. The 2021-22 handbook's "Parents’ Statement of Support" remains a LEAD.
- Church membership: no page requires it. The Tuition PDF's "Carmel Baptist Church Member $ 600/child" discount. INFERENCE: non-member families enroll, since a member discount exists.
- Who may sign the pastor's recommendation, and what it asks: still not public (it is sent from inside the application: "The system will automatically send requests and receive their responses.").
- Student faith: no page states a profession-of-faith rule for domestic students. For international students, two linked but dated documents say profession is not required (LEADs above).

### Gap 2. Chapel attendance, dress and place

- Attendance rule: not found on any live page. The Discipleship and calendar pages describe chapel as weekly for every division, and the Graduation Requirements PDF's absence rule covers Windy Gap only.
- Dress: only the 2021-22 handbook (LEAD) names a "Regulation Chapel Uniform". The live admissions FAQ says only "Grades K-8 wear uniforms to school. Grades 9-12 have an appearance code."
- Place: the calendar's "SC Auditorium" stays an INFERENCE for the Student Center Auditorium. The FMX building list includes "Student Center", and the Admissions Calendar PDF names the "Student Center Auditorium", but no event page names the building.

### Gap 3. HS Bible credits, late joiners, translation

- No page gives a credit per course or a rule for a student who joins after 9th grade. The 2026-27 HS Course Description Guide (Calaméo) is the likeliest place; its pages could not be read.
- No Bible translation is named on any live page or current PDF.

### Gap 4. Windy Gap cost and leaders; Imago Dei Week

- Windy Gap: no cost line, no speaker, no staff lead found. The Tuition PDF names "Impact Week & Senior Trip" among HS extra costs and does not mention Windy Gap.
- Imago Dei Week: the calendar event pages give times and divisions only (no description). Whether it is this year's Connexion Week is still not stated.

### Gap 5. Impact Week: month, destinations

- 2026-27 month: no text page. The calendar lists no Impact Week. INFERENCE (weak): the MS & HS Thursday chapel series skips the last Thursday before Easter Break 2027, the same week as 8th-grade Trek Week; no page says the high school is away then.
- Examples from 2024-25 (dated LEAD): a team sorting shoes at Samaritan's Feet, and western NC Hurricane Helene relief "alongside Baptist on Mission, local churches, and residents".

### Gap 6. Parent University and parent groups

- Parent University: named once on u503056; no page, link or calendar entry found.
- Parent prayer groups: closed in the first pass from the calendar (CCS Prayer Ministry, Dads for Carmel, HS Mom's Prayer, ES Parent Book Study). Who leads them is still not stated.

### Gap 7. Who leads spiritual life

- No role description for the Executive Director of Spiritual Life on any live page. The search-only description of an older "Spiritual Life Program Director" posting is a LEAD.
- Directory emails: none. Profiles show only a contact form (14 checked in the first pass), and no live page prints the spiritual life staff's or Bible teachers' addresses.

## Method: gap verdicts

| # | Gap | Verdict |
|---|---|---|
| 1 | Parent statement of faith, agreement, church membership, pastor reference, student profession | Signing and agreement: STILL NOT FOUND ON PUBLIC PAGES (2021-22 handbook LEAD only). Church membership: PARTLY (no requirement stated; member discount exists). Pastor reference signer: STILL NOT FOUND ON PUBLIC PAGES. Student profession: STILL NOT FOUND ON PUBLIC PAGES for domestic students; international students LEAD only |
| 2 | Chapel attendance, dress, place | Attendance: STILL NOT FOUND ON PUBLIC PAGES. Dress: STILL NOT FOUND (LEAD only). Place: PARTLY (SC Auditorium; "Student Center" is an inference) |
| 3 | Bible credit per course, late joiner, translation | STILL NOT FOUND ON PUBLIC PAGES |
| 4 | Windy Gap cost, leaders; Imago Dei Week vs Connexion Week | STILL NOT FOUND ON PUBLIC PAGES |
| 5 | Impact Week month and destinations | Month: STILL NOT FOUND ON PUBLIC PAGES. Destinations: PARTLY (2024-25 examples, dated LEAD) |
| 6 | Parent University; parent group leaders | STILL NOT FOUND ON PUBLIC PAGES |
| 7 | Spiritual life leader's role; staff emails | Role: STILL NOT FOUND ON PUBLIC PAGES. Emails: CLOSED as not published (contact form only) |
| 8 | INFERENCE: one HS Bible course per year | PARTLY: the 2026-27 grid places one course in each year and "Biblical Studies 4"; no credit per course is printed |
| 9 | INFERENCE: MS House meets on Thursdays | Still an INFERENCE (the page says "their Chapel Day"; the calendar's MS chapel is Thursday) |
| 10 | Could not read: Calaméo books | STILL NOT READ (token-gated page images, 403) |

### Quotes re-checked against the raw downloads

Each was searched for in the download it is attributed to (whitespace normalized), and matched:

1. "Your international student may not be a Christian but has chosen to study at CCS with the full awareness that he or she will be living with a Christian homestay family and studying in a Christian school." — Homestay Family Handbook
2. "Your student understands that he or she is expected to attend church functions with your family." — Homestay Family Handbook
3. "It is not required that our international students profess a saving faith in Jesus Christ." — International Student Policies
4. "Students are required to attend church regularly with their respective homestay families." — International Student Policies
5. "Regulation Chapel Uniform - Must be worn on Chapel Day" — 2021-22 Family Handbook
6. "The Varsity Men's Basketball team processed almost 6k shoes at Samaritans Feet during Impact Week." — news REC_ID=977903
7. "The CCS JV and Varsity Baseball teams traveled to Western NC to help with disaster relief from Hurricane Helene during Impact Week." — news REC_ID=978157
8. "The team worked alongside Baptist on Mission, local churches, and residents." — news REC_ID=978157
9. "Grades K-8 wear uniforms to school. Grades 9-12 have an appearance code." — admissions FAQ post
10. "The system will automatically send requests and receive their responses." — u487079
11. "Carmel Baptist Church Member $ 600/child" — 2026-2027 Tuition PDF
12. "Chapel days or other pre-announced special assemblies require regulation" — 2021-22 Family Handbook
13. "As is the case with other families in our community, we partner with a believing host parent" — International Student Policies

## Corrections to the first-pass file

1. **Section 6, "Whether a student must profess faith"** → still not stated for domestic students; two linked but dated international documents say profession is not required and that international students attend church with their homestay families (LEAD).
2. **Section 1, "any chapel dress rule"** → no live page; the 2021-22 handbook (LEAD) names a "Regulation Chapel Uniform" for chapel day in grades K–8.
3. **Section 7, "Mission trip destinations, years or partners for Impact Week"** → 2024-25 examples (Samaritan's Feet; Hurricane Helene relief in western NC with Baptist on Mission), dated LEAD.
4. **Section 6, church membership** → add an INFERENCE: a member discount implies non-member families enroll; no page states membership is not required.
5. **Section 4, published email** → CLOSED as not published: the directory and profiles give a contact form only.
6. **Could not read, Calaméo** → the viewer gives the cover image only; later pages return 403.
7. **LEADS** → add the 2025-26 Homestay Family Handbook, the international policies' church-attendance line, and the search-only "Spiritual Life Program Director" posting.
8. **New source naming students** → three news posts on Impact Week team projects name athletes: withheld.
9. **No new conflict** between live pages. The search summary's claim that the HS Discipleship page names Connexion Week is wrong against the download, and is not a school-page conflict.
