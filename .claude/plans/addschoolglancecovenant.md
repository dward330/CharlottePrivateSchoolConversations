---
name: addschoolglancecovenant
title: Add Covenant Day School to School at a Glance (four tiles, five cards), and fix the two cards it contradicts, English first
status: implemented
phases: 2
created: 2026-12-22
branch: feat/addschoolglancecovenant
prs: [625]
---

# Add Covenant Day School to School at a Glance

## Goal

Give Covenant Day's page the School at a Glance section eight schools already have: four stat
tiles and five cards (Students & Campus, The Faculty, Accreditation & Leadership, The School's
Finances, History). It is the area's ninth school. Two Covenant cards that the new research
contradicts are corrected in the same plan: College Support's faculty-degree tile and Financial
Aid & Tuition's "budgets not published" tile. It works when the section renders on
`/school/covenant-day/` between the Welcome Video and Latest News, every figure matches its cited
page, the three areas agree, and all nine prose locales carry it.

## Context

- **The area is built; a new school is data only.** Registry, types and overlay loader:
  `src/data/schoolGlance.ts` (`SCHOOL_GLANCE_CARDS`, `GlanceIcon`, `GlanceWord`, `PROGRAMS`).
  One file per school in `src/data/schoolGlance/<slug>.ts`; rules in
  `src/data/schoolGlance/README.md`. Placement, contents lists, scroll boxes (more than six
  entries), the two-up layout and the NOT STATED legend are built in.
- **Mirror `src/data/schoolGlance/carmel-christian.ts`**, the newest and reviewed file and also
  a church-ministry school with an annual report and no Form 990: header comment, `src()` helper,
  source constants, card shapes, `verify` style. Its plan, `.claude/plans/addschoolglancecm.md`,
  is the closest model for every step below, including its *Implementation notes*.
