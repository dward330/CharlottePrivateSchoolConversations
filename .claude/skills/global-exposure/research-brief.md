# /global-exposure — research brief

<!--
  Used by /global-exposure: Part A is the broad pass (build mode B2, and Step 4 of a refresh),
  Part B the targeted second pass (B3, and any year the survey marks GAP or BEHIND). Fill
  {{SCHOOL}}, {{SLUG}}, {{CITY_STATE}}, {{DOMAIN}} and {{GRADES}}. If a pass is given to an
  agent, paste "Rules for both passes" and "How to fetch" into its prompt: the agent has no
  other context, and an agent cannot use the user's Chrome.

  History: until 2027-01-02 this file was prompt-template.md, a prompt the user ran in Claude
  deep research and brought back as a PDF (v1 2026-10-12 for Charlotte Country Day, v2
  2026-10-13). Plan globalrefresh retired that step, as the user had done for
  /learning-support on 2026-12-14: every PDF fact had to be re-checked on the live site, the
  PDF missed pages that loaded at once, and /add-school's plan cannot wait for a file the user
  makes by hand. The checklist below keeps the old prompt's section numbers, so the "Deep
  Research" files in source-material still line up. Section 10 (comparison with other schools)
  is gone: a school page never compares schools (user, 2026-11-11). Section 12 (the scorecard)
  is now the skill's own bar. Keep the other numbers stable.
-->

**School:** {{SCHOOL}}, {{CITY_STATE}} · **Site:** {{DOMAIN}} · **Grades:** {{GRADES}} ·
**Folder:** `source-material/international-travel/{{SLUG}}/`

## Rules for both passes

- **The school's own pages are the evidence** (user, 2026-10-12, memory
  `global-exposure-official-sources-rule`): its site, files it hosts or links as its own, and a
  site it runs (a Google Site under its own domain counts). A search result is a way to find a
  school page, never a source.
- **One exception: a detail about an outside event or network**, from that body's own page
  (which conference, where it met). That the school took part must still come from the school.
  Mark each one `THIRD PARTY` so the user sees it.
- **Give every fact a level.** `live` (a page open on the site today), `archive` (only a Wayback
  copy of the school's page has it), `lead` (a search result, a third party, an AI report, or
  anything we worked out), `gone` (the page was cited and no longer opens). Only `live` counts
  toward a go / no-go. `live` and `archive` may be printed. `lead` and `gone` never are.
- **Confirm the school** by name and street address on its own pages, and record the line.
  Several schools share a name (memory `trinity-episcopal-disambiguation-trap`).
- **No student is named, athletes included**, in a file or in your reply. Trip stories and blogs
  name students in the text, the captions, the photo file names and the addresses. Describe the
  trip, and write `[name withheld]` where a quote held a name. A staff member may be recorded
  with the title the school gives, but the page names no trip leader and no parent.
- **Record prices, deposits and exact travel dates, marked *research only*.** They are never
  printed (memory `no-trip-costs-or-travel-dates-on-page`). Application, registration and payment
  deadlines are not travel dates and may be printed.
- **Copy figures and names char-for-char**, with the page each came from. A count we made
  ourselves is "our count", with the list it came from.
- **Say what a page says, and no more.** "Offered", "planned" and "hopes to" are not "ran". A trip
  is recorded as having run only when a school page says it did.
- **When two school pages disagree, record both with both addresses.** Do not pick one here.
- **A page that will not load is a reason to retry, never a finding.** A 404 is a reason to look for
  its new address in the site's menu and search, then for an archive copy.
- **"Not found" lists where you looked.**
- **No comparison with any other school.** The site is rated E for everyone.
- **Write only the research file. Run no git command.**

## How to fetch

- **The school's own pages: Claude in Chrome.** Most roster sites answer `curl` and WebFetch with a
  403 and a Cloudflare challenge, which is not an outage. Keep one tab, wait about 2.5 seconds
  between pages on one site, and read `textContent`. Open every tile, tab and accordion, and check
  that a visitor can see the text: a page's code can hold a block the site has hidden.
- **`curl -sL` with a desktop browser user agent works** for Google Sites, PDFs on
  `resources.finalsite.net` and Wayback copies.
- **PDFs** (trip packets, profiles, catalogs): download, then `pdftotext -layout`. Look at the page
  image where a table garbles. Some profiles are images with no text at all.
- **Finalsite tiles** load their text from
  `/fs/elements/<element id>?is_popup=true&post_id=<post id>&show_post=true`. The element id is on the
  `fsPostElement` section and each post id on its `article`. Record both.
- **News posts often hide their date.** It is in the page's `article:published` tag.
- **Archive copies.** List them with
  `curl -s "https://web.archive.org/cdx/search/cdx?url=<page>&output=json&fl=timestamp,original,statuscode&filter=statuscode:200"`,
  and open the one nearest the year you need.
- **The domain's real addresses**, for a trip page no menu links to:
  `curl -s "https://web.archive.org/cdx/search/cdx?url=<domain>*&fl=original,timestamp,statuscode&collapse=urlkey&limit=6000"`,
  searched for `travel`, `global`, `international`, `trip`, `exchange`, `mission`, `winter`, `j-term`
  and the years. A hit is a lead to open on the live site.
- **Behind a login:** record it, with the page that points to it. Never try to get past a login.

## Part A — the broad pass

