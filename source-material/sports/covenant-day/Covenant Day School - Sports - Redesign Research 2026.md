# Covenant Day School — Sports — Redesign Research 2026

> **Provenance:** Compiled by Claude Code on 2026-08-15 as the working dossier
> behind the structured Sports cards (`src/data/sportsPrograms/covenant-day.ts`).
> All source URLs are in the per-subtopic files beside this one; this dossier holds
> the cross-cutting synthesis and the counting rules.

### The program in one paragraph

A CISAA/NCISAA 4A program of 18 teams with **82% student participation**, 26 state
championship appearances since 2006, a 2025-26 NCISAA softball state title (the
first team title since 2017), a boys soccer program that spent fall 2025 "ranked
first in the nation" during an 8-game unbeaten streak, and **175+ collegiate
athletes** all-time. The 2024-2026 college pipeline is 33 documented commitments —
9 Division I, 1 Power 4 (Emily Eaton, Louisville field hockey, ACC).

> **Superseded 2026-11-09 (pipeline counts):** the commit figures and the "4 recoverable"
> caveat below are replaced by the varsity-roster cross-reference — **35 committed, 10
> Division I, 1 Power 4**, and the Class of 2024 is complete as the school published it.
> See `Covenant Day School - Sports - College Commitments 2024-2026.md` and
> `Covenant Day School - Sports - Varsity Roster Cross-Reference 2026.md`.

### Counting rules used by the app

- **Teams = 18**, the school's own figure ("18 sports teams at the varsity, JV, and
  middle school levels"). MaxPreps' 21 varsity / 50 total counts gender splits and
  levels separately and is recorded as corroboration, not used.
- **Commit counts are distinct athletes, classes of 2024-2026**, from the school's
  six signing/commitment articles. P4 ⊆ D1. Documented minimums: the Class of
  2024's "6 sign NLI" article yields only 4 recoverable names, and Eaton/Marcus
  arrive via a separate D1 article.
- **Participation = 82%** (athletics page), a whole-school share.
- **State-championship appearances = 26** — the school's cumulative claim; the
  2025-26 softball title is the first *win* since 2017.

### Cross-checks performed

- HighSchoolOT's statewide 2025-26 NCISAA champions list confirms the softball
  title (4A) independently of the school's own wrap-up.
- Eaton's class year and enrollment verified against Louisville's roster and
  newcomer articles (started all 17 games in 2024; transferred to Virginia for
  fall 2026); Marcus verified against App State's roster and Phenom Hoops.
- The 2026 spring wrap's own tally ("Twelve student-athletes … including three
  Division 1 signings") matches the two class-of-2026 articles exactly (5 + 7,
  D1 = Neil, Welsh, Houseton).

### Gaps / unconfirmed

- Two names from the Class of 2024 spring signing article are unrecovered.
- Per-sport V/JV/MS level breakdowns are aggregate-only on the school's site.
- Full win-loss tables are not published by the school (MaxPreps holds them).
- The 2017 state title's sport is not named in the 2026 article that references it.

## Method

### Re-verification 2026-12-06 (plan consistency7, three-season win-% bars)

The user asked (2026-12-06) that every win-% bar cover at least the last three complete seasons, 2023–24 to 2025–26, with ties counted half. The school's own published season record wins where it has one; the school's athletics pages checked publish only the current schedule (or refused scripted and Chrome access), so the rest are MaxPreps (history pages by curl, HTTP 200; per-season schedule pages read in Claude in Chrome where the history table shows 0-0). Every MaxPreps season that overlaps a figure on the card matches it, with two exceptions found on the roster: Providence Day's 2024–25 boys basketball (24–7 on the card, 27-5 on MaxPreps; the bar keeps the card's cells) and Covenant Day's 2025–26 baseball (the school's 12–14, 13-15 on MaxPreps; the school's figure is used).

Sources: https://www.maxpreps.com/nc/matthews/covenant-day-lions/{softball,baseball}/history/; the school's 2026 Spring Sports Highlights (https://www.covenantday.org/athletics/lionsnews/lions-news-details/~board/lions-news/post/2026-spring-sports-highlights-1781042195259, read in Chrome) prints softball "a 23-6 season" ("10-1" in conference) and baseball 12-14; the school posted no spring highlights for 2024 or 2025.

- Softball 12-12 · 18-7-1 · 23-6 (school) = 53–25–1 (.677), overall rather than conference-only
- Baseball 14-13 · 18-7 · 12-14 (school; MaxPreps says 13-15) = 44–34 (.564)

### Re-verification 2026-12-07 (plan consistency8, implement)

The shared 2026-12-06 note above names one roster exception, Providence Day's 2024–25 boys
basketball ("24–7 on the card, 27-5 on MaxPreps; the bar keeps the card's cells"). That is
superseded. By the user's ruling of 2026-12-06 (plan consistency8, PD-X1), Providence Day's card
now reads 27–5 (MaxPreps), and its bar reads 75–21 (.781). The 24–7 is from Providence Day's
Win-Loss Records PDF, citing HighSchoolOT's 2025 bracket; the two sources disagree, and by the
user's ruling MaxPreps wins. Nothing on this school's card changes.
