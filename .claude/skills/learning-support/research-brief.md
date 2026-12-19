# /learning-support — research brief

<!--
  Used by /learning-support Steps 2 and 3. Part A is the broad first pass, Part B the
  targeted second pass. Fill {{SCHOOL}}, {{SLUG}}, {{CITY_STATE}}, {{DOMAIN}} and
  {{GRADES}}. If a pass is given to an agent, paste "Rules for both passes" and "How to
  fetch" into its prompt: the agent has no other context.

  History: until 2026-12-14 this file was prompt-template.md, a prompt the user ran in
  Claude deep research and brought back as a PDF. The user retired that step ("lets update
  the skill then to skip the pdf part going forward"): every PDF fact had to be re-checked
  against the live site anyway, and the PDF's mistakes cost a round of corrections. The
  ten finding sections below keep the old prompt's section numbers 1–6, which map onto the
  six cards, so older research files still line up.
-->

**School:** {{SCHOOL}}, {{CITY_STATE}} · **Site:** {{DOMAIN}} · **Grades:** {{GRADES}} ·
**Folder:** `source-material/learning-support/{{SLUG}}/`

## Rules for both passes

- **Official sources only** (user rule, 2026-10-20). The school's own site, PDFs it hosts
  or links as its own, and its own job postings. No third-party directory, review site,
  therapy-provider listing, news article or district page is evidence of a school
  service. A search result is a way to find a school page, never a source. Record any
  third-party page you saw under "Seen but not used".
- **Live pages decide; archives are leads** (user, 2026-10-26, after Charlotte Latin's
  first build was dropped as not current). A fact counts toward the cards only when a page
  or document that is **live on the school's site today** states it. A Wayback copy, a
  removed page or a superseded handbook is a `LEAD`: use it to find where the fact lives
  now, and record it, but mark it `ARCHIVE-ONLY` and never count it.
- **Confirm the school** by name and street address on its own pages, and record the line.
  Several schools share a name (memory `trinity-episcopal-disambiguation-trap`).
- **Quotes are char-for-char**, with the page each came from: program names, eligibility
  wording, exclusions ("we do not provide…"), service descriptions, fees and staff titles.
  Never round or reformat a number. Copy every fee with its unit, grade band and schedule
  year.
- **NOT STATED is a finding.** When something cannot be found, write `NOT STATED` and list
  where you looked. Write `NOT OFFERED` only when the school says so, and quote it.
- **Never write a student's name**, in the file or in your reply. Staff are named exactly
  as the school names them.
- **Never record a personal staff detail**: a personal email address, a staff member's
  children or their grades. A directory pop-up often prints them.
- **Skip entirely**: state scholarship and education-savings-account programs (ESA+,
  Opportunity Scholarship) and the public-district evaluation route (district Exceptional
  Children offices, IDEA child-find), even where the school links them. Record that they
  were skipped, not what they say.
- **This school only.** No comparison with any other school.
- **A 404 is a reason to look for the page's new address** in the site's own navigation
  and search, never a "not published" finding. Programs get renamed: Hickory Grove's
  "Student Center for Advancement" URL 404ed because it had become "Educational Support
  Services".
- **Label what you did not read as fact.** `INFERENCE:` for a pattern you worked out.
  `LEAD:` for anything dated, superseded, found only by search, read by eye from an image,
  or found only in an archive (`ARCHIVE-ONLY`).
- **Edit no repo file other than the research files. Run no git command.**

## How to fetch

- `curl -sL -A "<a current desktop browser user agent>"` into one scratch folder, then
  strip the HTML to text. Use a web-fetch tool only if curl is blocked.
- **A 403 from curl is often a Cloudflare challenge, not an outage.** Several roster sites
  (Charlotte Latin among them) answer every scripted fetch that way. Read those pages in the
  user's Chrome through the Claude in Chrome extension (`mcp__claude-in-chrome__*`); if it
  is not connected, stop and ask the user to turn it on. Read `textContent`, since hidden
  tabs and popups hold text the visible page does not show.
- **PDFs** (fee schedules, handbooks, admissions checklists, profiles, course catalogs):
  `pdftotext -layout`, **and** render the fee pages (`pdftoppm -png`) and look at them.
  Table layouts garble in text mode, and Hickory Grove's schedule carried a likely misprint
  ("$2227/year" where a per-semester price belonged) that only the image made clear.
- **Finalsite sites** have predictable endpoints. Find the element ids in the page source:
  - directory list: `/fs/elements/<id>?const_page=1…N`
  - directory profile pop-up, which holds the published email:
    `/fs/elements/<id>?const_id=<person id>&show_profile=true`. The email is in
    `FS.util.insertEmail(el, "<domain reversed>", "<local part reversed>")`. Reversing it
    is reading the published address. **Never build an address from a name pattern**;
    record each one with its directory id.
  - linked documents: `/fs/resource-manager/view/<id>`
  - popup tiles (memory `finalsite-popup-tiles-hide-data`): a hub's tiles often open
    panels whose text is in the page but not visible.
- **Other platforms**: start from the site's own navigation and footer, then its search
  box, then a site-restricted web search to find pages the navigation hides.
- **Behind a login** (family handbook, parent portal): record it under "Could not read"
  with the page that points to it. Do not try to get past a login.

## Part A — first pass: the broad sweep

Read at least: the student-services hub and the learning-support program page (check the
navigation for a renamed program); every page and PDF they link, fee schedules first;
counseling and wellness pages and any crisis-resources page; the health or nurse page;
each division's page; the staff directory and leadership pages, with each relevant
person's directory profile; the admissions pages and checklists (documentation asked for
at admission, entrance testing); the careers page (learning-support postings name
reporting lines and frameworks such as MTSS); any international-student page
(English-language requirements, ESL); the school profile and course catalog (a support
class or study-skills course); the site's search for "learning", "support", "504",
"accommodation", "tutor", "speech", "occupational".