### Where to look

1. The global, international or travel page, and every page under it.
2. Each division's own page (Lower, Middle, Upper), and any travel page a division keeps to itself.
3. The January, winter or mission-week program, and the packet or brochure it links.
4. The school calendar, for registration dates, parent meetings and departures.
5. The news board and every blog. **A story about a trip that ran is the best record of a past
   year**, and a fall story often announces next summer's trip.
6. The course catalog and school profile: a diploma or certificate, languages, global courses.
7. The history page or timeline, which may keep each event on its own address.
8. The giving and endowment pages: a fund for travel or global study.
9. Parents' pages, international-family groups, and the admissions pages for international students.
10. Any Google Site, map or PDF these pages link.

### What to look for

1. **The program.** Its official name, its framework or mission words, the office or title that runs
   it, when it started.
2. **Who can go, by grade.** For each level: what global learning there is, whether students travel,
   the earliest grade that travels abroad, and the language sequence by grade.
3. **The trip table.** Every student trip, one row each:
   `School year | Destination (city, country) | Division and grades | Theme or purpose | Timing |
   Group size | Homestay | How students are chosen | Cost (research only) | URL`.
   Cover as many school years as the school documents, and aim for the last five. Add a short
   "also on record" list for older or one-off trips. Record trips in the United States too, marked
   *domestic*. Do not skip a column without looking: grade, group size, selection, timing and
   homestay are what the standard depends on.
4. **Exchanges and partner schools.** Partner, country, years, direction (students going out,
   visitors coming in), length, homestays, and visiting students who joined classes.
5. **A credential.** Any global diploma, certificate or distinction: its exact name on each page that
   names it, when it started, the grades, what is required, what goes beyond, graduate counts, awards.
6. **Networks.** Round Square, Model UN, a global schools network, a mission or research partner:
   the year the school joined, and each conference with its year, host and place.
7. **Signing up.** When applications open and close, information meetings, payment deadlines, who the
   event is for, how students are chosen, the travel company, safety and passport guidance.
8. **Money.** Prices and what they cover (*research only*), help for families, any fund for travel or
   global study, in the school's own words.
9. **Stories and outcomes.** Title, date, address and one line each, with no names.
10. *(Dropped: comparison with other schools.)*
11. **Questions for the school.** One for each gap found above, worded as a parent would ask it.
12. *(Replaced by the go / no-go in `SKILL.md`, B5.)*
13. **Global courses.** World languages, AP and IB courses with a global focus, immersion, contests.
14. **Global community on campus.** International students (how many, from where), support for
    students learning English, families and languages, cultural events, clubs, visiting speakers.
15. **Contests and recognition.** Model UN, WorldQuest, an outside award for the program.
16. **Teachers.** Global training, travel grants, exchanges.
17. **Summer and independent study.** School-run summers abroad, a semester or year away, grants.
18. **Scale.** Any figure the school gives for how many students travel or earn the credential.
19. **Photos and maps.** The address, the school's caption, and whether the file name, caption or
    image names a person.
20. **Anything substantial that fits none of these.** What it is, how much the school publishes, and
    why a parent would care.

Also list **dated milestones**: year, event, address. Include the school's claimed firsts, in its words.

Before you finish, re-check at least twelve key facts against the saved pages, and say which.

## Part B — the gaps

Take each "Not found", `archive`, `lead` and page that did not load, and try to close it from a
**live** page. Rank the gaps by what a parent would want most: where students go and how often, who may
go, how to sign up, then the credential and the partners.

Places the broad pass tends to miss:

- the **whole** news board and blog, not only the posts the global page links;
- a travel page one division keeps to itself;
- a parents' page that links an older packet after the main page has moved on;
- click-to-open tiles on a history or program page;
- the course catalog, which may spell out a certificate the program page only names;
- a trip page that no menu links to (use the address listing);
- an archive copy of a page that shows one cycle and overwrites the last.

For each gap write what was tried and a verdict: **CLOSED**, **PARTLY** or **STILL NOT FOUND ON LIVE
PAGES**. List each correction to the first pass as the old wording, an arrow, and what is now known.
Then re-check at least twelve facts again.

## Record format

One file per school, `{{SCHOOL}} - International Travel - Source URLs.md`. Use the short school name
its other `source-material` files use. Charlotte Country Day's file is the model. In this order:

1. **Header.** Who, when and how; the address line that confirms the school; the levels (**live /
   archive / lead / gone**).
2. **Page keys.** A short key for each page (`IS`, `US-GE`, `MS-GE`), its full address, its level and
   the date it was read. Then the pages that could not be read, with the reason.
3. **`## Verified`.** Fact group → page key → level → note.
4. **`### Trips — detail`.** The trip table, a block per school year, newest first. Prices and exact
   dates are marked *research only*.
5. **`## Not found`.** Each gap, and where you looked.
6. **`## Pages that disagree`.** Both wordings, both addresses, and what the page should print under the
   data rules in `src/data/internationalTravel/README.md`.
7. **`## Photo candidates`.** Address, caption, whether a name appears, and "open before use".
8. **`## Method`.** What was tried, what failed, the corrections list, and every dated entry a later
   refresh adds.

The older files use their own headings (`fetched`, `Wayback`, "Not verified at planning"). A refresh
keeps them and adds to them. It does not rewrite history into this format.
