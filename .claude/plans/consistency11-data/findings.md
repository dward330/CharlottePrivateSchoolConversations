# consistency11 — rescan, Charlotte Country Day only

**User rulings, 2027-01-02:** plan it now; the Cup sentence approved for all ten catalogs; the trail is eight miles; build the reverse-R13 rule (R17). Plan: [`consistency11`](../consistency11.md).

- **Date:** 2027-01-02
- **Mode:** RESCAN scoped to `charlotte-country-day`. Round 10 was held off by the user on 2026-12-07; on
  2027-01-02 the user chose a fresh scan of Country Day only. **Round 10's five findings at other schools
  (PD-Z1, CAR-Z1, GD-Z1, LAT-Z1, TRI-Z1) stay held off and stay on record in `consistency10-data/`.**
- **SCANNED_SHA:** `de664a6a` (main, equal to origin/main, clean `src/` and `scripts/`)
- **Previous round's scan:** `00d3c4c6`
- **Group:** `ccd` 7m28s (one agent)
- Finding letters: **AA** (school-prefixed, e.g. `CCD-AA1`)

## Part 1 — regression check

| Group | Rows | RESOLVED | NOT RESOLVED | PARTIAL / REGRESSED | UNCHANGED BY DECISION |
|---|---|---|---|---|---|
| ccd | 19 | 17 | 0 | 0 | 2 (cw-70, cw-141) |

Nothing regressed. The 77 older carried rows (rounds 1–8) were **not** re-walked one by one this time.

## Part 2 — findings (quotes checked in the dump and data; school pages read in Claude in Chrome 2027-01-02)

| ID | School | Section | Value A | Value B | Cat | Evidence | Proposed change |
|---|---|---|---|---|---|---|---|
| CCD-AA1 | Country Day | Financial Aid, tuition notes vs School at a Glance | "An international-student rate — 14% of students are international" (L3869; `financialAidReports.ts` L219) | "International students · 16% · From the school’s 2026–27 profile." (L64–66; `schoolGlance/charlotte-country-day.ts` L143–145) | A | School Profile 2026-2027 record L119: "16%". The 14% is an older figure (Redesign Research 2026 L853) | "An international-student rate — 16% of students are international, per the 2026–27 profile" |
| CCD-AA2 | Country Day | College Support, The Transcript Colleges See vs Course Offerings | "The ceiling is AP or IB HL across Chinese, French, Spanish and Latin." (L2477; `collegeSupportPrograms/charlotte-country-day.ts` L591) | Chinese has one row above Honors, "IB Chinese" (L627), with no AP and no HL | A | 2026–27 Curriculum Guide record L4720–4735: Chinese SL and HL "(not available)", ab initio only, after Honors Chinese III. Latin, French and Spanish each have HL. Profile record L183 lists AP French, Spanish and Latin, and "IB Chinese" with no level | "The ceiling is AP or IB HL in French, Spanish and Latin. In Chinese it is IB Chinese, at the IB’s beginner level (ab initio)." Keep the rest |
| CCD-AA4 | Country Day | College Support vs School at a Glance vs Summer | "Weddington Farm — a 330-acre living classroom" (L2546; `collegeSupportPrograms` L809) | "Our Farm, a 330-acre outdoor learning lab near Weddington" (L60; `schoolGlance` L133); "the school’s farm in Waxhaw", "at Our Farm, Waxhaw" (L3679, L3727; `summer` L1261, L1419) | C | One farm. The school uses both names, and both places: farm page "Nestled in Weddington, NC"; summer page "1509 Crane Road in Waxhaw, NC" | Name it once with both: "Our Farm (also called Weddington Farm)" in College Support and Glance, with its Waxhaw address beside "near Weddington" in Glance |
| CCD-AA5 | Country Day | Sports, Sports Offered footnote vs School at a Glance | "Country Day runs two campuses: Cannon … and Bissell …" (L1507; `sportsPrograms` L82) | "Our Farm … is the third campus." (L60) | C (low) | Campuses page prints both: "two campuses located four miles apart" and "Our three campuses" | "Country Day’s teams are based on two campuses: …" |
| CCD-AA6 | Country Day | Sports, Facilities & Athlete Care (one card) | "5 named" trainers (L1891; `sportsPrograms` L557) + "2 full-time coaches" (L1895; L573) = 7 | "6 performance and sports-medicine specialists overall" (L1895) | A | Live today: athletics page "6 Performance and Sports Medicine specialists"; sports-medicine page "Five full-time athletic trainers" with five names; athletics directory and sports-performance page name one performance staff member, the Director of Sports Performance. 5 + 1 = 6. "2 full-time coaches" is from the June 2026 PDF and on none of these pages | "A Director of Sports Performance, with dedicated centers in both Harris Performance Gym and Bruton Smith. The school counts 6 performance and sports-medicine specialists in all." |
| CCD-AA7 (X1) | Country Day and 6 others | Sports, Wells Fargo Cup sport grid vs Winning Record | "**Highlighted:** sports where Charlotte Country Day won a state title or finished second." (L1527; `en.json` `sports.cup.sportsHint`, `sportsHintNchsaa`) | Boys Lacrosse "RUNNER-UP 19–3" (L1755–1760, L1777) is not highlighted | C, **CHROME** | The recorded list rule is "at least one title or at least two runner-up years" (Cup Standings record L95); one-time runners-up are left off on purpose (L97) | In both keys: "…sports where {{school}} won a state title, or finished second more than once." |
| CCD-AA8 | Country Day | College Support, the farm line | "a ten-mile trail system" (L2546; `collegeSupportPrograms` L809) | The school’s live farm page: "an eight-mile trail system" | B | 2026–27 profile PDF: "ten-mile". Farm page (live 2027-01-02): "eight-mile". 2024–25 profile: "eight-mile", so the page may be the older text | Decision below |
| PD-AA1 | Providence Day | Sports, Wells Fargo Cup sport grid vs Winning Record | Girls Basketball is not highlighted; no entry in `cup.pointSources` (`sportsPrograms/providence-day.ts` L99–105) | Winning Record: RUNNER-UP, NONE, RUNNER-UP, "Lost the '24 and '26 finals to Cannon" (L179–187) | A | NCISAA brackets (sport=23) re-opened: Cannon won both finals (62–51 in 2024), and Providence Day was the other finalist both years. Two runner-up years meet the list rule | Add `{ sport: 'basketball', gender: 'girls', season: 'winter', titleYears: [], runnerUpYears: [2024, 2026] }` and the row in its Cup Standings record |

