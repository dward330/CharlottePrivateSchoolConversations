---
name: addschoolglancehg
title: Add Hickory Grove Christian School to School at a Glance (four tiles, four cards, no Finances card), English first
status: implemented
phases: 2
created: 2026-12-23
branch: feat/addschoolglancehg
prs: [628]
---

# Add Hickory Grove Christian School to School at a Glance

## Goal

Give Hickory Grove's page the School at a Glance section nine schools already have: four stat
tiles and **four** cards (Students & Campus, The Faculty, Accreditation & Leadership, History).
It is the area's tenth school, and the first with no Finances card (user decision, 2026-12-23).
It works when the section renders on `/school/hickory-grove-christian/` between the Welcome Video
and Latest News, every figure matches its cited page, the areas that restate a fact agree, and all
nine prose locales carry it.

## Context

- **The area is built; a new school is data only.** Registry, types and overlay loader:
  `src/data/schoolGlance.ts` (`SCHOOL_GLANCE_CARDS`, `GlanceIcon`, `GlanceWord`, `PROGRAMS`,
  `glanceCardIsWide`). One file per school in `src/data/schoolGlance/<slug>.ts`; rules in
  `src/data/schoolGlance/README.md`. Placement, contents lists, scroll boxes (more than six
  entries), the two-up layout and the NOT STATED legend are built in. Every card is optional
  (`size?`, `faculty?`, `governance?`, `finances?`, `history?`); leaving `finances` off the file
  omits the card. With four cards the count is even, so `glanceCardIsWide` gives no wide card and
  the closed cards sit as Students & Campus | The Faculty, then Accreditation & Leadership | History.
- **Mirror `src/data/schoolGlance/carmel-christian.ts`**, a reviewed church-ministry school with no
  Form 990: header comment, `src()` helper, source constants, card shapes, `verify` style. Its plan
  `.claude/plans/addschoolglancecm.md` and `.claude/plans/addschoolglancecovenant.md` (read both
  *Implementation notes*) are the closest models for every step below.
- **Research record** (2026-12-23, uncommitted):
  `source-material/school-at-a-glance/hickory-grove-christian/Hickory Grove Christian - School at a Glance - Official Site Research.md`.
  Sources H1–H24 with URLs, every quote, *Stated two ways*, *Not found*, *LEADs*, *Method* and a
  same-day *Re-verification* (19 pages, every string present). **Every printed figure must trace
  to it.** The H-numbers below refer to its Sources table.
