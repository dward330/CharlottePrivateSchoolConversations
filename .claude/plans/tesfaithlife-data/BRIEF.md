# tesfaithlife — the /faith-life brief (binding)

Written by `/faith-life` (Steps 0–7, 2026-11-29 to 2026-11-30) for plan
[`tesfaithlife`](../tesfaithlife.md). Read it in full before step 1.

## Inputs

- Research files (uncommitted; `/implement` commits them):
  - `source-material/faith-spiritual-life/trinity-episcopal/Trinity Episcopal School - Faith and Spiritual Life - Official Site Research.md`:
    the first pass, with the second pass's corrections folded in and marked "(second pass)". Its `## Method`
    ends with `### Re-verification 2026-11-30 (/faith-life)`.
  - `source-material/faith-spiritual-life/trinity-episcopal/Trinity Episcopal School - Faith and Spiritual Life - Second Pass Gap Research.md`.
  - Both are clean: no student names, no personal staff detail, no hand-off lines, and nothing on human
    sexuality (the E-rule grep finds 0 in both).
- The drafted module: [`trinity-episcopal.draft.ts`](trinity-episcopal.draft.ts). It holds the lead, four
  tiles and ten cards, with every quote, source and `verify` note. Checks run at planning:
  - **Type-check.** It type-checks against the live `FaithLifeProgram` type (`tsc --strict --noUnusedLocals`,
    imports pointed at `src/`).
  - **Plain language.** The real `check_plain_language.mjs`, driven through `unitsFromSource` with scope
    `{kind:'module', topic:'faith-spiritual-life', slug:'trinity-episcopal'}`, reads 167 prose units and
    flags 0.
  - **Quotes.** All 43 curly-quoted passages match the downloads char-for-char.
  - **Re-verification, 2026-11-30.** Fresh downloads of the 15 cited pages, 5 pop-up tiles, 5 directory
    profiles and the 2026-2027 School Profile PDF; 47 card quotes matched.

## GO verdict

The bar is computed from the thinnest shipped school. Hickory Grove holds 9 cards; 60% of 9, rounded up,
is 6. Trinity fills **10**: every card but Sponsoring Church. It passes all four tests:
1. the mission and identity pages fill What the School Believes;
2. Chapel and Faith Studies are verified with a division, day, time, room or course;
3. 10 is at least 6;
4. three named chaplains have published roles.

| Card | Fill |
|---|---|
| Chapel & Worship | 6 entries: K-8 Chapel (Fri 8:05–8:45, Gym); MS chapel (Wed 8:05–8:30, CCA); LS "biweekly" (K–2 Tue, 3–5 Thu, 8:05–8:30); Greet the Week (Mon, Courtyard); the church year and other faiths (2 Eucharists, Advent, Lessons and Carols, Ash Wednesday, Palm Sunday, Easter); students lead |
| Bible & Faith Classes | A Lower School K–5 row. MS Hebrew Scriptures (6), Christian Narratives (7) and World Religions (8), names only. No credits (K–8) |
| Retreats | 2 cells: 6th-grade Camp Kanuga (a photo caption), MS Koinonia Community Builder Retreat (one day, August 2026). No faith content stated |
| Small Groups | 3: 12 Tribes of Trinity (3–5), Koinonia advisory groups (6–8), the Spirituality and Chapel Music club (name only) |
| What the School Believes | Mission (4 paragraphs, joined). No articles. 4 `tenets` (Belonging "we believe"), 4 `outcomes` (the formation questions), and a note with the Nurturing Spirituality value and the Episcopal identity line |
| Sponsoring Church | **Omitted.** No school page names a parish or diocese as sponsor |
| What It Asks of Families | 3 groups, 14 rows: 9 PUBLISHED, 5 NOT STATED (faith questions on the application, opt-out, family agreement, staff faith, trustees) |
| Service & Missions | 9 grade entries, K–8. 10 partners. No hours rule |
| Who Leads Spiritual Life | 4 people, each with a directory email (lpeery@, mmoorman@, sthomas@, ssauder@tescharlotte.org) |
| Faith Life for Parents | 4 entries: the bishop's parent coffee, the Grandfriends' Day chapel, 1st-grade parents delivering groceries, parents driving to service partners |
| Ask the School | 13 questions |

## The user's decisions, 2026-11-30 (the approval record)