- **Research record** (2026-12-22, uncommitted):
  `source-material/school-at-a-glance/covenant-day/Covenant Day School - School at a Glance - Official Site Research.md`.
  Sources S1–S18 with URLs, every quote, *Stated two ways* (with the user's decisions), *Not
  found*, *LEADs*, *Method* and a same-day *Re-verification*. **Every printed figure must trace
  to it.**
- **How to read the sources.**
  - covenantday.org is a Finalsite site: open it **in Claude in Chrome** (scripted fetches get a
    Cloudflare challenge). Read `textContent`, not `innerText`: the About page's history timeline
    sits in hidden decade tabs. From an open covenantday.org tab, same-site pages can be
    `fetch()`ed and parsed with `DOMParser`. Strip `?`, `=`, `&` and email addresses from what a
    script returns; the extension blocks a result holding a query string, and each string in a
    result is cut at 1,000 characters, so return arrays of chunks.
  - The 2026–27 High School Profile (S12) is an image-only PDF; read it as an image.
  - The 2025–2026 Annual Report (S13) is an Issuu flipbook. Its page images open directly at
    `https://image.isu.pub/261002190728-f67170d1fbfd3a9022120b26490a309d/jpg/page_<n>.jpg`
    (2312×2992); zoom every figure. Contents: p.2 Head of School letter, p.4 Operating Budget,
    p.5 School-Church Partnership, p.6 Giving, p.12 Capital Campaign.
- **No Form 990.** ProPublica (S18) says the IRS designates Covenant Day School Inc (EIN
  56-1656570) a religious organization not required to file. Financial Aid & Tuition already
  says so. Every financial figure comes from the school's own Annual Report or its campaign page.
- **Facts other areas already print** (checked 2026-12-22):
  - **College Support** (`src/data/collegeSupportPrograms/covenant-day.ts`): the stat tile
    `{ value: '74%', label: 'of HS faculty hold advanced degrees' }` (~line 176), from the
    August 2026 profile, and the header comment ~line 21 "(74% advanced degrees, …)". The live
    High School page (S6) says "83% of whom hold post-baccalaureate degrees" and "over 83% of high
    school teachers hold post-baccalaureate degrees". College Support also prints 350 high school
    students (~line 654), 2006 as the first graduating class (~line 188), and NACCAP and NACAC
    membership. No Compare row holds the degree figure.
  - **Financial Aid & Tuition** (`src/data/financialAidReports.ts`, Covenant's `fa-numbers`
    section ~lines 1017–1034): tiles `No 990` and `{ value: 'Not published', label: 'aid totals,
    averages, or budgets' }` (line 1023; Carmel's similar string at line 2091 is a different
    school, leave it), and `figureNote` "The school publishes no share of students on aid, no
    total awarded and no average award." The Annual Report now publishes the 2025–26 operating
    budget and one combined line, "Less: Financial Aid & Base Discounts $1,406,137".
  - **Faith & Spiritual Life** (`src/data/faithLife/covenant-day.ts`): "a ministry of Christ
    Covenant Church (PCA)" (~line 58, 250), the mission quote (~line 240), "The Session (the
    elders) of Christ Covenant Church appoints the Board of Trustees" (~line 301), Mark Helmer as
    Head of School (~line 356). All agree with this plan's wording.
  - **Sports** (`src/data/sportsPrograms/covenant-day.ts` ~lines 412, 418): Warner Park, 27
    acres. Also "An 800-seat gym" (the campus map says "more than 800 fans"); the gym is **not**
    printed here. **The Arts** prints the 200-seat Lions Theater; only its 2000 opening year is
    printed here, which no Arts card dates.
  - No other Covenant card prints an enrollment figure.
- **Worded cell values are translated** (`WORDED_VALUES` in `scripts/i18n_fields.mjs`: a
  Glance `size`/`faculty`/`finances` cell value with two letters in a row). Here: `JK–12`,
  `54,000 square feet`, `27 acres`, `All` (twice), `$10.5 million`, `$7.5 million`. Every other
  value stays a figure. College Support's `transcript.stats[].value` is extracted too, so the
  83% tile is a Phase 2 unit.
- **Off Compare** (`COMPARE_DEFERRED_TOPICS`), so no Compare cells. Counted in the `/add-school`
  area floor: `npm run coverage:floor` shows Covenant Day at **9/13** areas before this plan.

## Decisions

- **GO** (`/school-at-a-glance`, 2026-12-22): tiles 4/4; all five cards fill (the bar was 3 of 5,
  60% of Davidson Day's five).
- **Data only; no design step.** Every cell uses an existing icon and word chip, and every
  `href` is an existing field.
- **User decision 1 (2026-12-22, "1,052, dated (Recommended)"):** enrollment is `1,052`, as of
  June 30, 2026, from the Annual Report. Fast Facts' "1,030 AVERAGE ENROLLMENT", About's
  "approximately 1,030" and the profile's "more than 1,050" go in a `verify` note only.
- **User decision 2 (2026-12-22, "83%, and move College Support"):** The Faculty prints the live
  High School page's `83%`, and College Support's tile moves to the same figure and wording in
  this plan (Step 7). The profile's 74% of full-time faculty goes in `verify` notes and the
  research records.
- **User decision 3 (2026-12-22, "Narrow the tile (Recommended)"):** the Finances card prints the
  budget **without** the aid line. Financial Aid & Tuition's tile and `figureNote` are narrowed,
  and its `fa-numbers` section gains the combined $1,406,137 line, labeled as aid plus discounts
  (Step 8).
- **Tiles: `1,052` · `6:1-11:1` · `1989` · `20-22`.** No re-enrollment rate or alumni count is
  published, so the last two places take the next fill-ins: founding year, then average class
  size. `6:1-11:1` and `20-22` keep the school's hyphen, as printed.
- **No debt, anywhere** (user's standing rule, 2026-12-16): not the Annual Report's Total Debt or
  Debt Service, and not the campaign page's debt paragraph. The expense cells list four lines and
  leave Debt Service out, so **no text may say the lines add up to the total.** The "98%" cell
  comes from the debt paragraph's last sentence, which is about the budget, not debt; print only
  that sentence's fact.
- **Church support prints `$234,000`, the 2025–26 budget line.** Page 5 of the same report says
  "currently $241,000"; a `verify` note records it.
- **Left out:** the tuition range (Financial Aid), the Booster and Covenant Arts giving lines,
  the 80% sports participation (athletics), CISAA/NCISAA (Sports), the gym and theater seats
  (Sports, Arts), the Head of School's family, every alumni class note, the Who We Are page's
  human-sexuality passage (site rated E), and the "Lions Fund goal of $200K" (a 2025 Giving Day
  target).
- **The 2006 first graduating class** comes from the profile, as College Support prints it. It
  is a registered dependent.
- **Colors `#002855` / `#1E7EA7`**, the pair Covenant's Faith & Spiritual Life section uses.
- **Plan name `addschoolglancecovenant`** follows the earlier schools.

## Approvals needed

None. The area's design and its standing approval for any school's data points are from
2026-12-14, no new shape needs a drawing, and the two cross-area corrections are the user's own
decisions of 2026-12-22.

## Source material

- The research record above: new, **uncommitted**. Step 3 commits and ingests it.
- Two existing records gain dated notes (Steps 7 and 8):
  `source-material/college-support/covenant-day/Covenant Day School - College Support - Academic Case.md`
  and
  `source-material/financial-aid-tuition/covenant-day/Covenant Day School - Financial Aid and Tuition - Deep Dive Report.md`.

## Out of scope

- Compare rows for this area; any component, CSS or chrome-key change.
- Other Covenant cards, except the two corrections in Steps 7 and 8.
- The address difference (profile "201 Covenant Church Lane" vs Admissions "800 Fullwood Lane"):
  recorded only.
- Deploying.

## Steps

### Phase 1 — English

1. **Branch.** `git checkout main && git pull && git checkout -b feat/addschoolglancecovenant`.

2. **Re-read the live pages (the `/implement` freshness rule).** In Claude in Chrome: S2 Fast
   Facts; S1 About (timeline, accreditations); S5 FAQ (accreditation, class sizes, licensing);
   S4 Leadership (Head of School, board, officers); S6 High School ("83%"); S8 Forever Covenant
   ("$7.5 million raised", "$10.5 million", "98%", "fall of 2027"); S7 Campus Map ("54,000",
   "27-acres"); S10 Endowments (the eight fund names); S14 directory ("Donna Deans MS
   Principal"); S12 profile administration block (Jason Klohr, Britton Goodling); S13 pp. 4, 6
   (zoom). A moved figure: tell the user the old value, the new one and the URL. Add
   `### Re-verification <date> (plan addschoolglancecovenant, implement)` under the record's
   `## Method`.

3. **Commit and ingest the record.** Stage its explicit path, then run the
   `ingest-source-material` skill for topic `school-at-a-glance`, school `covenant-day`. Expect
   `src/content/school-at-a-glance/covenant-day.json`, the school's entry in `src/data/schools.json`
   and its `.claude/docs/school-at-a-glance/` note. If `schools.json` comes back reordered, restore
   HEAD's order and trailing newline. Restore any other school's note that changed only its date.
   `npm run check:metrics`: no new unmatched subtopic.

4. **Write `src/data/schoolGlance/covenant-day.ts`**, exporting `covenantDay: SchoolGlanceProgram`.

   - **Header comment:** how the sources were read (Chrome, `textContent`, the profile and
     Annual Report as images); no Form 990; what is kept out on purpose (every debt figure, the
     aid line, tuition, the Booster and Arts giving lines, the 80% participation, the Head's
     family, alumni class notes, the human-sexuality passage); the facts restated from College
     Support, Sports and Faith & Spiritual Life; the colors.
   - **Source constants**, labels prefixed `covenantday.org — `, URLs from the record's Sources
     table: ABOUT (S1), FACTS (S2), WHO (S3), LEADERSHIP (S4), FAQ (S5), HIGH_SCHOOL (S6),
     CAMPUS_MAP (S7), FOREVER (S8), LIONS_FUND (S9), ENDOWMENTS (S10), INTERNATIONAL (S11), STAFF
     (S14), plus `PROFILE: Source = { label: 'Covenant Day — 2026–27 High School Profile (PDF)', url: <S12> }`
     and `ANNUAL_REPORT: Source = { label: 'Covenant Day — 2025–2026 Annual Report (Issuu, linked from the Lions Fund page)', url: <S13> }`.
     Drop any that no card cites.
   - `colors: { brand: '#002855', gold: '#1E7EA7' }`.
   - **`stats`**, in this order:
     - `{ value: '1,052', label: 'students enrolled', note: 'junior kindergarten through grade 12, June 30, 2026' }`
     - `{ value: '6:1-11:1', label: 'students per teacher', note: 'the school’s average student-to-teacher ratio' }`
     - `{ value: '1989', label: 'year founded', note: 'the first high school opened in 2005' }`
     - `{ value: '20-22', label: 'average class size', note: 'most middle and high school classes' }`

   - **`size`**. Headline: "Covenant Day had 1,052 students, from junior kindergarten through
     grade 12, on June 30, 2026. Its average student-to-teacher ratio is 6:1-11:1." Cells:

     | # | icon | title | value | text |
     |---|---|---|---|---|
     | 1 | users | Students enrolled | `1,052` | Junior kindergarten through grade 12, on June 30, 2026, from the school’s 2025–26 Annual Report. |
     | 2 | users | High School students | `350` | Students in grades 9–12, from the school’s 2026–27 profile. |
     | 3 | users | Lower and Middle School students | notStated | The school does not publish enrollment for these grades. |
     | 4 | chart | Students per teacher | `6:1-11:1` | The school’s average student-to-teacher ratio. This is not the same as class size. |
     | 5 | monitor | Average class size, junior kindergarten | `12` | From the school’s admissions questions page. |
     | 6 | monitor | Average class size, kindergarten | `15` | From the same page. |
     | 7 | monitor | Average class size, grades 1–3 | `20` | From the same page. |
     | 8 | monitor | Average class size, grades 4–5 | `22` | From the same page. |
     | 9 | monitor | Average class size, middle and high school | `20-22` | Most classes. Size depends on the subject and level, and many high school classes are smaller. |
     | 10 | users | Grades served | `JK–12` | A Christ-centered, college-prep school and a ministry of Christ Covenant Church (PCA). |
     | 11 | pin | High school building | `54,000 square feet` | Opened in 2016, with labs, a greenhouse, a makerspace and a college guidance suite. |
     | 12 | pin | Warner Park | `27 acres` | Athletic fields directly across from the main campus. |
     | 13 | pin | Campus | notStated | The school does not give the size of its main campus in Matthews. |
     | 14 | refresh | Re-enrollment rate | notStated | The school does not publish how many students return each year. |
     | 15 | cap | Alumni | notStated | The school does not publish how many graduates it has. |

     `note`: `{ strong: 'International Program.', text: 'High school students from Haiti, France, Germany, China, Ethiopia, Honduras and Nigeria have studied at Covenant Day, living with host families during the school year.' }`
     Sources: ANNUAL_REPORT, PROFILE, FACTS, FAQ, WHO, CAMPUS_MAP, INTERNATIONAL, ABOUT.
     `verify`:
     - "Enrollment is stated four ways: 1,052 (Annual Report, as of June 30, 2026), “more than 1,050” (2026–27 profile, Aug 2026), “1,030 AVERAGE ENROLLMENT” (Fast Facts) and “approximately 1,030” (About). User decision 2026-12-22: print the dated 1,052."
     - "1,052 and the budget figures are from the 2025–26 Annual Report, read by eye from page images on Issuu."
     - "6:1-11:1 and 20-22 keep the school's hyphen as printed."
     - "Warner Park's 27 acres are also on the Sports card (registered dependent). The gym's “more than 800 fans” and the Lions Theater's 200 seats are left to Sports and The Arts."
     - "Re-enrollment and alumni counts: not found on About, Fast Facts, the FAQ, the High School page, the Lions Fund page, the profile or the Annual Report."

   - **`faculty`**. Headline: "Covenant Day had 175 full-time employees on June 30, 2026. Over
     83% of its high school teachers hold a degree beyond a bachelor’s." Cells:

     | # | icon | title | value | text |
     |---|---|---|---|---|
     | 1 | users | Full-time employees | `175` | Teachers and staff, on June 30, 2026, from the school’s 2025–26 Annual Report. |
     | 2 | users | Teachers | notStated | The school does not say how many of its employees teach. |
     | 3 | cap | High school teachers with advanced degrees | `83%` | Teachers holding a degree beyond a bachelor’s, from the school’s High School page. |
     | 4 | cap | Lower and Middle School advanced degrees | notStated | The school gives this share for high school teachers only. |
     | 5 | cap | High school teachers’ degrees | `All` | Every high school teacher has a bachelor’s or master’s degree and takes training each year. |
     | 6 | doc | Teaching licenses | `All` | Every teacher is licensed or working toward a license in the subject they teach. |
     | 7 | clock | How long teachers stay | notStated | The school does not give average tenure or years of experience. |

     Sources: ANNUAL_REPORT, HIGH_SCHOOL, PROFILE, FAQ, STAFF.
     `verify`:
     - "High school degrees are stated two ways: the live High School page says “over 83%” hold post-baccalaureate degrees; the August 2026 profile says 74% of full-time high school faculty hold advanced degrees. User decision 2026-12-22: print the live page's 83% here and on College Support (registered dependent)."
     - "175 counts full-time employees, not only teachers. The staff directory lists everyone and states no count; no count was made from it."

   - **`governance`**. Headline: "Christian Schools International, SACS (now AdvancED) and the
     National Council for Private School Accreditation accredit Covenant Day. Mark Helmer is its
     fourth Head of School, and a Board of Trustees appointed by Christ Covenant Church oversees
     it." One group, entries:
     - `accredited` "Christian Schools International": "A Christian school association (CSI) that accredits schools."
     - `accredited` "Southern Association of Colleges and Schools": "SACS, which the school notes is now called AdvancED."
     - `accredited` "National Council for Private School Accreditation": "A national body (NCPSA) that accredits private schools."
     - `member` "Associations": "The North Carolina Association of Independent Schools (NCAIS), the National Association of Secondary School Principals (NASSP), the North American Coalition for Christian Admissions Professionals (NACCAP), the National Association for College Admission Counseling (NACAC) and the Association of Middle Level Educators."
     - `member` "Council on Educational Standards and Accountability": "The school is a candidate (CESA)."
     - `head` "Mark Helmer, Head of School": "The school’s fourth Head of School. In 27 years at Covenant Day he has also been associate head of school, lower school principal, a classroom teacher, assistant athletic director and a coach."
     - `leader` "Jason Klohr, Associate Head of School"
     - `leader` "Britton Goodling, High School Interim Principal"
     - `leader` "Donna Deans, Middle School Principal"
     - `board` "Board of Trustees, 2026–2027", `href` LEADERSHIP: "The Session (the elders) of Christ Covenant Church appoints up to 15 trustees, each for a three-year term. The board hires only the Head of School. Drew Peterson is chairman, Brandon Ruby vice chairman, Courtney Silver secretary and Josh Grissom treasurer."
     - `mission` "The school’s mission", `href` WHO: "“The mission of Covenant Day School is to assist the Christian family by providing an education marked by a biblical worldview and academic excellence so that students are equipped to be salt and light for God’s glory.”" (byte-identical to Faith & Spiritual Life's quote; copy it from that file)
     - `motto` "Every thought captive": "“We are taking every thought captive to the obedience of Christ.” From 2 Corinthians 10:5."
     - `colors` "Navy blue": "The school’s main color. Its mascot is the Lion."

     13 entries, so the card scrolls. Sources: FAQ, PROFILE, ABOUT, LEADERSHIP, STAFF, WHO, FACTS,
     ANNUAL_REPORT.
     `verify`:
     - "About lists the accreditors and NCAIS under one “Accreditations & Affiliations” heading. The FAQ and the profile name only CSI, SACS/AdvancED and NCPSA as accreditors, so NCAIS prints as a membership."
     - "The profile and FAQ call CESA a candidacy among memberships; printed as the school frames it."
     - "Helmer's bio also names his family; left out (no personal staff detail). His start date as head is not published."
     - "The Lower School principal is not named on any page read. The first three Heads of School are not named."
     - "The board's fifteen 2026–2027 names include the Head of School, ex officio. Only the officers are printed."
     - "The school's verse is 2 Corinthians 10:5b; the entry says 10:5 for plain reading."

   - **`finances`**. Headline: "Covenant Day’s operating budget for 2025–26 was $19,045,463. Gifts
     that year came to $3,398,164, and its endowments held $8,384,504 on June 30, 2026." Cells:

     | # | icon | title | value | text |
     |---|---|---|---|---|
     | 1 | doc | Operating budget | `$19,045,463` | Income and spending for 2025–26, from the school’s Annual Report. |
     | 2 | bars | Tuition and fees | `$19,822,600` | Gross tuition and fees in the 2025–26 budget, before financial aid and discounts. |
     | 3 | bars | Paid by tuition and school revenue | `98%` | The share of the operating budget paid by net tuition and other school revenue. |
     | 4 | bars | Interest and endowment draw | `$280,000` | Other income in the 2025–26 budget. |
     | 5 | heart | Support from the church | `$234,000` | Christ Covenant Church’s direct support in the 2025–26 budget. The church also funds and keeps up some buildings students use every day. |
     | 6 | heart | Gifts to the budget | `$115,000` | Donations that support the 2025–26 operating budget. |
     | 7 | bars | Salaries and benefits | `$14,205,437` | Employee pay, benefits and related costs in the 2025–26 budget. |
     | 8 | bars | Classroom and operating costs | `$2,100,301` | Curriculum, classroom needs, technology and other operating costs. |
     | 9 | bars | Buildings and facilities | `$1,419,125` | Support for buildings and facilities in the 2025–26 budget. |
     | 10 | bars | Athletics and Warner Park | `$892,000` | Athletics and upkeep of Warner Park in the 2025–26 budget. |
     | 11 | bank | Endowments | `$8,384,504` | An endowment is money a school invests and draws on each year. This is the value of the school’s eight named endowments on June 30, 2026; most pay for scholarships. |
     | 12 | heart | Lions Fund | `$458,110` | The school’s annual fund, given in 2025–26. Gifts go to the school’s greatest needs. |
     | 13 | heart | All cash gifts, 2025–26 | `$3,398,164` | Every cash gift that year, including the capital campaign. |
     | 14 | users | Donors, 2025–26 | `629` | Parents, grandparents, alumni, staff, board members and friends who gave. |
     | 15 | heart | Forever Covenant campaign goal | `$10.5 million` | A capital campaign to rebuild Warner Park with a field house, an eight-lane track and stadium seating. |
     | 16 | heart | Raised so far | `$7.5 million` | Raised toward the goal, as the campaign page reports. |
     | 17 | heart | Warner Park gifts, 2025–26 | `$2,707,136` | Cash given to the campaign in 2025–26. |

     `href`: cell 11 ENDOWMENTS; cell 12 LIONS_FUND; cells 15–17 FOREVER.
     Sources: ANNUAL_REPORT, LIONS_FUND, FOREVER, ENDOWMENTS.
     `verify`:
     - "The Annual Report's Total Debt and Debt Service lines and the campaign page's debt paragraph are left out on purpose (user, 2026-12-16: no debt on any Glance card). Do not add them back. The four expense cells therefore do not add up to the budget; no text may say they do."
     - "The budget's “Less: Financial Aid & Base Discounts $1,406,137” line is printed in Financial Aid & Tuition, not here (user decision 2026-12-22)."
     - "Church support: the budget line is $234,000; page 5 of the same report says “currently $241,000”. The budget line is printed, dated 2025–26."
     - "98% is from the Forever Covenant page (“funded 98% by net tuition and other school revenue”), undated."
     - "The school files no Form 990 (IRS religious organization, EIN 56-1656570). Net assets are not published."
     - "The eight named endowments: Cedarholm, Reeder, Rice Diversity, Faith, Excellence in Teaching, Faculty, McKnight and Roper. The page explains each; most fund need-based scholarships."
     - "Left out: the Booster Club ($92,565) and Covenant Arts ($22,700) giving lines, endowment gifts ($30,946), other gifts ($86,707) and the $691,028 non-capital total."

   - **`history`**. Headline: "Covenant Day opened in 1989 with 149 students in kindergarten
     through grade 5. Its first high school opened in 2005, and its current high school building
     in 2016." One unheaded group:
     - `1989` "Covenant Day opens": "Christ Covenant Church and a small group of men and women start the school with ten paid teachers, a handful of volunteers and 149 students in kindergarten through grade 5."
     - `1991` "Wilcox C Building": "The school’s first building for its middle school."
     - `1999` "Warner Park": "The first fields are built. The park is named for Anne Warner, the school’s first athletic director."
     - `2000` "Lions Theater": "The theater is added to the Wilcox C Building."
     - `2004` "Tennis courts": "The school builds its tennis courts."
     - `2005` "The first high school opens": "It meets in what is now the middle school building."
     - `2006` "First graduating class": "The first class graduates from the high school."
     - `2011` "New space and fields": "The Wilcox C Building adds to its Fireplace Room and an Academic Resources suite. Warner Park gains baseball, soccer and practice fields and a tennis pavilion."
     - `2013` "Butterfly Garden": "The first Butterfly Garden is planted behind the A Building."
     - `2016` "The current high school building": "It opens, and the lower school gets new playground equipment."
     - `2024` "Covenant Field/Davis Track": "A field and track at the middle school open for play, PE and track practice."
     - `2025` "Worship and choir room": "Construction begins on an addition to the Wilcox C Building."
     - `2025` "Forever Covenant", `href` FOREVER: "The school launches the capital campaign’s first phase, at Warner Park."
     - `2026` "The 1989 Society": "A new giving circle, named for the year the school was founded."
     - `2027` "Warner Park’s new facilities", `href` FOREVER: "Targeted to be ready for use by fall 2027.", `muted`: "A target, not a finished project."

     15 entries, so the card scrolls. Sources: ABOUT, PROFILE, FOREVER, ANNUAL_REPORT, FACTS.
     `verify`:
     - "2006 is from the profile (“Since 2006, the year of its first graduating class” is College Support's wording; registered dependent). No live page dates the first class."
     - "The timeline also notes the 2016 playground and the 2011 pavilion; both kept. No founders are named beyond Christ Covenant Church and “a small group of men and women”."
     - "The 1989 Society was formerly called the Leadership Circle (Annual Report p. 2)."

5. **Register the school.**
   - `src/data/schoolGlance.ts`: import `covenantDay` from `./schoolGlance/covenant-day.ts`, add
     `'covenant-day': covenantDay` to `PROGRAMS` (alphabetical, after
     `'charlotte-latin'`), and name the school and plan in the comment above `PROGRAMS`.
   - `src/data/schoolGlance/README.md`: add the school to the intro ("…and Covenant Day School
     on <date> (plan `addschoolglancecovenant`), likewise"), and to *Rules* its dependents:
     College Support (350 high school students, the 83% of high school teachers with advanced
     degrees, the 2006 first graduating class, NACCAP and NACAC), Sports (Warner Park's 27 acres),
     Faith & Spiritual Life (a ministry of Christ Covenant Church (PCA), the mission quote, the
     Session's appointment of trustees, the Head of School). Say it files no Form 990, that its
     finances come from its Annual Report, and that Financial Aid & Tuition prints its aid-and-
     discounts line.
   - `src/data/newContent.ts`, under *School at a Glance* after Carmel's line:
     `{ kind: 'area', school: 'covenant-day', area: 'school-at-a-glance', addedOn: '<UTC merge date>' }, // plan addschoolglancecovenant`.
     Set the real UTC merge day before merging.

6. **Dependents and schema.**
   - `scripts/data_dependents.json`: in the `school-at-a-glance` entry, widen the College Support,
     Sports, Faith & Spiritual Life and Financial Aid fields with Covenant's facts above (for
     Financial Aid: the budget prints here; the aid-and-discounts line prints only in
     `fa-numbers`). Widen the matching School at a Glance mentions in the `faith-spiritual-life`
     entry and any College Support entry.
   - `scripts/gen_data_schema.mjs`: extend the area's dependents paragraph the same way. Then
     `npm run schema` and `npm run check:schema`.
   - `.claude/docs/DATA-SCHEMA.md` must show the school in §1 and every data point first carried
     here (for example the four single-grade class-size cells, High school building, Warner Park,
     Full-time employees, Teaching licenses, Paid by tuition and school revenue, Support from the
     church, Gifts to the budget, Donors, Raised so far, Warner Park gifts). If one is missing, fix
     the generator, never the doc.
   - `npm run dependents` prints the widened items; run `node --test scripts/notify_dependents.test.mjs`
     (or the runner its header names).
   - `npm run coverage:floor` after: Covenant Day 9/13 → 10/13; the printed bar should not move.

7. **College Support: the degree tile (user decision 2).** In
   `src/data/collegeSupportPrograms/covenant-day.ts`:
   - ~line 176: `{ value: '74%', label: 'of HS faculty hold advanced degrees' }` →
     `{ value: '83%', label: 'of HS teachers hold a degree beyond a bachelor’s' }`.
   - ~line 21 header comment: replace "(74% advanced degrees, 3.5 units of Bible)" with a note
     that the profile's 74% of full-time HS faculty is superseded by the live High School page's
     "over 83%" (user, 2026-12-22), and add the High School page URL to that card's `sources` if it
     is not there.
   - In the Academic Case record (see *Source material*), add a dated note under the 74% bullet:
     the live High School page says "over 83% of high school teachers hold post-baccalaureate
     degrees"; the live page wins (2026-12-06 rule), and College Support prints 83% (plan
     `addschoolglancecovenant`, user 2026-12-22).
   - Grep the repo for any other Covenant copy of `74%` in College Support (`src/data`,
     `src/content/college-support/covenant-day.json` after re-ingest) and fix it the same way.
     Re-ingest `college-support` for `covenant-day` if the record changed.

8. **Financial Aid & Tuition: the `fa-numbers` section (user decision 3).** In
   `src/data/financialAidReports.ts`, Covenant's `fa-numbers` (~lines 1017–1034; **not** line
   2091, which is Carmel):
   - Tile 2: `{ value: 'Not published', label: 'aid totals, averages, or budgets' }` →
     `{ value: 'Not published', label: 'aid alone, averages, or share on aid' }`.
   - `figureNote` → "The school publishes no share of students on aid and no average award. Its
     2025–26 budget gives financial aid and base discounts as one figure."
   - Add a first box: `{ tag: 'PUBLISHED — AID AND DISCOUNTS AS ONE FIGURE', body: 'The school’s 2025–26 Annual Report lists **$1,406,137** for “Financial Aid & Base Discounts” in its operating budget. It counts aid and discounts together, so it is not an aid total by itself.' }`.
   - Append to `source`: `; [2025–2026 Annual Report](https://issuu.com/covenantday/docs/annual_report_2026_pages), p. 4, read 22 Dec 2026`.
   - In the Deep Dive record, add a dated note with the quote and its page.
   - Run `npm run check:consistency`; no Financial Aid rule may now fail.

9. **Checks and browser.**
   - `npx tsc -b`; `npm run build`; `npm run check:plain` (0 flagged in the new file and the two
     edited labels); `npm run check:spelling`; `npm run check:consistency`, then `-- --report`
     (no new conflict on 1,052, 350, 175 or 83%); `npm run check:newcontent`.
   - **Student-name check** on the data file, ingested JSON, docs note, record and schema doc.
     None may appear (the record holds none; the Instagram feed and alumni notes were skipped).
   - **Debt check:** grep the same files and the two edited cards for `debt`, `4,191,234`,
     `428,000` and `$5 million`. Only `verify` notes, the header comment and the record may
     mention debt, and only the record may hold a figure, and only under its Finances section and
     `## Method`, which never render. Confirm in the browser that no debt text shows.
   - **Installed Chrome, headless** (never wait on `networkidle`), from
     `npm run build && npx vite preview`, every card open, at 1280 light, 1280 dark and 390:
     section order Welcome Video → School at a Glance → Latest News; four tiles; cards two-up when
     closed with History across the last row; NOT STATED chips 4 / 3 / 0 / 0 / 0 with the legend
     on the first two cards only; Accreditation & Leadership under "13 entries" and History under
     "15 entries" in scroll boxes; every `href` right; `#1E7EA7` legible in both themes; no
     `verify` text; 0 horizontal overflow; `#school-at-a-glance/history` lands and opens; the NEW
     flag shows on the area. Also open College Support (the 83% tile) and Financial Aid's *Aid in
     Numbers* (new tile label, note and box).
   - `npm run audit:mobile` at default scope, logged to a file (it may widen to a full sweep by
     itself because `newContent.ts` has no scope rule, as in plan `addschoolglancecm`).

10. **Commit** explicit paths only, after `git status --short`.

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English.**

If that review finds a bug, check whether `DATA-SCHEMA.md` needs a rule for it, and say so
either way.

### Phase 2 — Every other locale

Only after the user confirms the English. Overlay prose only, for every locale in
`PROSE_TRANSLATED` (`src/lib/i18n.ts`): es, bn, ht, te, fr, fa, it, hi, ar. No chrome key
changes. Three topics: `school-at-a-glance`, `college-support` (the one tile) and
`financial-aid-report` (the tile label, note, new box and its tag, and Covenant's report `meta`
line, `covenant-day:meta`, which pass-1 review fix #5 changed: re-translate it, rendering
the new `22 Dec 2026` the way that locale already renders the line's other two dates).

1. **Splice, never re-extract:** `node scripts/i18n_splice_work.mjs --lang <code> --topic <topic>`
   for all three topics. Expect 0 dropped in School at a Glance and only the changed units in the
   other two.
2. **Translate** per `.claude/docs/prose-translation-architecture.md` and the *School at a
   Glance* sections of `src/data/overlays/NOTES.md`.
   - Figures char-for-char: `1,052`, `6:1-11:1`, `20-22`, `83%`, `98%`, every dollar amount, and
     the spans `2025–26`, `2026–2027`. In `$10.5 million`, `$7.5 million`, `27 acres` and
     `54,000 square feet`, translate the word only. `JK–12` follows each locale's existing
     rendering on Covenant's page.
   - Keep in English: Covenant Day, Christ Covenant Church (PCA), Forever Covenant, Lions Fund,
     Warner Park, Wilcox C Building, Lions Theater, Covenant Field/Davis Track, the 1989 Society,
     the association names and acronyms, every person's name.
   - The mission quote, "a ministry of Christ Covenant Church (PCA)" and the Session wording must
     match each locale's Faith & Spiritual Life overlay for this school (copy by stamp where the
     English is identical).
   - Area names use that locale's `topics.<slug>`. Never add a bidi mark to data. Parallel
     translators each get their own scratch folder.
3. **Build** with `node scripts/i18n_build_overlay.mjs --topic <topic> --lang <code>`.
4. **NOTES.md:** a dated *Covenant Day added* paragraph.
5. **Design project** (slug `61c27c59-5840-4642-8db0-3a225d662262`): `list_files` first; if it
   fails, stop and ask the user to reconnect the Claude artifacts connector. Re-capture *Home*
   (area counts move) and Covenant's school page if one exists (`design:capture` →
   `publish_files` → `design:verify`). Update `.claude/docs/design-sync.md`'s School at a Glance
   coverage paragraph to nine schools and the table's *Held by* counts.
6. **Commit, push, PR, flip the index row** to *Implemented*.

## Files touched

| File | Change |
|---|---|
| The research record; `src/content/school-at-a-glance/covenant-day.json`; `src/data/schools.json`; `.claude/docs/school-at-a-glance/**`; `.claude/docs/INDEX.md` | new, then ingested |
| `src/data/schoolGlance/covenant-day.ts` | new |
| `src/data/schoolGlance.ts`, `src/data/schoolGlance/README.md`, `src/data/newContent.ts` | registration |
| `src/data/collegeSupportPrograms/covenant-day.ts`, the Academic Case record (and its re-ingested content) | the 83% tile |
| `src/data/financialAidReports.ts`, the Deep Dive record | the narrowed tile, note and new box |
| `scripts/data_dependents.json`, `scripts/gen_data_schema.mjs`, `.claude/docs/DATA-SCHEMA.md` | dependents, regenerated schema |
| `src/data/overlays/{school-at-a-glance,college-support,financial-aid-report}.<lang>.json` and work files, `NOTES.md`, `.claude/docs/design-sync.md` | Phase 2 |

## Verification

### Phase 1 — English

- [ ] Step 2's pages re-read and recorded
- [ ] `npx tsc -b` and `npm run build` pass (every chained gate)
- [ ] `check:metrics`, `check:plain`, `check:spelling`, `check:consistency` and `check:newcontent` clean
- [ ] `DATA-SCHEMA.md` lists the school and every new data point
- [ ] Student-name check and debt check clean
- [ ] Browser check, every item in Step 9, including the College Support and Financial Aid changes
- [ ] `audit:mobile` passes; `coverage:floor` 9/13 → 10/13 recorded

### Phase 2 — Locales

- [ ] `npm run build` green (`check:live`, `check:runtime`, `check:dates`, `check:moneytext`)
- [ ] `python3 scripts/check_figures.py --topic <topic>` for all three; `npm run check:sepdrift -- --lang <code>`; `npm run check:digits` reviewed
- [ ] `npm run i18n:leaks -- --lang <code>`: only documented keeps
- [ ] `check_work_integrity.mjs` clean; hand spot-check in es and hi
- [ ] Chrome with every card open: es, hi, fa at 1280; fa and ar at 390; spans in order in RTL; no English sentence left
- [ ] `audit:daterender` and `audit:mobile` at default scope

## Risks

| Risk | Mitigation |
|---|---|
| Debt figures leak through the ingested record or a sum implied by the expense cells | Step 9's debt check; no text claims the four expense lines total the budget |
| A figure misread from a page image | Every Annual Report figure was zoomed; re-zoom pp. 4 and 6 in Step 2 |
| The College Support or Financial Aid edit breaks a check or a sibling sentence | Steps 7–8 grep for other copies; `check:consistency` and the browser check cover both cards |
| A student name from the site's Instagram feed or alumni notes leaks | The record holds none; Step 9's name check |
| The two 2025 History entries look like a duplicate | Different titles and texts; both are on the school's own timeline |

## Open questions

- None blocking. The user's three decisions of 2026-12-22 are recorded above.

## Implementation notes

**Phase 1 built 2026-12-22.** Differences from the plan:

- **Step 2 re-read.** Twelve live pages were fetched from an open covenantday.org tab and 76 exact
  strings matched; Annual Report pp. 4 and 6 and the profile's administration block were re-opened
  as images and zoomed. Nothing moved. Recorded under the record's `## Method`.
- **Associations entry.** The plan's one-sentence list of five full names was 40 words at reading
  grade 18.6, and the plain-language hook refused it. It now reads "NCAIS, NASSP, NACCAP, NACAC and
  the Association of Middle Level Educators, as listed in its 2026–27 profile.", the form Cannon's
  and Davidson Day's Associations entries use. A `verify` note spells the names out.
- **College Support sources.** The transcript card's `sources` gained the High School page, which
  the 83% tile now cites.
- **Ingest.** Other schools' notes that changed only their rebuild date were restored, and
  `schools.json` was put back in HEAD's order after each of the three ingests (school-at-a-glance,
  college-support, financial-aid-tuition). Two notes that had fallen behind their own records were
  kept, since the ingest brought them up to date: Charlotte Catholic's School at a Glance note (its
  2026-12-17 re-verification) and Davidson Day's Financial Aid note (its 2026-12-08
  re-verification). Neither changes what a page renders.
- **`check:live` is red in Phase 1, as expected.** Four translated English strings changed:
  College Support's tile value (`74%` → `83%`, stamp `7dbd6779`) and label, Financial Aid's "aid totals, averages, or budgets" (Carmel's
  narrowing kept that stamp alive only because Covenant still used it) and Covenant's Financial
  Aid report `meta` line (stamp `ed0cf5be`, which pass-1 review fix #5 dated). Each locale's
  overlay holds one stamp for each. The full build's `check:live` reports 3 unresolvable entries
  in all nine locales, because "74%" is still live English elsewhere; a `--topic
  college-support` run shows the fourth. Phase 2's splice replaces
  them. Every other gate in `npm run build`, `check:runtime` included, was run and passes.
- **Debt.** Only the research record and its two generated copies (the docs note and
  `src/content/school-at-a-glance/covenant-day.json`) hold a debt figure, as Cannon's, Charlotte
  Christian's and Davidson Day's hold a debt or liabilities figure; that content does not render. The browser found no "debt" on the page.
- **Coverage floor:** Covenant Day went from 9/13 to 10/13 areas; the bar did not move (34/46).
- **Before merging:** set the `newContent.ts` entry's `addedOn` to the real UTC merge date.
- **Mobile audit** ran as a full sweep by itself, because `newContent.ts` has no scope rule. Passed:
  no broken card and no page overflow at any width.
- **Browser check** (installed Chrome, headless, 1280 light and dark, 390): every Step 9 item held.

### Adversarial review 2026-12-23

**Pass 1:** 7 found, 5 confirmed, 2 rejected, 5 fixed, 0 declined.

1. (R1) History called the 1989 Society "a new giving circle"; the Annual Report says it is the renamed Leadership Circle: fixed.
2. (R2) The July 2026 profile edition's "37 Teaching Faculty" was unaccounted for: fixed (Teachers stays NOT STATED; a verify note and a LEADs line record the superseded edition).
3. (R3) The 2024 field entry went past the record's quote and said "at the middle school": fixed (full About-page sentence in the record; entry reworded).
4. (R4) The debt implementation note overcounted other schools: fixed.
5. (R5) Financial Aid's report date line did not date the new budget figure: fixed (the developer ticked both "#5" and "Don't fix"; applied as picked).
- (R6) 2 Corinthians 10:5 vs 10:5b: rejected, the plan's decision, recorded in a verify note.
- (R7) Acronyms in the Associations entry: rejected, a recorded deviation matching Cannon and Davidson Day.

**Pass 2 (on the pass-1 fixes):** 2 found, 2 confirmed, 0 rejected, 2 fixed, 0 declined.

1. Fix #5 made a third translated string stale and the notes still said two: fixed (notes; Phase 2 now re-translates `covenant-day:meta`).
2. The debt note left out Cannon's liabilities figure: fixed.

**Pass 3 (on the pass-2 fixes):** 2 found, 2 confirmed, 0 rejected, 2 fixed, 0 declined.

1. The College Support tile's value (`74%`) is a fourth stale translation: fixed (the note explains why the full build reports 3).
2. The Phase 2 date wording could read as "keep the English date": fixed.

**Pass 4 (on the pass-3 fixes):** 0 found. Nothing is open, and nothing was fixed without a re-review.

**DATA-SCHEMA.md:** no review finding needed a new rule; the fixes were wording, research-record and plan-note changes.

### Phase 2 built 2026-12-23

The user approved the English (2026-12-23) and Phase 2 ran in a fresh window, as planned.

- **Splice:** School at a Glance 850 kept, 124 added, 0 dropped per locale; College Support 2
  replaced (the `83%` tile value and label); Financial Aid 5 added, 2 replaced (tile label,
  `figureNote`, the new box and its tag, `covenant-day:meta`). The mission quote (`1f42aa5c`) and
  `Endowments` (`2d320b2d`) share stamps with Covenant's Faith & Spiritual Life file, so each
  locale's shipped text was copied byte for byte; nine translators did the other 129 units, one
  per locale in its own scratch folder, applied centrally by stamp.
- **Fixes after the translators:** it wrote two roles gendered from a first name (*segretario*,
  *direttrice*); both are now functions. `i18n:leaks` found bn keeping `Board of Trustees,
  2026–2027` in English; now the consensus form.
- **Checks:** build green (`check:live` is green again, `check:runtime`, `check:dates`,
  `check:moneytext` among its gates); `check_figures.py` (three topics) and `check:sepdrift`
  clean in all nine; `check:digits` 1,179 units, 0 to review; `check:fr`, `check:fa`, `check:hi`,
  `check:bidi`, `check:currency`, `check:money`, `check:spans` pass; `i18n:leaks` on the new units
  shows only `27 acres` in es and fr (a KEEP); `check_work_integrity.mjs` clean at HEAD. es and hi
  spot-checked by hand.
- **Browser:** real Chrome, headless, every Glance card open, in all nine locales (es, hi, fa, fr,
  it, te at 1280; fa, ar, bn, ht at 390): five cards, 0 overflow, no verify or debt text, College
  Support shows 83% and no 74%, 0 of 18 year spans out of order in fa and ar; es Financial Aid
  shows the new box translated.
- **Audits:** `audit:daterender` (scoped with `--since 6bb33816`, the approved English) passes in
  all nine; `audit:mobile` widened to a full sweep by itself (`newContent.ts` has no scope rule)
  and passes.
- **Design project:** `Home` re-captured at `eb9f218d` and verified byte for byte; `app-css/` and
  the logo unchanged. The project has no Covenant Day school page. `design-sync.md` updated to
  nine schools.
- **`newContent.ts`:** `addedOn` set to the merge day, 2026-12-23.
