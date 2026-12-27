# SouthLake Christian Academy — Branding — Brand Color and Badge

**Provenance:** Written by Claude on 2026-12-27 while building plan `add-southlake-christian`.
The colors were read that day in Claude in Chrome from the school's own site,
https://www.southlakechristian.org/ (13820 Hagers Ferry Road, Huntersville, NC 28078). The
site answers `curl` with a 403, so nothing here came from a scripted fetch.

### Brand colors, as the school's stylesheet declares them

| Role | Custom property | Hex |
|---|---|---|
| Primary, navy | `--primary-color` | #25205a |
| Secondary, gold | `--secondary-color` | #c2972f |
| Tertiary, red | `--tertiary-color` | #b61f26 |

The teams are the Eagles. The school describes its colors as navy and gold; the crest also
carries red. The app shows no school logo or crest, so no image was saved.

### Contrast and distinctness

Contrast ratios use the WCAG relative-luminance formula. Distances are straight-line distances
in RGB.

| Candidate | How derived | White-text contrast | Nearest other school colors |
|---|---|---|---|
| #25205a | the school's literal navy (hue 245°, saturation 48%, lightness 24%) | 14.66:1 | 23.7 units (#12294f), 25.1 (#13294b) |
| #2e2871 | same hue and saturation, lightness 30% | 12.66:1 | 31.2 units (#14396e) |
| #443ba6 | same hue and saturation, lightness 44% | 8.67:1 | 37.4 units (#2b458c), 39.4 (#1e40af) |
| #c2972f | the school's gold | 2.71:1 | not tested further |
| #b61f26 | the school's red | 6.54:1 | 26.8 units (#be123c) |

The literal navy is too close to two navies already in use. Darker steps along the same hue
never reach 35 units from every other school. Lighter, #443ba6 is the first step that does, and
it stays well above the 4.5:1 needed for white text. The gold fails white-text contrast and the
red is close to another school's red, so neither is the badge color. `src/data/brands.ts` uses
**#443ba6**. The School at a Glance section takes its two colors (`colors.brand`, `colors.gold`)
from the school's literal navy and gold.

### Badge initials

**SL.** No existing badge uses SL (in use: CA, CM, CH, CC, CD, CL, CV, DD, GD, HG, PD, TE, CP).
The school's own abbreviation is SLCA.

### City and homepage

| Slug | School | Street | City | State | ZIP |
|---|---|---|---|---|---|
| `southlake-christian` | SouthLake Christian Academy | 13820 Hagers Ferry Road | **Huntersville** | NC | 28078 |

Homepage root: https://www.southlakechristian.org/ (opened in Chrome 2026-12-27; no redirect off
the host). A bare `curl` gets HTTP 403 from this site while it is up.

### Welcome video

The user chose the school's homepage video on 2026-12-27. It is a file on the school's own
Finalsite host:
https://resources.finalsite.net/videos/t_video_mp4_480/v1778782017/southlake/sr1hal8a4jb4tvglffw7/Timeline1.mp4
(1:40; loads paused at 0:00 with controls inside the page's iframe, tested in Chrome
2026-12-27). It streams from the school's server and is not copied into the repo. If the school
replaces the file the frame goes blank.

## Method

- Identity check: only `southlakechristian.org` was used. `southlakechristianacademy.org` and
  results for Southlake, Texas are other places.
- The other schools' colors compared against are the `color` values in `src/data/brands.ts` on
  2026-12-27.

**Source URLs**
- Homepage and stylesheet custom properties — https://www.southlakechristian.org/
- Address — https://www.southlakechristian.org/admissions/visit ("13820 Hagers Ferry Rd, Huntersville, NC 28078")