- **How to read the sources.** hgchristian.org reads cleanly in Claude in Chrome with
  `get_page_text`; accordion panels (the Harris and Mallard Creek Early Education Center pages)
  need `textContent`. From an open hgchristian.org tab, same-site pages can be `fetch()`ed and
  parsed with `DOMParser`; a string-presence check over all the pages runs in one call (the
  record's *Re-verification* lists the strings). The extension cuts each returned string at 1,000
  characters and blocks results holding `?`, `=` or `&`. The 2026–27 profile (H23) is a text PDF;
  `pdftotext -layout` reads it, and its SHA-1 is in the record.
- **No Form 990, and no published finances.** ProPublica (H24) finds no organization. Financial
  Aid & Tuition already says the school is a ministry of a church that files none
  (`src/data/financialAidReports.ts` ~line 2297). The site publishes no budget, endowment, annual
  fund or giving total. Its only finance figure is the $10,000 Legacy Sponsorship (H20). Hence the
  user's decision to omit the card.
- **Facts other areas already print** (checked 2026-12-23), each a dependent to register:
  - **College Support** (`src/data/collegeSupportPrograms/hickory-grove-christian.ts` ~line 428):
    `{ value: '287', label: 'high-school students (2026–27)' }`.
  - **Faith & Spiritual Life** (`src/data/faithLife/hickory-grove-christian.ts`): ~line 98
    "“a ministry of Hickory Grove Baptist Church”. The church started it in 1995."; ~line 354 the
    mission quote (the same /our-beliefs wording this plan prints); ~line 374 the vision quote;
    ~line 376 "dual accreditation through Cognia and the Association of Christian Schools
    International (ACSI)"; ~line 532 Clint Pressley, "Senior Pastor, Hickory Grove Baptist Church;
    Advisory Board member". Colors there: `{ brand: '#14396e', gold: '#c5b358' }`.
  - **Sports** (`src/data/sportsPrograms/hickory-grove-christian.ts` ~lines 45, 52, 89): NCISAA
    and the Metrolina Athletic Conference.
  - **Learning Support** (`src/data/learningSupport/hickory-grove-christian.ts` ~line 309):
    "Dr. Mildred Similton", role "Administrator for Student Services". The plan's wording agrees.
  - **Admissions** (`src/data/admissionsPrograms/hickory-grove-christian.ts` ~line 1092, a source
    label): "International Student Program Home: the program established in 2013".
  - **Course Offerings** (`src/data/courseOfferings.ts`): no bilingual counts for this school
    (grepped 2026-12-23). Re-grep in Step 6; register only if one appears.
- **Translation of values.** `WORDED_VALUES` in `scripts/i18n_fields.mjs` (~line 1111) promotes a
  Glance `size`/`faculty`/`finances` **cell** value with two letters in a row (`TK–12`,
  `2 campuses` here), but a **tile** value (`stats[].value`) only when it is one whole word
  (`/^[A-Za-z]{4,}$/`). So a tile of "About 850" or "68th" would render in English on all nine
  locale pages. That is why the enrollment and MAP figures below are authored as `~850` and `68`
  in both the tile and its backing cell, with the words in the label (see *Decisions*).
- **Off Compare** (`COMPARE_DEFERRED_TOPICS`), so no Compare cells. Counted in the `/add-school`
  area floor: `npm run coverage:floor` shows Hickory Grove at **10/13** areas before this plan.

## Decisions

- **GO** (`/school-at-a-glance`, 2026-12-23): tiles 4/4; 4 of 5 cards hold a published figure (the
  bar was 3, 60% of the thinnest shipped school's five cards).
- **User decision 1 (2026-12-23, "Proceed to /plan").**
- **User decision 2 (2026-12-23, "Omit the card"):** no Finances card. A `verify` note on
  Students & Campus and the file header record why, so a later re-check does not add one back:
  no budget, endowment or giving total is published, no Form 990 is filed, and the Legacy
  Sponsorship is a sponsorship price, not the school's finances.
- **Tiles: `~850` · `1995` · `16-18` · `68`.** Of the four primary tiles only enrollment is
  published (no ratio, re-enrollment rate or alumni count), so the fill-ins are the founding year,
  then average class size (the Middle School's, labeled so), then the MAP percentile, the headline
  figure the school leads with on its home page.
- **`~850`, not "About 850" or "approximately 850".** The school prints "approximately 850
  students" (H5). A tile value is not translated unless it is one whole word, so a word in the
  value would stay English in every locale. `~` carries "approximately" in every language; the
  backing cell uses the same `~850`, and its text says the school gives it as approximate.
- **`68`, not "68th".** The school prints "68th / Percentile MAP math average" (H1). The ordinal
  suffix is English grammar and would stay English on a tile, so the figure is authored as `68`
  and "percentile" goes in the label, in the tile and its cell alike. Leave out "well above
  national benchmarks" (a claim, not a figure).
- **No grade span is claimed for the Middle School.** Its page prints the counts but no grades, so
  cells say "the Middle School", never "grades 6–8". The High School cell may say grades 9–12 (the
  profile says it), and the Elementary gap may say transitional kindergarten through grade 5 (H8).
- **"Bilingual students", not "Spanish Immersion students"** for the 152 (H1): the home page does
  not say they are all in the immersion track. The Middle School's 31 may say Spanish Immersion,
  because H9 does.
- **No count made from a list.** The Alumni at HG page lists graduates on staff and the
  International Student Program lists countries; the school gives no count for either, so none is
  printed. The staff directory's "118 results" is not a faculty count.
- **Left out:** the AP course count and pass rate, scholarship offers and college acceptances
  (College Support / Course Offerings), team, sport and title counts (Sports), the federal tax
  credit, Scholarship Fund and tuition (Financial Aid & Tuition and Admissions), Bible-verse,
  Bible-year and chapel counts (Faith), the Early Education Center's tuition and hours, the AAA
  Booster Club board, every alumni name and maiden name, and the Legacy Sponsorship.
- **Cross-area findings are not fixed here.** The home page's new "84%" AP pass rate (Compare has
  `null`), "17" AP courses against the profile's 13, and the Admissions card's classical TK/K
  source page now redirecting to Academics Home are handed to a separate `/site-recheck
  hickory-grove-christian` session (suggested 2026-12-23).
- **Colors `#14396e` / `#c5b358`**, the pair Hickory Grove's Faith & Spiritual Life section uses.
- **Plan name `addschoolglancehg`** (user, 2026-12-23).

## Approvals needed

None. The area's design and its standing approval for any school's data points are from
2026-12-14, no new shape needs a drawing, and both of the user's decisions are recorded above.

## Source material

- The research record above: new, **uncommitted**. Step 3 commits and ingests it.

## Out of scope

- A Finances card; Compare rows; any component, CSS or chrome-key change.
- Every other Hickory Grove card, including the three cross-area findings in *Decisions*.
- Deploying.

## Steps

### Phase 1 — English

1. **Branch.** `git checkout main && git pull && git checkout -b feat/addschoolglancehg`.

2. **Re-read the live pages (the `/implement` freshness rule).** In Claude in Chrome, open
   hgchristian.org and run the record's *Re-verification* string check again over the pages it
   lists (H1–H13, H15–H18, H20), plus H23's SHA-1. A moved figure: tell the user the old value,
   the new one and the URL before writing it. Add
   `### Re-verification <date> (plan addschoolglancehg, implement)` under the record's `## Method`.

3. **Commit and ingest the record.** `git status --short`, stage the record's explicit path, then
   run the `ingest-source-material` skill for topic `school-at-a-glance`, school
   `hickory-grove-christian`. It writes `src/content/school-at-a-glance/hickory-grove-christian.json`,
   the docs note under `.claude/docs/school-at-a-glance/`, and updates `src/data/schools.json` and
   `.claude/docs/INDEX.md`. Restore other schools' notes that changed only their rebuild date, and
   put `schools.json` back in HEAD's order if the ingest reorders it (the plan `addschoolglancecovenant`
   notes and the "two-topic ingest reorders the manifest" lesson). Run `npm run check:metrics`: no
   new unmatched subtopic.

4. **Write `src/data/schoolGlance/hickory-grove-christian.ts`**, exporting
   `hickoryGroveChristian: SchoolGlanceProgram`, shaped like `carmel-christian.ts`.
   - **Header comment:** what was read and how (Chrome, 2026-12-23), the record's path; a church
     ministry with no Form 990 and no published finances, so **no Finances card (user,
     2026-12-23)**; what is left out (the *Decisions* list); the restated facts and their areas
     (registered in `scripts/data_dependents.json`); the colors' origin.
   - **Source constants** (`const BASE = 'https://www.hgchristian.org'`, `src(label, path)` giving
     `hgchristian.org — <label>`): HOME `/` (H1), ABOUT `/about-us-home` (H2), ACCREDITATION
     `/accreditation` (H3), ADVISORY `/advisory-board` (H4), EMPLOYMENT `/employment-opportunities`
     (H5), ADMISSIONS `/admissions-home` (H6), BELIEFS `/our-beliefs` (H7), ESOS `/esos`,
     ELEMENTARY `/elementary-school-home` (H8), MIDDLE `/middle-school-home` (H9), HIGH
     `/high-school-home` (H10), EEC `/early-education-center-home` (H11), HARRIS_EEC
     `/harris-campus-home` (H12), MALLARD_EEC `/mallard-creek-campus` (H13), CONTACT
     `/contact-us-location` (H15), ISP `/international-program-home` (H16), ATHLETICS
     `/athletics-home` (H17), STAFF `/our-staff` (H21). PROFILE is the full H23 URL, labeled
     "2026–27 High School Profile (PDF, linked from the High School page)".
   - **`colors: { brand: '#14396e', gold: '#c5b358' }`**.
   - **`stats`** (exactly four, in this order):
     - `{ value: '~850', label: 'students enrolled', note: 'transitional kindergarten through grade 12' }`
     - `{ value: '1995', label: 'year founded', note: 'started by Hickory Grove Baptist Church' }`
     - `{ value: '16-18', label: 'students per class', note: 'the Middle School average' }`
     - `{ value: '68', label: 'percentile in MAP math', note: 'the school’s average on a national math test' }`
   - **`size`** (Students & Campus). Headline: "Hickory Grove serves about 850 students, from
     transitional kindergarten through grade 12. It also runs an Early Education Center on two
     campuses." Cells, in this order (related figures side by side, who-stays last):
     1. `users` "Students enrolled" `~850` — "An approximate count the school gives, from
        transitional kindergarten through grade 12." [EMPLOYMENT]
     2. `users` "High School students" `287` — "Students in grades 9–12, from the school’s
        2026–27 profile." [PROFILE; dependent: College Support]
     3. `users` "Middle School students" `204` — "From the Middle School page." [MIDDLE]
     4. `users` "Elementary School students" NOT STATED — "The school does not publish enrollment
        for transitional kindergarten through grade 5."
     5. `chart` "Students per teacher" NOT STATED — "The school does not publish a
        student-to-teacher ratio."
     6. `monitor` "Middle School class size" `16-18` — "Students per class on average, from the
        Middle School page." [MIDDLE]
     7. `monitor` "Elementary and High School class size" NOT STATED — "The school gives no class
        size for these grades."
     8. `bars` "MAP math percentile" `68` — "The school’s average on MAP, a national math test,
        from its home page." [HOME]
     9. `users` "Grades served" `TK–12` — "A ministry of Hickory Grove Baptist Church since
        1995." [ADMISSIONS, ABOUT; dependent: Faith]
     10. `pin` "Early Education Center" `2 campuses` — "Full-day childcare from infants at the
         Harris Campus, and a half-day preschool for 2s to 4s at Mallard Creek. The state licenses
         the center." [EEC, HARRIS_EEC, MALLARD_EEC]
     11. `pin` "Campus" NOT STATED — "The main campus is at 7200 E. WT Harris Blvd. in Charlotte.
         The school does not give its size." [CONTACT]
     12. `users` "Students of color" `60%` — "Their share of high school students, from the
         2026–27 profile." [PROFILE]
     13. `globe` "International students" `3` — "High school students from Myanmar, South Korea
         and Vietnam, from the 2026–27 profile." [PROFILE]
     14. `globe` "Bilingual students" `152` — "Students from kindergarten through grade 10, from
         the home page." [HOME]
     15. `globe` "Elementary bilingual students" `110` — "From the Elementary School page."
         [ELEMENTARY]
     16. `globe` "Middle School bilingual students" `31` — "Students in the Middle School’s
         Spanish Immersion program." [MIDDLE]
     17. `refresh` "Re-enrollment rate" NOT STATED — "The school does not publish how many
         students return each year."

     Sources: EMPLOYMENT, PROFILE, HIGH, MIDDLE, ELEMENTARY, HOME, ADMISSIONS, ABOUT, EEC,
     HARRIS_EEC, MALLARD_EEC, CONTACT. `verify`:
     - "No Finances card (user, 2026-12-23): the site publishes no budget, endowment, annual fund or giving total, and the church ministry files no Form 990 (ProPublica finds none). Its only finance figure, the $10,000 Legacy Sponsorship, is a sponsorship price. Do not add the card back unless the school publishes its finances."
     - "The Employment page says “approximately 850 students” with no year; written ~850 so the tile reads the same in every locale."
     - "The home page prints “68th / Percentile MAP math average, well above national benchmarks.” Written 68 with “percentile” in the label; the benchmark claim is left out."
     - "The 152 runs from kindergarten through grade 10, so it is more than the 110 + 31 shown for the two lower divisions; no total is computed."
     - "The Middle School page gives no grade span, so none is printed. The home page says only “Small classes”."
     - "The staff directory says “118 results available”; that counts every staff listing, not teachers."
   - **`faculty`** (The Faculty). Headline: "The Middle School has 20 teachers, and its classes
     average 16-18 students." Cells:
     1. `users` "Middle School teachers" `20` — "From the Middle School page." [MIDDLE]
     2. `users` "Faculty" NOT STATED — "The school does not publish how many teachers it has in
        all."
     3. `cap` "Advanced degrees" NOT STATED — "The school does not say what share of its teachers
        hold one."
     4. `clock` "How long teachers stay" NOT STATED — "The school does not give average tenure or
        years of experience."

     Sources: MIDDLE, EMPLOYMENT, STAFF. `verify`: "The Alumni at HG page lists graduates who work at the school, with no count; none was made (a count would be ours, not the school’s)."
   - **`governance`** (Accreditation & Leadership). Headline: "Cognia and the Association of
     Christian Schools International accredit Hickory Grove. Dr. Jimmie Quesinberry is Head of
     School, and an Advisory Board counsels the school and the church’s Senior Pastor." One group,
     these 12 entries in order:
     1. `accredited` "Cognia" — "Accredits the elementary, middle and high schools."
     2. `accredited` "Association of Christian Schools International" — "ACSI, a Christian school
        association that also accredits schools. The school holds both accreditations." [dependent:
        Faith]
     3. `member` "NCISAA and the Metrolina Athletic Conference" — "The athletic associations its
        middle and high school teams belong to." [ATHLETICS; dependent: Sports]
     4. `leader` "Clint Pressley, Senior Pastor, Hickory Grove Baptist Church" — "The school is a
        ministry of the church, which started it in 1995." [PROFILE, ABOUT; dependent: Faith]
     5. `head` "Dr. Jimmie Quesinberry, Head of School" — "Also a member of the Advisory Board."
        [ABOUT, PROFILE, ADVISORY]
     6. `board` "Advisory Board", `href` ADVISORY — "Advises the school and the church’s Senior
        Pastor, and reviews the school’s vision and values against its mission. Members: Clint
        Pressley, Steve Adams, Richard Jennings, Brooke Hunter, Dr. Paul Kim, Tiffany Morrison,
        Kyle Scarlett and Dr. Jimmie Quesinberry." `muted`: "Associate members: René Toadvine,
        Tommy Abernathy, Jay Manning and Craig Duet."
     7. `leader` "Division principals" — "Lori Cheuvront leads the Elementary School, Amy Weddine
        the Middle School and Adam Hamilton the High School." [ELEMENTARY, MIDDLE, HIGH]
     8. `leader` "Directors" — "Tracey Bennett leads Counseling, Dr. Mildred Similton Student
        Services, Sheila Chaney Admissions and the International Student Program, and Jim Rhodes
        Athletics." [PROFILE, HIGH, ADMISSIONS, ATHLETICS; dependent: Learning Support for
        Dr. Similton]
     9. `leader` "Early Education Center" — "Brittany Balser and Shannon Wagner co-direct the
        Harris Campus, and Kayla Jaynes directs Mallard Creek." [EEC]
     10. `mission` "Vision", `href` BELIEFS — "“To know Christ and to make Him known through
         Christian education.”" [dependent: Faith]
     11. `mission` "The school’s mission" — "“Hickory Grove Christian School disciples students
         through a biblical worldview, forming them in academics, athletics, and arts to be
         committed to God, connected to the mission, and wise in Christ, that they may know Him and
         make Him known.”" [dependent: Faith]
     12. `mission` "Expected Student Outcomes", `href` ESOS — "Committed to God, Connected to the
         Mission and Wise in Christ."

     12 entries, so the card scrolls. Sources: ACCREDITATION, ATHLETICS, PROFILE, ABOUT, ADVISORY,
     ELEMENTARY, MIDDLE, HIGH, ADMISSIONS, EEC, BELIEFS, ESOS. `verify`:
     - "The Head of School’s start date is not published, and no past heads are named."
     - "The mission is printed in three wordings (see Faith & Spiritual Life’s verify note); this card uses the /our-beliefs wording, as Faith does."
     - "Directors’ titles are from the 2026–27 profile masthead: Director of Counseling; Administrator for Student Services; Director of Admissions & International Student Program; Director of Athletics."
     - "If the plain-language hook refuses the Advisory Board entry (the name list), split the role sentence from the members, as Covenant Day’s Associations entry was shortened."
   - **`history`** (History). Headline: "Hickory Grove Baptist Church started the school in 1995
     with three grades. Its International Student Program began in 2013." Entries:
     1. `{ year: '1995' }` "The school opens" — "Hickory Grove Baptist Church starts it for
        kindergarten, 1st and 2nd grades. It now serves transitional kindergarten through grade
        12." [ADMISSIONS, PROFILE; dependent: Faith]
     2. `{ year: '2013' }` "International Student Program", `href` ISP — "It begins with students
        from China. Students have since come from Vietnam, South Korea, France, the Ivory Coast,
        Ecuador, Brazil, Myanmar, England, Congo, Bosnia, Jamaica, the Bahamas and Germany." [ISP;
        dependent: Admissions source label]

     Sources: ADMISSIONS, PROFILE, ISP, HOME, EEC. `verify`:
     - "The site has no history page; a sweep of every site-map page found no other dated milestone about the school. The first graduating class, the high school’s opening year and the Early Education Center’s start are not published."
     - "“For 30 years” (home) and “over 30 years” (Early Education Center) agree with 1995."
     - "The countries are listed, not counted; no count is printed."

