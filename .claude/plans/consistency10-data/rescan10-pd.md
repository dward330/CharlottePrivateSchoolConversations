# Consistency rescan 10: Providence Day (main 00d3c4c6, 2026-12-07)

Page lines (`L<n>`) are lines of `rescan10/pages/providence-day.txt`. Against the round-9 dump the
only page changes are the consistency9 edits: PD-Y1 and the comparison removals (compare-worklist
rows 14, 20 and 117–131, plus review pass 1 #8 on the Compare summer-care qual). The dump is
byte-identical to the post-fix `pages3/` dump. No PD sports, summer, fin-aid figure or Compare
value changed.

## Part 1: regression check (round 9's PD rows)

**19 rows: 19 RESOLVED · 0 NOT RESOLVED · 0 PARTIAL / REGRESSED · 0 UNCHANGED BY DECISION** (the
three PD "Kept" rows are noted at the end, unchanged by decision). One fix opened a new conflict.
It is reported as PD-Z1 in Part 2, not as a regression of the comparison row, because the row's
own change landed as written.

| id | status | where | note |
|---|---|---|---|
| PD-Y1 | RESOLVED | L1067–1068; `clubsPrograms/providence-day.ts` ~L52 | "…faculty and alumni networks, three parent groups and a Parents’ Association committee." The Parents row (L1093) names three groups plus the committee. "three parent groups" appears nowhere else |
| CW-14 (fin-aid "Many schools do not publish this kind of list") | RESOLVED | L3422 | The sentence ends at "all Lower School student supplies." |
| CW-20 (Compare `us-organizations` qual "The deepest slate in the set") | RESOLVED | `metricValues.ts` | Qual ends at "(Dec 2026)." |
| CW-117 After School "Best-in-class price transparency" | RESOLVED, but see **PD-Z1** | L2817 | Now "Fully published prices". This new heading contradicts the same card's publication gaps |
| CW-118 "drop-in model many peers don’t offer" | RESOLVED | L2814–2815 | |
| CW-119 "Uncommon among peers." | RESOLVED | L2822 | |
| CW-120 Arts "unusual breadth for one school" | RESOLVED | L1305 | |
| CW-121 Arts "Northwest School of the Arts took three wins…" | RESOLVED | L1247 | |
| CW-122 Arts darkroom "increasingly rare at the K–12 level" | RESOLVED | L1309 | |
| CW-123 Club Catalog "the deepest slate in the set" | RESOLVED | L903–904 | |
| CW-124 clubClusters "for a school this size" | RESOLVED | L1162 | |
| CW-125 Freedom School detail "first … only one" | RESOLVED | L1103 | "Providence Day hosts a CDF Freedom School program every summer." |
| CW-126 Service headline "first … only one" | RESOLVED | L1098–1099 | "A Children’s Defense Fund Freedom School, hosted every summer." Tile "55 scholars each summer · since 2012" (L1100–1101) still agrees. No other Freedom School restatement on the page |
| CW-127 "Most no-rank schools publish far less." | RESOLVED | L2579 | |
| CW-128 Applicant's Edge "first-in-the-nation diploma programs" | RESOLVED | L2562–2563 | GE's attributed "the first of its kind in the country" (L2565) is a Kept row |
| CW-129 "shares far more than most school profiles" | RESOLVED | L2571 | |
| CW-130 Sports "among the largest private-school athletic programs" | RESOLVED | L1326–1327 | 66 / 56 remains settled |
| CW-131 Sports medicine "Many schools partner with a hospital system" | RESOLVED | L1749 | |
| Review pass 1 #8 (Compare `summer-care-span` qual "the widest on this row") | RESOLVED | `metricValues.ts` ~L2377–2379 | "An eleven-hour span — Before Care from 7am and After Care to 6pm…". Matches the cell '7:00 AM–6:00 PM' (code comment only says "widest", and comments are out of scope) |

Kept rows (UNCHANGED BY DECISION): the GE "first-in-the-nation" diploma attributed to the school
(L2565); the quoted "the first of its kind in the country"; "one of only two Round Square schools
in North Carolina" (L854), restated as "One of only two member schools in North Carolina"
(L1113) and "a global network membership only one other school in the state holds" (L1099). All
three restatements agree.

## Part 2: new findings

**1 finding: A 1.** Not UX-GATE, not CHROME. Providence Day only. It was caused by the
consistency9 comparison fix (CW-117).

| id | school | section(s) | value A | value B | category | evidence | proposed change |
|---|---|---|---|---|---|---|---|
| PD-Z1 | PD | After School › Verdict & Visit Checklist ("Why it holds up") vs the same card's opener, Watch-outs and ask, and vs Cost Calculator / Hours cards | "✓Fully published prices — a complete published 40-cell grade × tier × days matrix, so a family can compute its exact monthly cost before applying." (L2817; `afterSchoolPrograms/providence-day.ts` ~L445). The consistency9 replacement for "Best-in-class price transparency" | Same card: "…and the unpublished Activity Day fee — exactly what a visit answers." (L2815; ~L443); "!The Activity Day fee is unpublished — an unbudgetable cost on the days that most often break childcare." (L2830; ~L459). Elsewhere: "PUBLICATION GAPThe Activity Day fee is never stated." (L2628; ~L105); "PUBLICATION GAPThe number of billing months is never stated." (L2707); "PUBLICATION GAPNo sibling discount is published…" (L2708) | A (our heading overstates; the 40-cell matrix itself is correct) | Fee sheet re-exported today, https://docs.google.com/document/d/1_5u6M_MQtSRbLpKPYFjKqSXZB2pAV3McqIaD2TFhJWE/export?format=txt (HTTP 200): "EXTENDED DAY SCHEDULE AND MONTHLY FEES", "Annual Registration Fee: $80", "Late Fee: $1/minute after 6pm", "No drop-in option. Adjustment Rate: $30/hour", and the 8 rows × 5 columns of monthly rates ($140 … $750). No Activity Day fee, no number of billing months, no sibling discount. The Extended Day page (https://www.providenceday.org/admissions/after-school-options/extended-day-tk-5) returned 403 to a scripted fetch today; its Activity Day wording rests on the committed 2026-12-03 browser read (record "Extended Day and Clubhouse Pages 2026-12", which names no Activity Day fee) | Rename the bolded lead so it claims only the matrix: `**A fully published monthly price matrix** — a complete 40-cell grade × tier × days matrix, so a family can compute its exact monthly cost before applying.` (or `**Published monthly prices**`). Do not use "fully published prices" or "all prices". No value change. Nine locales re-translate this one unit in Phase 2 |

Cross-school note for the parent: the consistency9 comparison rewrites replaced comparative
headings with absolute ones. Where a rewrite turned "best-in-class X" into "fully/complete X",
check it against that card's own publication gaps. At PD this is the only one. Not checked at other
schools.

Aside, not a value conflict, so not a finding: Summer Programs L3391 still reads "For a family
buying several weeks, that is a real difference from a program that does". That is a reference to
other programs that the consistency9 census missed (`summer/providence-day.ts`, the sibling /
multi-week discount gap). It is passed on for the comparison rule only.

## Part 3: R8 triage (PD)

The PD block in `r8.txt` is identical to round 9's (diff empty). No group is new.

- **teams 66 / 56:** settled.
- **institutions 13 / 8 / 150 / 77:** settled.
- **students 35 / 1 / 497 / 100 / 16 / 6 / 10 / 12 / 2 / 4 / 20 / 375:** long-group note. Same members as round 9, triaged there as not conflicts.
- **seniors 179 / 35:** settled.

## Checked and consistent

- Every consistency9-changed PD line against its neighbours: Freedom School headline, detail and
  tile (55 · since 2012); Round Square "only two in NC" in three places, with "280+ schools · 50
  countries · Global Member for over a decade" in Clubs (L1111) = GE (L612, L854); Sports Offered
  "27 varsity programs, 66 teams total" against the 9 + 9 + 9 season headers; sports medicine line
  against the athletic-trainer row (3 named trainers, L1744); Club Catalog "79 … 77 + two" =
  Compare `us-organizations`; Arts "Three AP arts courses" (3 named); Applicant's Edge levers
  against the GSD/ESD cards (L2565, L2569); Academic Profile "29 subjects" = round-9 trace.
- After School recounts: the matrix is 8 rows × 5 columns = 40, and it matches today's fee sheet
  cell for cell ($140/$225/$315/$400/$490 … $135/$220/$300/$385/$470). 15 enrichment rows = "15 of
  15 classes" = verdict "15 Fall 2026 classes at $200–$220". Estimate $470 × 9 = $4,230, ≈$22. Two
  children × $470 = $940. Clubhouse $100 and ED $80 agree across cards. Study hall 3:15–4:00 = "45
  minutes". Activity Day 7:45/7:00 a.m. agrees across L2628, verdict and watch-outs.
- All other sections: no data changed since round 9 (sports bars and matrix, Cup, College
  Pipeline, Course Offerings, College Support, GE, Clubs, Arts, Summer, Financial Aid, Compare
  cells). Round 9's "Checked and consistent" list still holds against an identical dump.

## Files touched

- `source-material/after-school/providence-day/Providence Day - After School - Extended Day and Clubhouse Pages 2026-12.md`:
  appended `### Re-verification 2026-12-07 (plan consistency10, self-scan)` under its existing
  `## Method` (fee-sheet re-export, for PD-Z1).

## Settled, skipped

- S1: Top-75 "75 / 75" (L1790, L1822), values unchanged.
- S8: no University of Notre Dame row on the PD College Pipeline roster (Notre Dame appears only in the acceptance list, L2184).
- S12: Grier "147–26 … through 2025" and "8 · state titles through 2025" (L1698, L1700), values unchanged.
- S15: PD's "What they didn't win" line (L1621).
- R8 table: PD teams 66 / 56; institutions 13 / 8 / 150 / 77; seniors 179 / 35; students (long-group note).