### Record format

Write `source-material/learning-support/{{SLUG}}/{{SCHOOL}} - Learning Support - Official Site Research.md`,
modelled on Charlotte Country Day's file (it holds the fee table, the staff table and the
corrections list):

1. **Header**: provenance (who, when, how, official sources only), the address line that
   confirms the school, the names paragraph, what is kept out on purpose (ESA+, district
   route), the base URL.
2. **`## Source URLs`**: a table (S1, S2, …) of every page and document read, with its
   status: **live** / **ARCHIVE-ONLY** / **404** / **login**. Then **Could not read**
   with the reason for each, and **Seen but not used** (third-party pages).
3. **`## Findings`**, in these sections, each with verbatim excerpts and its source ids,
   and each ending with a **"Not found on any official page"** list:
   1. **Program & eligibility** (Can They Serve My Child?): the program's official name
      and any former name; grades served; who is eligible (quoted); documentation asked
      for and when; how an existing 504, IEP or accommodations plan is handled; anything
      the school says is outside its scope (quoted).
   2. **Services matrix** (Services at a Glance): one line per service, as Status
      (in-house / in-house for a fee / referral only / required of the family /
      NOT STATED / NOT OFFERED per the school) | the school's wording | fee if published |
      source. The service list:
      - *Learning & academic*: specialized learning-support teachers; reading
        intervention (name any method, e.g. Orton-Gillingham, Wilson, structured
        literacy); math intervention; 1:1 or small-group instruction; tutoring or
        study-hall support periods; executive-function / academic coaching; a
        learning-support class during the school day; accommodations and case management;
        specially designed instruction or curriculum modification; a self-contained or
        separate program; gifted or advanced support; early identification (JK–2);
        eligibility documentation.
      - *Therapy & related services*: speech-language therapy; occupational therapy;
        physical therapy.
      - *Assessment*: screening; entrance or placement testing; psychoeducational
        evaluation (in-house or referral); testing accommodations.
      - *Wellness & health*: counseling / social-emotional support (who provides it, in
        what framework); emotional or behavioral intervention; crisis resources; school
        psychologist; school nurse.
      - *Language*: ESL / English-language support.
   3. **Fees**: every published learning-support fee schedule in full, as a table, with
      its school year, revision date and URL. Note anything that looks inconsistent
      rather than correcting it.
   4. **Therapy & related services**: speech, OT, PT or counseling during the school day,
      on-campus outside providers, or referral. Name any therapist or pathologist the
      school lists, with title and **published email** (user rule, 2026-10-25: they render
      in `therapy.people`).
   5. **Testing & evaluation**, meaning how a learning need is identified, never
      admission (user rule, 2026-10-25): screening or early identification; who does
      psychoeducational evaluations; what documentation families bring; how a family asks
      for support and who decides; testing accommodations (school exams, College Board,
      ACT). Record entrance or placement tests (ISEE, readiness visits) separately: they
      go on the Services "Entrance testing" row, which is always coded `ADM` (the
      ADMISSIONS chip, "a step in applying to the school"; plan `lsentrance`). Record
      which tests and grades the pages name, not who gives them.
   6. **People** (Who You'll Work With): every named learning-support and
      student-services staff member, in the school's order, with the exact title and the
      **published email** and directory id; the program's leader; counseling staff; any
      open learning-support job postings (title, start date, reporting line, credentials,
      frameworks).
   7. **Conflicts between the school's own pages**: both quotes each time. They become
      dev-only notes or Ask the School questions. Never pick a winner silently.
   8. **Questions to ask**: one per gap or conflict, worded as a parent would ask it.
4. **`## Method`**: what was tried and how, including each fetch that failed and the
   endpoint used to get past it.

Before you finish, **re-check at least twelve key quotes against the raw downloads** and
say which ones.

## Part B — second pass: the gaps

Take each "Not found", "Could not read", `INFERENCE:` and `ARCHIVE-ONLY` item from the
first file, and try to close it from **live** official pages. Rank the gaps by what a
parent would most want answered: whether the school can serve a given need usually comes
first, then cost, then who the staff are.

Places the first pass tends to miss: directory profile pop-ups (emails); hub popup tiles;
the whole news board (a new learning specialist is often announced there); each
division's parent handbook or welcome packet if it is public; job postings and the
careers archive; the school profile and course catalog; a removed page's new address
(look up the archived copy only to learn the program's name, then search the live site
for it).

### Record format

Append to the first file rather than writing a second one:

1. **`## Second pass (<date>)`**: the new source rows (continuing the S-numbers) and
   **Tried and failed**, every endpoint or search that returned nothing, with its status.
2. One block per gap with what was found, and a verdict: **CLOSED**, **PARTLY** or
   **STILL NOT FOUND ON LIVE PAGES**.
3. **`## Corrections to the first pass`**: each as the first pass's wording, an arrow, and
   what is now known.

Then re-check at least twelve quotes against the raw downloads again.