5. **Register the school.**
   - `src/data/schoolGlance.ts`: import `hickoryGroveChristian` from
     `./schoolGlance/hickory-grove-christian.ts`, add `'hickory-grove-christian': hickoryGroveChristian`
     to `PROGRAMS` (alphabetical, after `'davidson-day'`), and name the school and plan in the
     comment above `PROGRAMS`.
   - `src/data/schoolGlance/README.md`: add the school to the intro ("…and Hickory Grove Christian
     School on <date> (plan `addschoolglancehg`), with four cards: it publishes no finances"), and
     to *Rules* its dependents (College Support's 287; Faith & Spiritual Life's ministry, 1995
     start, Cognia and ACSI, vision, mission and Clint Pressley; Sports' NCISAA and MAC; Learning
     Support's Dr. Mildred Similton; Admissions' 2013 International Student Program). Say it is the
     first school with no Finances card, and why.
   - `src/data/newContent.ts`, under *School at a Glance* after Covenant Day's line (~line 75):
     `{ kind: 'area', school: 'hickory-grove-christian', area: 'school-at-a-glance', addedOn: '<UTC merge date>' }, // plan addschoolglancehg`.
     Set the real UTC merge day before merging.

6. **Dependents and schema.**
   - Re-grep `src/data/courseOfferings.ts` and the other Hickory Grove cards for `152`, `110`,
     `31` (bilingual), `204`, `850`, `68th` and `16-18`; register any restatement found.
   - `scripts/data_dependents.json`, the `school-at-a-glance` entry (~line 139): widen the College
     Support field (287 high school students), the Sports field (NCISAA and MAC membership) and the
     Faith & Spiritual Life field (a ministry of Hickory Grove Baptist Church that the church started
     in 1995, Cognia and ACSI dual accreditation, the vision and mission quotes, Clint Pressley as
     Senior Pastor and Advisory Board member) with Hickory Grove's facts. **Add** two `review`
     items the entry lacks: `src/data/learningSupport/<slug>.ts` (Dr. Mildred Similton,
     Administrator for Student Services) and `src/data/admissionsPrograms/<slug>.ts` (the
     International Student Program's 2013 start, in a source label). Widen the School at a Glance
     mention in the `faith-spiritual-life` entry (~line 68) the same way, and in any College
     Support, Sports, Learning Support or Admissions entry that names School at a Glance.
   - `scripts/gen_data_schema.mjs`: extend the area's dependents paragraph (~line 1076, after
     Covenant Day's group) with Hickory Grove's, and add that it is the first school with no
     Finances card (no published finances and no Form 990; user, 2026-12-23). Then `npm run schema`
     and `npm run check:schema`.
   - `.claude/docs/DATA-SCHEMA.md` must show the school in §1 and every data point first carried
     here: Middle School students, Middle School class size, Elementary and High School class size,
     MAP math percentile, Early Education Center, Students of color, International students,
     Bilingual students (and the Elementary and Middle School splits), Middle School teachers, the
     NCISAA and MAC entry, the Advisory Board, Division principals, Directors, Early Education
     Center leaders, Expected Student Outcomes, and the 2013 History entry. If one is missing, fix
     the generator, never the doc. Its Finances table must show Hickory Grove as `—` throughout.
   - `npm run dependents` prints the widened items; run `node --test scripts/notify_dependents.test.mjs`
     (or the runner its header names).
   - `npm run coverage:floor` after: Hickory Grove 10/13 → 11/13; the printed bar should not move.

7. **Checks and browser.**
   - `npx tsc -b`; `npm run build`; `npm run check:plain` (0 flagged in the new file);
     `npm run check:spelling`; `npm run check:consistency`, then `-- --report` (no new conflict on
     850, 287, 204 or 20); `npm run check:newcontent`.
   - **Student-name check** on the data file, the ingested JSON, the docs note, the record and the
     schema doc: no student or graduate is named (the Alumni pages' names stay off every file, as
     does any maiden name). Do not repeat a name to report it.
   - **Installed Chrome, headless** (never wait on `networkidle`), from
     `npm run build && npx vite preview`, every card open, at 1280 light, 1280 dark and 390:
     section order Welcome Video → School at a Glance → Latest News; four tiles reading `~850`,
     `1995`, `16-18`, `68`; **four** cards, two-up when closed with no wide card and no gap;
     NOT STATED chips 5 / 3 / 0 / 0 with the legend on the first two cards only; Accreditation &
     Leadership under "12 entries" in its scroll box; History as a plain list; every `href` right;
     the gold `#c5b358` legible in both themes; no `verify` text; 0 horizontal overflow;
     `#school-at-a-glance/history` lands and opens; the NEW flag shows on the area;
     `#school-at-a-glance/the-schools-finances` lands on the section (no such card).
   - `npm run audit:mobile` at default scope, logged to a file (it may widen to a full sweep by
     itself because `newContent.ts` has no scope rule, as in plans `addschoolglancecm` and
     `addschoolglancecovenant`).

8. **Commit** explicit paths only, after `git status --short`.

**→ STOP. `/implement` ends its turn here and waits for the user's review of the English.**

If that review finds a bug, check whether `DATA-SCHEMA.md` needs a rule for it, and say so
either way.

### Phase 2 — Every other locale

Only after the user confirms the English. Overlay prose only, one topic, `school-at-a-glance`, for
every locale in `PROSE_TRANSLATED` (`src/lib/i18n.ts`): es, bn, ht, te, fr, fa, it, hi, ar. No
chrome key changes.

1. **Splice, never re-extract:**
   `node scripts/i18n_splice_work.mjs --lang <code> --topic school-at-a-glance`. Expect 0 dropped
   and only Hickory Grove's units added.
2. **Translate** per `.claude/docs/prose-translation-architecture.md` and the *School at a Glance*
   sections of `src/data/overlays/NOTES.md`.
   - Figures char-for-char: `~850`, `287`, `204`, `16-18`, `68`, `60%`, `3`, `152`, `110`, `31`,
     `20`, `1995`, `2013`, `2026–27`. In `2 campuses` translate the word only. `TK–12` follows each
     locale's existing rendering on another school's page (for example Covenant Day's `JK–12`).
   - Keep in English: Hickory Grove, Hickory Grove Baptist Church, Harris Campus, Mallard Creek,
     MAP, NCISAA, Metrolina Athletic Conference, Cognia, ACSI and its full name if that is the
     locale's practice elsewhere, Spanish Immersion if Course Offerings keeps it, every person's
     name, the school's address.
   - The mission quote, the vision quote and "a ministry of Hickory Grove Baptist Church" must match
     each locale's Faith & Spiritual Life overlay for this school (copy by stamp where the English is
     identical).
   - Area names use that locale's `topics.<slug>`. Never add a bidi mark to data. Parallel
     translators each get their own scratch folder.
3. **Build** with `node scripts/i18n_build_overlay.mjs --topic school-at-a-glance --lang <code>`.
4. **NOTES.md:** a dated *Hickory Grove added* paragraph, noting the `~850` and `68` tiles.
5. **Design project** (slug `61c27c59-5840-4642-8db0-3a225d662262`): `list_files` first; if it
   fails, stop and ask the user to reconnect the Claude artifacts connector. Re-capture *Home*
   (area counts move) and the *School at a Glance Section* page, plus Hickory Grove's school page if
   one exists (`design:capture` → `publish_files` → `design:verify`, per
   `.claude/docs/design-sync.md`). Update `design-sync.md`'s School at a Glance coverage paragraph
   to ten schools and the table's *Held by* counts.
6. **Commit, push, PR, flip the index row** to *Implemented*.

## Files touched

| File | Change |
|---|---|
| The research record; `src/content/school-at-a-glance/hickory-grove-christian.json`; `src/data/schools.json`; `.claude/docs/school-at-a-glance/**`; `.claude/docs/INDEX.md` | new, then ingested |
| `src/data/schoolGlance/hickory-grove-christian.ts` | new |
| `src/data/schoolGlance.ts`, `src/data/schoolGlance/README.md`, `src/data/newContent.ts` | registration |
| `scripts/data_dependents.json`, `scripts/gen_data_schema.mjs`, `.claude/docs/DATA-SCHEMA.md` | dependents, regenerated schema |
| `src/data/overlays/school-at-a-glance.<lang>.json` and work files, `src/data/overlays/NOTES.md`, `.claude/docs/design-sync.md` | Phase 2 |

## Verification

### Phase 1 — English

- [ ] Step 2's pages re-read and recorded
- [ ] `npx tsc -b` and `npm run build` pass (every chained gate)
- [ ] `check:metrics`, `check:plain`, `check:spelling`, `check:consistency` and `check:newcontent` clean
- [ ] `DATA-SCHEMA.md` lists the school and every new data point, and `—` for Finances
- [ ] Student-name check clean
- [ ] Browser check, every item in Step 7
- [ ] `audit:mobile` passes; `coverage:floor` 10/13 → 11/13 recorded

### Phase 2 — Locales

- [ ] `npm run build` green (`check:live`, `check:runtime`, `check:dates`, `check:moneytext`)
- [ ] `python3 scripts/check_figures.py --topic school-at-a-glance`; `npm run check:sepdrift -- --lang <code>`; `npm run check:digits` reviewed
- [ ] `npm run i18n:leaks -- --lang <code>`: only documented keeps
- [ ] `check_work_integrity.mjs` clean; hand spot-check in es and hi
- [ ] Chrome with every card open: es, hi, fa at 1280; fa and ar at 390; `16-18`, `2026–27` and `~850` in order in RTL; no English sentence left
- [ ] `audit:daterender` and `audit:mobile` at default scope

## Risks

| Risk | Mitigation |
|---|---|
| A tile figure renders English in every locale | `~850` and `68` carry no words; the Phase 2 browser check reads all four tiles in es, hi and fa |
| An alumni name or maiden name leaks from the Alumni at HG page | The record holds none; Step 7's name check |
| The Advisory Board name list trips the plain-language hook | Split the role sentence from the member list, as the verify note says |
| A later re-check adds a Finances card back from the Legacy Sponsorship or the tax credit | The `verify` note, the file header and the README record the user's decision |
| A thin History reads as unresearched | Its verify note records the site sweep; History holds only what the school dates |

## Open questions

- None blocking. The user's two decisions of 2026-12-23 are recorded above.

## Implementation notes

**Phase 1 built 2026-12-23.** Differences from the plan:

- **No Latest News on this page.** The Goal and Step 7 say the section sits "between the Welcome
  Video and Latest News". Hickory Grove has never had a news source (`src/lib/news/sources.ts`
  holds none, on `main` either), so the page runs Welcome Video → School at a Glance →
  Admissions. Measured in the browser: welcome at y 432, the section at y 1138, Admissions at
  y 1649. Correct for this school; nothing to fix.
- **`verify` notes, against Step 4.** The size card gained one note the plan did not list,
  quoting the licensing sentence from the Harris Campus page (the cell's "The state licenses the
  center" cites it). The governance card's conditional note ("If the plain-language hook refuses
  the Advisory Board entry …") was left out, because the hook passed the entry as written; it
  was an instruction to the implementer, not a research note.
- **MAP and ~850 wording changed at review (pass 1, findings #1 and #2).** The plan's
  "a national math test" was our description, not the school's: MAP also tests reading, language
  and science. The tile note now reads "the school’s average on the MAP math test" and the cell
  "The school’s average in math on MAP, a standardized test". The ~850 is no longer tied to
  "transitional kindergarten through grade 12": the Employment page's enrollment sentence gives
  no span (TK-12 is from its line about teaching positions). The tile note reads "an approximate
  count from the school", the cell "An approximate count, from the school’s employment page", and
  the headline states the count and the grades as two facts. A verify note records why.
- **`/esos` added to the record** as source H25 (pass 1, finding #5).
- **Ingest.** Other schools' notes that changed only their rebuild date were restored, and
  `schools.json` was put back in HEAD's order (one Cannon admissions entry had moved), leaving
  only Hickory Grove's two entries added.
- **`check:metrics` exits 1 on a finding that is on `main`,** not this change: the unmatched
  sports subtopic "Podcast Episode 33 Saleh Athletic Center" (Charlotte Christian), a tracked file
  already in `main`'s manifest. Out of scope; left as is.
- **Coverage floor:** Hickory Grove went from 10/13 to 11/13 areas; the bar did not move (34/46,
  10/13).
- **Mobile audit** widened to a full sweep by itself (`newContent.ts` has no scope rule): no broken
  card and no page overflow at any width.
- **Browser check** (installed Chrome, headless, 1280 light and dark, 390): every Step 7 item held.
  NOT STATED chips in the cells are 5 / 3 / 0 / 0 (each card with a gap also shows one sample chip
  in its legend). `#school-at-a-glance/the-schools-finances` lands on the section with no card open.
- **Before merging:** set the `newContent.ts` entry's `addedOn` to the real UTC merge date.

### Adversarial review 2026-12-23

Commit reviewed: `be85bd0e`. Page dumps were made for every pass (the change touches `src/`).

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 (full) | 6 | 5 | 1 | 5 | 0 |
| 2 (pass-1 fixes, `be85bd0e..dcb4cb29`) | 1 | 1 | 0 | 1 | 0 |
| 3 (pass-2 fix, `dcb4cb29..2c2bd280`) | 0 | 0 | 0 | 0 | 0 |
| 4 | skipped: nothing was fixed or changed after pass 3 | | | | |

- Pass 1 #1 (R1, should-fix): the MAP tile note and cell called MAP "a national math test", our description, not the school's — **fixed** ("the school’s average on the MAP math test"; "The school’s average in math on MAP, a standardized test").
- Pass 1 #2 (R2, minor): ~850 tied to a TK–12 span the enrollment sentence does not give — **fixed** (span off the tile note and cell; headline states two facts; verify note).
- Pass 1 #3 (R3, minor): the plan says "before Latest News"; Hickory Grove has no news board — **fixed** (Implementation note).
- Pass 1 #4 (R4, minor): verify notes differ from Step 4 — **fixed** (Implementation note).
- Pass 1 #5 (R5, minor): `/esos` missing from the record's Sources — **fixed** (H25; content re-ingested).
- Pass 1 R6: `addedOn` must equal the merge day — **rejected**: nothing is wrong now; Step 5 already sets it before merging.
- Pass 2 #1 (R1, minor): the data file's header comment said "(H1–H24)" after H25 was added — **fixed**.
- Pass 3: no findings. The plan's Context still says "Sources H1–H24", which described the record as planned; the H25 addition is recorded above.

Fixed, not re-reviewed: none. Open: none.

### Phase 2 built 2026-12-23

The user approved the English (2026-12-23) and Phase 2 ran in the same window.

- **Splice:** School at a Glance 975 kept, 58 added, 0 dropped per locale. The mission quote
  (`1f42aa5c`) shares its stamp with Hickory Grove's Faith & Spiritual Life file, so each locale's
  shipped text was copied byte for byte; nine translators did the other 57 units, one per locale in
  its own scratch folder, applied centrally by stamp after a figure and bidi-mark scan.
- **Fix after the translators:** `check:digits` flagged it repeating the ages ("da 2 a 4 anni
  (2s–4s)"); the parenthetical was dropped.
- **Checks:** build green (`check:live`, `check:runtime` with all nine resolving, `check:dates`,
  `check:moneytext` among its gates); `check_figures.py` and `check:sepdrift` clean in all nine;
  `check:digits` 522 units, 0 to review; `check:fr`, `check:fa`, `check:hi`, `check:bidi`,
  `check:spans` pass; `i18n:leaks` shows no Hickory Grove School at a Glance unit in any locale;
  `check_work_integrity.mjs` counts only the splice growth (975 → 1033), as every earlier splice did.
- **Browser:** real Chrome, headless, every Glance card open (es, hi, fa, fr, te, it at 1280; fa,
  ar, bn, ht at 390): four cards, the four tiles as written (`16-18` isolated in RTL), no English
  sentence left, no verify text, 0 overflow.
- **Audits:** `audit:daterender` and `audit:mobile` widened to a full sweep by themselves
  (`newContent.ts` has no scope rule) and both pass in all nine locales.
- **Design project:** `Home` re-captured at `72518abe` (611 source documents; Hickory Grove's card
  now lists 13 research areas) and verified byte for byte. The project has no Hickory Grove school
  page. `design-sync.md` updated to ten schools.
- **`newContent.ts`:** `addedOn` is the merge day, 2026-12-23 (UTC).