**Tally:** A 4 (CCD 3, PD 1) · B 1 · C 3 · D 0. Total 8.

**Caused by the last round's own fixes:** none at Country Day (round 9 changed no Country Day value).
PD-AA1 follows from consistency5's PD-U2, which corrected the Winning Record row and not the Cup list.

### X rows

- **X1 (CCD-AA7).** One chrome sentence, every school with a highlighted list. One-time runners-up left off by
  the rule, each recorded in its school's Cup record: Country Day boys lacrosse 2026; Cannon girls track 2026;
  Carmel Christian girls soccer 2026; Charlotte Christian wrestling 2026; Charlotte Latin volleyball, field
  hockey and softball 2025; Covenant Day field hockey and football 2022 (outside its matrix). Charlotte Catholic
  reads the `sportsHintNchsaa` key. Fixing the sentence fixes all of them.

## Dropped

- **CCD-AA3** (agent's A, medium): "Mixed Choir in grades 7–8" vs the "Choir · Gr 5–8" course. Not a conflict.
  Both are live: the music page names "a mixed choir" for seventh and eighth grade, and the fifth- and
  sixth-grade curriculum pages have choir. consistency5 reached the same answer.

## Approvals

- **CHROME:** CCD-AA7, two keys in all ten catalogs. No UX-GATE item.

## Decisions for the user

1. **CCD-AA8:** eight miles or ten? The standing rule (a live page beats the school's own PDF) gives eight.
   The profile is the newer document, so the other choice is to drop the trail length.

## Rule candidates

- **Reverse R13.** Every sport with a STATE, or two or more RUNNER-UP cells, in a Winning Record matrix must be
  in that school's `cup.pointSources`. R13 checks only the other direction. It would have caught PD-AA1, which
  today is its one finding. It recurs at one school, not three, so it is below the usual bar; offered because it is cheap.

## Seen, not counted

- College Support L2475 says Physical Computational Biochemistry is "taken after AP". The guide (record
  L3100–3104) says "Organic Chemistry or previous **or concurrent**" AP or IB HL. No second card disagrees, so it
  is a source-accuracy fix, worth carrying in the same plan since CCD-AA2 edits the same list.
- Clubs "nearly 50" vs the profile's "50+": kept by plan `ccdprofile` D17.
- "9th Grade Seminar" vs "Freshman Seminar": the school uses both; not confirmed to be one course.

## Settled entries skipped

None was raised as a finding. None reopened.

## Settled candidates (R8)

- Charlotte Country Day `students`: gained 1745 (enrollment, Glance) and 56 (1945–48 school size, Glance history).

## Source-material files appended (uncommitted, under `## Method`)

- `source-material/sports/charlotte-country-day/Charlotte Country Day - Sports - Redesign Research 2026.md` (AA6)
- `source-material/school-at-a-glance/charlotte-country-day/Charlotte Country Day - School at a Glance - Official Site Research.md` (AA4, AA5, AA8)
- `source-material/the-arts/charlotte-country-day/CCD - The Arts - Arts Redesign Deep Research.md` (AA3, dropped)
- `source-material/sports/providence-day/Providence Day - Sports - Redesign Research 2026.md` (PD-AA1)