- **Proceed:** "Proceed (Recommended)".
- **What the School Believes:** "Keep, no articles (Recommended)". The card has:
  - the mission, quoted whole;
  - the Belonging list as `tenets`;
  - the formation questions as `outcomes`;
  - Nurturing Spirituality and the Episcopal identity line in the note;
  - **no belief-statement block**, because the school publishes no statement of faith or creed.
- **Retreats:** "Short card, 2 cells (Recommended)". What happens, who goes and whether it is in tuition
  go on Ask the School.
- **Colors:** "#006f51 green (Recommended)", so `{ brand: '#004a8e', gold: '#006f51' }`.
  - The brand blue is Trinity's app color in `src/data/brands.ts`.
  - The green is the school's own declared `--secondary-color: #006F51`. It is a UI color and does not
    appear in the single-color crest.
- **Sponsoring Church:** omitted because it has zero items (no question was needed). The question about an
  Episcopal tie is on Ask the School.

## Shape notes

- **The first K–8 school in this area.** Chips use the bands `K`, `1`…`8`, `K–5`, `3–5` and `6–8`.
  Lower School is K–5 and Middle School 6–8. There are no credits.
- **No `values` block.** Trinity's core values carry no Bible verse, and `values` pairs each value with
  a verse. The value text goes in `beliefs.note`.
- **`outcomes[].name` leaves off the quotation marks** around each question, because the page's second
  question mixes a curly and a straight mark. This is recorded in `verify`.
- **Every field already exists** in `src/data/faithLife.ts`. Nothing new is added: no type, component,
  CSS, chrome key, extractor rule or `PATH_OVERRIDES` entry.

## LEADs (never printed)

- **The old, pre-2026 site, read through the Wayback Machine:**
  - 2021: "no bishop or diocese established formal links…";
  - the December 2024 post about a bishop;
  - "first written in 2013 and updated in 2020" (the identity statement);
  - 2018: "led by our Chaplains";
  - the size and schedule of Koinonia groups;
  - old wording on student roles in chapel.
- Unlinked pages in the site search.
- A Lower School chaplain named only in the February and June 2026 news, who is not on the 2026-27 pages.
- The NAES self-study and the "Chapel Music Affinity Group" (February 2026 news).
- St. John's Episcopal Church in the Impact Report donor lists.

Every INFERENCE sits in `verify` only:
- the Lower School chapels meet in the CCA;
- "biweekly" means every other week;
- the ten partners are the ten organizations on the tabs;
- the Blessing of the Cans goes with the food drive;
- the Koinonia retreat is for the whole Middle School.

## Conflicts between the school's own pages

1. /spirituality links all three chaplains' email icons to lpeery@. The directory gives each person's
   own address, and the card uses the directory's.
2. Chaplain titles differ between /spirituality, the directory and the news. The card uses /spirituality's.
3. The mission is worded differently on the web page and in the School Profile. The card quotes the web
   page.
4. The Academic Calendar PDF lists a Maundy Thursday chapel on March 25, 2027; the online calendar does
   not. This goes on Ask the School.
5. The chapel page says K-8 Chapel is "every Friday in the Gym". The calendar has two K-8 chapels on a
   Wednesday and two outside the Gym. The card quotes only the school's words, and the detail is in
   `verify`.
6. The 3rd-grade partner is "Roof Above" in the heading and "Urban Ministry" in the text, and the 6th-grade
   tab spells "Nourish Up" as "NourishUp". The card uses "Nourish Up" and "Roof Above".
7. The job postings say "scholarship, diversity, and spirituality"; the mission page says "creating
   scholars, nurturing spirituality, and embracing diversity".

## Second places (review-lessons item 9)

- **Student Clubs** (`src/data/clubsPrograms/trinity-episcopal.ts`): the Service card (the grade-by-grade
  ladder, "10 partners", both spellings of Nourish Up as published) and the Belonging "In chapel" row.
  Consistent; no edit.
- **Course Offerings** (`src/data/courseOfferings.ts`, `TRINITY_EPISCOPAL`): Faith Studies (K–Gr 5); Hebrew
  Scriptures, Christian Narratives and World Religions as Middle School weekly enrichments; Koinonia; and
  Middle School chapel "three times a week". Consistent; no edit.
- **The Arts:** it says "Middle School Chaplain and Music Chaplain" (the directory's form); the faith card
  uses /spirituality's "Middle School and Music Chaplain". Both are the school's own forms. No edit, and the
  difference is in `verify`.
- **Admissions:** its steps agree with the Families row. No edit.
