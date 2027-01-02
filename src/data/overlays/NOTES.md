# Translation notes

Written as each stage goes, for the end-of-rollout review (see
`.claude/docs/prose-translation-es.md`). The point is to hand a reviewer a list of
known soft spots rather than an undifferentiated wall of text — **these are the
places to look first.**

Conventions that apply to every stage, then per-stage notes.

---

## Standing conventions (Spanish)

**Proper nouns stay English.** School names, division names (`Upper School`,
`Middle School`, `Lower School`), program names (`Winterim`, `Knights Serve`,
`Freedom School`), society names (`Cum Laude Society`, `Tri-M`), organisation
names (`Habitat for Humanity`, `Special Olympics`) and job titles as published
(`Assistant Head of School for EIB`). These are what a parent will see on the
school's own site and hear on a tour; translating them would make the research
harder to act on, not easier.

**Direct quotations stay in English, inside their original quotation marks.** The
research quotes school marketing copy deliberately — often to show exactly what a
school does and does not claim. Translating a quotation would misrepresent it as
something the school said in Spanish. Surrounding prose is translated; the quoted
span is not.

**Figures are never re-typed — including their separators.** A figure is copied
**char-for-char** from its English source: `20,642` stays `20,642`, `3.6 GPA`
stays `3.6`. Currency is handled at render time by `localizeMoneyText()`, never
here.

> **Corrected 2026-08-18.** This paragraph previously instructed the opposite —
> that Spanish decimal and thousands conventions applied to numbers written out
> in prose (`20,642` → `20.642`, `3.6` → `3,6`). That is now a defect:
> `scripts/check_sep_drift.mjs` (`npm run check:sepdrift`) requires every
> separator-bearing numeric token in a `t` field to appear verbatim in its
> English `text`, because a parent matches these figures against the school's
> own page. The rule postdates this note, and the ~178 drifted `es` tokens the
> checker still reports on `main` were written under the old guidance — they are
> a known open defect, not a licence to add more. Do not re-localize a separator
> inside a data string; the render layer owns presentation.

**Hedges are preserved literally.** This is the highest-risk part of the
translation and the reason the whole corpus wants review. Where the English says
*"encouraged, not required"*, *"school-reported"*, *"no methodology published"*,
*"we show the current published figure"* — the Spanish must carry the same
qualification with the same force. A hedge softened in translation turns a caveat
into a claim.

---

## Stage 1 — Student Clubs (493 strings, 7,044 words)

Landed 2026-07-27. Full coverage: 577/577 field sites across FIVE cards.

Student Clubs renders five cards from three modules: `clubsPrograms/<slug>.ts`
(affinity, service, honor societies) plus `clubClusters.ts` and
`clubCatalog.ts`. The first extraction pass only walked `clubsPrograms`, so two
cards shipped English. Their prose is now extracted under the `clusters.` and
`catalog.` path prefixes of the same overlay file.

### Terminology choices worth a second opinion

| English | Spanish used | Note |
|---|---|---|
| affinity group | grupo de afinidad | Standard in US-Hispanic school contexts; a Spain-Spanish reader may find it opaque. |
| honor society | sociedad de honor | Kept literal. No true equivalent institution exists in Spanish-speaking systems. |
| service hours | horas de servicio | Literal. "Horas de voluntariado" would be more natural but changes the meaning — these are school-tracked hours, not volunteering per se. |
| juniors / seniors | penúltimo curso / último curso | Avoided "júnior/sénior", which do not map. Verbose but unambiguous. |
| Upper / Middle / Lower School | left in English | Division names, per the standing convention. |
| GPA | promedio | `3.6 cumulative GPA` → `3,6 de promedio acumulado`. |
| practicum | practicum | Left as-is; used in Spanish academic contexts. |
| club | club | Standard loanword in Spanish. |
| esports | deportes electrónicos | Spelled out; "esports" also circulates. |
| flagship | emblemático / co-emblema | Avoided "buque insignia", too nautical for a school. |
| Named minimum | Mínimo con nombre propio | A hedge: the list is a floor, not a total. Verify the force carries. |
| externship | externship | No clean equivalent; the surrounding sentence explains it. |
| prefect | prefecto | Literal; the list of nine prefect roles stays English as published titles. |

### Specific soft spots

1. **`charlotte-latin:service.headline`** — "Service is deliberately *not*
   required" carries emphasis that Spanish word order handles differently. Used
   *"El servicio deliberadamente no es obligatorio"*. Check the emphasis lands.

2. **`charlotte-christian:service.programs[1].detail`** — the English ends *"Note
   the verb is encouraged, not required."* This is a hedge about a specific English
   word inside a quotation that stays English. Rendered as *"Nótese que el verbo es
   se anima, no se exige."* The referent is a bit awkward across languages; worth
   a look.

3. **`cannon:service.programs[0].detail`** and **`cannon:honors.flags[0].text`** —
   long block quotations left entirely in English per convention. A reader may
   expect *something* in Spanish here. This is deliberate, not an omission.

4. **`providence-day:service.programs[2].detail`** — the IDEALS acronym is
   expanded in English (International, Democracy, Environmental stewardship,
   Adventure, Leadership, Service). Translated the expansion but kept the English
   words in parentheses where the acronym letter depends on them. Clunky; a
   reviewer may prefer leaving the whole expansion English.

5. **`charlotte-country-day:affinity.flags[0].text`** — a count-discrepancy flag
   with four different numbers from three pages. Dense in English and denser in
   Spanish. Accuracy of each number should be checked against the English.

6. **"first in the country"** claims (`providence-day:service.headline`,
   `charlotte-latin:service.programs[1].detail`,
   `davidson-day:service.headline`) — rendered as *"el primer colegio independiente
   del país"* / *"el primer instituto de secundaria"*. "Del país" means the US;
   confirm that reads unambiguously to a reader outside it.

7. **`MOSAIC` acronym expansion** (`charlotte-country-day:affinity.strips[0].text`)
   — left English, since the letters only work in English.

8. **Six strings are intentionally identical to the English** — `Middle School`,
   `Lower School`, `Academic Conservatory Program`, `Seal of Biliteracy`,
   `Promoting Respect, Inclusion and Safety for Sexual Minorities`,
   `· Upper School`. These are proper nouns, not untranslated leftovers.

---

## Stage 2 — The Arts (553 strings, 12,843 words)

Landed 2026-07-27. Full coverage: 587/587 field sites. Nearly 3× Stage 1.

### Terminology choices worth a second opinion

| English | Spanish used | Note |
|---|---|---|
| Blumey Awards | left English | Proper noun — a named regional award. Category names ARE translated (*Mejor Actriz*), since those describe what was won. |
| finalist placement | puesto de finalista | A hedge the research leans on hard: PD claims "26 Blumey Awards" but only one is a win. The distinction must survive. |
| one-act (NCTC) | pieza breve | Standard theatrical term in Spanish. |
| stagecraft / tech theatre | tramoya / teatro técnico | "Tramoya" is the trade term; "teatro técnico" mirrors the course names. |
| wet darkroom | cuarto oscuro húmedo | Literal. "Húmedo" is the term of art for chemical processing. |
| thrust stage | escenario de proscenio invertido | Verbose but standard; no short Spanish equivalent. |
| choice-based (TAB) | por elección | TAB left as the acronym, expanded once. |
| honors ladder | escalera de honores | Consistent with Stage 1's "sociedad de honor". |
| Upper/Middle/Lower School | left English | Division names, per the standing convention. |
| square footage | converted to m² | **The only figures converted anywhere.** 45,730 sq ft → 4.248 m². Reconsider: this breaks the "never re-type a figure" rule. |

### Specific soft spots

1. **Square-footage conversion.** `45,730 sq ft` → `4.248 m²` and `20,500–20,800 sq ft`
   → `1.900–1.930 m²`. Every other figure in this corpus is left as authored. A
   reviewer should decide whether to convert or keep imperial — I converted because a
   Spanish reader cannot picture square feet, but it is inconsistent with the standing
   rule and the number is now *derived* rather than transcribed.

2. **Award category names.** *Best Actress* → *Mejor Actriz*, *Best Featured
   Performer* → *Mejor Intérprete Destacado/a*. Gendered in Spanish where English is
   neutral, so the translation picks a gender per named recipient. Check the
   agreements against each name.

3. **`providence-day:theatre.honestContext`** — the load-bearing hedge of the whole
   card: the school claims 26 awards, exactly one is verifiable. Rendered as *"suma
   nominaciones y puestos de finalista junto con los premios"*. This must not soften.

4. **"FINALIST — not nominee"** (`charlotte-christian:theatre.ledger`) — the English
   uses caps for emphasis on a distinction that carries the whole claim. Kept as
   *"FINALISTA — no nominada"*.

5. **`charlotte-latin:visual.honestContext`** — a methodology caveat about reading
   award levels out of image filenames. Long, technical, and the kind of hedge that
   degrades easily. Worth a careful read.

6. **Recorder Karate** (`charlotte-country-day:ladder`) — a program name left English
   inside a translated sentence; reads oddly but it is what a parent will see.

7. **Play and musical titles stay English** throughout (*The Crucible*, *Into the
   Woods*, *Enrique V* is the exception — Shakespeare has established Spanish titles,
   so *Henry V* → *Enrique V* and *Julius Caesar* → *Julio César*). That inconsistency
   is deliberate but arguable.

---

## Stage 3 — Sports (636 strings, 9,749 words)

Landed 2026-07-27. Full coverage: 888/888 field sites — the most of any topic.

**Print-outs caught six misclassified fields across two passes.** `since` was
skipped as a "numeral / short date" and `tag` as a "short badge code"; both are
actually phrases — `since 2002`, `long-tenured`, `15+ years`, `2 OF 3 YRS`,
`meet-scored`, `Statewide, 1 per sport`. A second print then caught `meta` ("built 2012–13", "53,000 sq ft, 2001",
"renamed 2025"), `date` ("May 2023", "July 1, 2025") and season names — all
phrases with figures embedded rather than bare codes.

`value` needed splitting by path rather than a blanket rule: the stat strips carry
bare figures ("27", "66") that must never be re-typed, while the coaching and
national cards use short phrases ("24 yrs", "HOF", "5 straight"). Season names are
likewise resolved at `offered.seasons[].name` only, so the sport names beneath them
stay English.

719 -> 888 field sites across the two corrections. Figures inside every translated
phrase are preserved; only the surrounding words move.

### Terminology choices worth a second opinion

| English | Spanish used | Note |
|---|---|---|
| varsity / JV | varsity / JV | Left English. No Spanish equivalent, and a parent hears these words on a tour. |
| commit / commitment | compromiso | Consistent throughout; "el estudiante se compromete". |
| Division I, Power 4 | División I, Power 4 | Division translated, Power 4 left — it is a named conference grouping. |
| NCISAA / NCHSAA / CISAA | left English | Association acronyms, expanded once each. |
| state title | título estatal | Literal. NCISAA is a private-school association, which the prose says explicitly. |
| athletic trainer | fisioterapeuta deportivo | Closest functional equivalent; the US "athletic trainer" role has no exact Spanish analogue. |
| strength & conditioning | fuerza y acondicionamiento | Standard in Spanish sports contexts. |
| Class of '19 | promoción de ’19 | Consistent with Stage 1's "penúltimo curso" handling. |
| sack, touchdown, quarterback | left English | American-football terms with no Spanish currency. |
| NIL | NIL | Left as the acronym; explained by surrounding prose. |
| pounds (wrestling weights) | converted to kg | 150 lbs → 68 kg. See soft spot 1. |
| square feet | converted to m² | Same as Stage 2. See soft spot 1. |

### Specific soft spots

1. **Unit conversions are now in two stages and want a single ruling.** Stage 2
   converted square footage; Stage 3 converts both square footage *and* wrestling
   weight classes (150 lbs → 68 kg, 175 lbs → 79 kg) and heights (6'3" → 1,90 m).
   These are **derived numbers, not transcribed ones** — the standing rule says never
   re-type a figure. A reviewer should decide once, for the whole corpus: convert
   imperial units, or keep them as published. I converted because a Spanish reader
   cannot picture feet or pounds, but I am not confident it is right.

2. **`providence-day:pipeline.funnelNote`** — the "floor, not a ceiling" hedge, plus
   the distinction between an *offer* and a *commitment* (one recruit can hold eight
   offers and make one commitment). Both carry the card. Rendered as *"un suelo, no un
   techo"*.

3. **`cannon:pipeline.rosterNote`** — *"This is the most honest number available, not
   a census"*, explaining that the school's site renders client-side with no indexable
   text. A methodology caveat about **why** the number is incomplete; easy to flatten
   into a plain disclaimer.

4. **`davidson-day:record.headline`** — *"This is a program in visible decline."* A
   blunt editorial judgment about a real school. Rendered as *"Es un programa en
   declive visible."* Same force, no hedging added.

5. **Win–loss records and scores are never re-typed** — `12–1`, `42–39`, `69–59`,
   `23–7` all stay exactly as authored. Only surrounding prose is translated.

6. **`charlotte-christian:pipeline.rankedRecruits`** — the Stephen Curry counter-example
   (no major-conference offer, 31 point guards ranked ahead of him). The *inverse*
   framing is the point; check it survives.

---

## Stage 4 — After School (657 strings, 9,550 words)

Landed 2026-07-27. Full coverage: 779/779 field sites.

**First stage where the skip audit ran BEFORE translating** rather than after a
print-out caught something. It paid for itself immediately, flagging two
misclassifications that would otherwise have shipped English inside Spanish cards:

- `dayInside.rhythm[].name` — classified as a proper noun, actually phrases:
  *"Collected at the door"*, *"Walked over"*, *"Independent"*,
  *"Snack → class → dismissal"*.
- `cost.fees[].value` — classified as a numeric figure, actually mixed:
  *"$80 / student"*, *"not published"*, *"none published"*, *"waived"*,
  *"25% off lowest rate"*, *"23 Sep & 20 Jan"*.

Both resolved with path overrides in `scripts/i18n_fields.mjs` rather than blanket
rules, so the bare figures elsewhere (`$50`, `$80`, `$19 / hr`) still skip. This is
the same shape as Stage 3's `value` split: the leaf name is right in one location
and wrong in another, and only the path can tell them apart.

### Terminology choices worth a second opinion

| English | Spanish used | Note |
|---|---|---|
| drop-in | acceso libre | Used throughout for the no-contract model. "Sin cita previa" was rejected as clinical; "drop-in" recurs constantly here and wants one stable rendering. |
| Extended Day / Hawks' Club / Clubhouse / Bridge Care / Beyond the Bell / ASP | left English | Program proper nouns, per the standing convention. |
| after-school care | cuidado extraescolar | Standard. "Programa extraescolar" used where the sense is the program rather than the supervision. |
| enrichment (class/catalog) | enriquecimiento | Literal. A calque, but it is the term US-Hispanic school communications use. |
| carpool | carpool | Left English — it names a specific, signposted physical procedure at these schools. |
| snack | merienda | Consistent throughout. |
| late pickup fee | cuota / penalización por recogida tardía | "Penalización" where the English frames it as punitive ("steep", "punitive"), "cuota" where neutral. |
| staff-to-child ratio | proporción de personal por niño | Verbose but unambiguous; "ratio" alone reads as jargon. |
| teacher workday | día de trabajo docente | Literal — no Spanish-system equivalent exists. |
| homework block | bloque de tareas | "Deberes" is Spain-Spanish; "tareas" is the US-Hispanic default. |
| tier (pricing) | tramo | Consistent across all six schools' rate cards. |
| JK / TK / JrK / TT | left English | Grade-level codes as published, like `LS` / `MS` / `US`. |
| cohort-differentiated | diferenciado por cohortes | Literal; the quotation that supports it stays English. |

### Specific soft spots

1. **Time-of-day formatting was left US-style throughout** — `3:00 p.m.`,
   `2:55`, `1:30–4:30`. Spanish convention would be 24-hour (`15:00`), but these
   are figures a parent matches against the school's own published bell schedule
   and rate card, so re-typing them risks exactly the drift the standing figures
   rule exists to prevent. Consistent with treating tuition the same way. **Worth
   a ruling alongside the unit-conversion question from Stage 3** — both are the
   same underlying question about derived vs transcribed numbers.

2. **No unit conversions were needed in this stage**, so the Stage 3 imperial-units
   question is still open and still unanswered. Nothing here forces it.

3. **`charlotte-latin:cost.cliffNote` and the `providence-day` gap flag** — both
   turn on a specific number of minutes (85 minutes, ten minutes) being paid for
   or unexplained. The arithmetic carries the point; check the minutes survived.

4. **`charlotte-latin:cost.anomalyNote`** (string 184) — the densest paragraph in
   the stage: four dollar figures, a linear-pricing argument, and a hedge that
   ends *"which favours 'real'"*. It concludes the published number is probably
   correct rather than a typo — a genuinely load-bearing qualification that is
   easy to flatten into "this is an error".

5. **`charlotte-christian` rate-increase percentages** (strings 315, 353) — five
   percentages in one sentence (+32/52/48/37/35%). Per the whole-number-percent
   convention these stay as authored; verify none drifted in translation.

6. **`davidson-day` is almost entirely hedges.** Nearly every string qualifies an
   archived 2020 source against a live 2026 site — *"unconfirmed for 2026-27"*,
   *"from the 2020 capture"*, *"six years old"*, *"none of it is confirmed"*.
   This school's card is the highest-risk in the stage: soften one hedge and
   six-year-old data reads as current. The `15:1` ratio quotation is the sharpest
   case — the school's own self-criticism, left English inside Spanish prose.

7. **`cannon:cost.staleFlag`** (strings 520–521) — the flag label is the single
   word *"stale"*, rendered *"desactualizado"*. A one-word flag carrying a
   year-out-of-date warning; check it reads as strongly in Spanish.

8. **Long block quotations left entirely English** — strings 208, 340, 453, 534,
   631. Each is a school's own marketing copy quoted deliberately, sometimes to
   show precisely what the school does and does not claim. Per convention these
   are not translated; a reader may expect Spanish here. Deliberate, not an
   omission.

9. **Enrichment class *descriptions* are translated; class *names* are not** —
   the names live in a skipped field as published (`Chess`, `Mad Science`,
   `Beyond the Bell` classes with named providers). Provider names inside the
   translated descriptions also stay English ([name withheld], `Carolina Soccer
   Factory`, `Le Petit Ballet Co.`). Intentional, and worth confirming it reads
   as deliberate rather than half-finished.

---

## Stage 5 — College Support (902 strings, 17,492 words)

Landed 2026-07-27. Full coverage: 1089/1089 field sites. **The largest and
highest-stakes stage** — admissions outcomes, acceptance lists, counselor
ratios, and a very high density of hedges about conflicting figures.

The skip audit ran first and caught the same shape Stage 3 hit: `value` is a
bare figure in `outcomes.stats` but a phrase in the counseling and transcript
strips — `"No rank"`, `"Not published"`, `"Quintiles"`, `"9th grade"`,
`"0.5 credit"`, `"18+ yrs"`, `"25 AP + IB"`. Split by path, so the phrases
translate and the numerals round-trip untouched.

### Terminology choices worth a second opinion

| English | Spanish used | Note |
|---|---|---|
| School Profile / Academic Profile | left English (`el profile`) | A specific named document every admissions office reads. Translating it would break the link to what a family actually requests by name. |
| acceptance list vs matriculation list | lista de admisiones / lista de matriculaciones | **The single most load-bearing distinction in this stage.** Nearly every school's caveat turns on it. Kept rigidly consistent. |
| enrolled / matriculated | matriculado | One verb for both, since Spanish does not carry the distinction and the English uses them interchangeably here. |
| Class of 2025 | promoción de 2025 | Consistent throughout. |
| seniors / juniors | alumnos de último curso / de tercer curso | Verbose but unambiguous, per Stage 1. |
| 9th grade | noveno grado | Numerals spelled out where English did, e.g. `9th grade` → `noveno grado`. |
| quintile table | tabla de quintiles | Literal; the mechanism is explained in surrounding prose. |
| weighted / unweighted GPA | promedio ponderado / sin ponderar | Standard. |
| quality point | punto de calidad | Literal calque; no Spanish equivalent exists. |
| most rigorous | left English in quotes | It is the Common App's term of art, quoted as such. |
| test-optional | test-optional | Left English — a named US admissions policy with no Spanish equivalent. |
| merit scholarship / merit aid | beca por méritos / ayuda por méritos | Distinguished from need-based aid, which the Financial Aid stage will cover. |
| Commended / Semifinalist / Finalist | con mención / semifinalista / finalista | National Merit tiers; the program name stays English. |
| learning specialist | especialista en aprendizaje | Literal. |
| 504 plan, IEP | left English | Named US legal instruments. |
| HBCU | HBCU | Acronym kept; surrounding prose explains it. |
| rep visits | visitas de representantes | "Representantes universitarios" on first use per card. |
| spike (admissions) | perfil destacado | No Spanish equivalent for this admissions-jargon sense. Verify it reads naturally. |

### Specific soft spots

1. **Currency was normalised late.** Four strings originally rendered `$23
   million` as `23 millones de dólares`. Corrected to `$23 millones` so
   `localizeMoneyText()` still owns presentation and the figure round-trips like
   every other. Worth confirming none was missed.

2. **`charlotte-latin:transcript.flags[2].text`** — the unremoved internal
   editorial note in Latin's live PDF (*"We'll need to somehow check to make
   sure all these students are still here, yes?"*). Quotation left English per
   convention; the surrounding judgment ("a proofreading lapse in the one
   document every admissions office reads") is translated. The English quote
   inside Spanish prose is deliberate.

3. **Every school's `outcomes.caveat`** is the highest-risk string in its card —
   each explains that an acceptance list is *not* a matriculation list, in
   different words, with different asterisk semantics. Softening any of them
   turns a caveat into a claim about where students actually go. Read all six
   together and check they carry equal force.

4. **`cannon:outcomes.scholarshipsNote`** — draws a hard line between college
   merit money and the school's own inbound tuition assistance ("the two must
   not be conflated"). The distinction is the whole point of the note.

5. **`charlotte-country-day:outcomes.tierNote`** — states that no Class of 2026
   student enrolled at an Ivy, then immediately says the prior class enrolled at
   five, and calls it "a real year-over-year swing rather than a data artefact".
   Both halves must survive.

6. **`cannon:transcript.flags[0].text`** — AP exams are OPTIONAL at Cannon, so
   its 92% is "not directly comparable" with schools that mandate them. That
   single comparability hedge is what stops a reader ranking six schools on one
   number. Also `charlotte-christian` and `charlotte-latin` state the opposite
   (mandatory) — the contrast must stay legible across cards.

7. **Ratio strings** (`~36:1`, `~1:99`, `~1:28`) — several are explicitly
   *derived by the researcher*, not published, and several note that the honest
   measure is the all-grades figure rather than the senior-only one. Latin,
   Christian, Country Day, Cannon and Davidson Day each carry a version of this.
   The word "derivado" must not drop.

8. **`davidson-day:transcript.flags[1].text`** — *"Unpublished is not the same
   as zero"* about National Merit. A precise epistemic distinction rendered as
   *"No publicado no equivale a cero"*. Check the force.

9. **Decimal separators** — GPA figures are Spanish-style (`4,467`, `3,891`) per
   the standing convention, while SAT/ACT scores stay bare (`1445`, `31`). Both
   appear in the same sentence in several quintile notes, which looks
   inconsistent but is correct: one is a decimal, the other is not.

### Stage 5 — post-print-out corrections

A print-out of Providence Day / College Support caught four leaks the checks
missed. Recorded because each is a distinct shape:

1. **`sourceLabel()` matched only the American spelling.** The Arts and After
   School say "Verdict synthesized"; College Support says **"synthesised"**.
   The Stage 4 fix therefore covered two topics and silently skipped the third.
   Now matched with `/synthesi[sz]ed/`. A one-character difference between data
   files defeated a helper written specifically to catch that string.

2. **`PERCENTILE_COLS`** — the SAT/ACT table headers (`10th 25th 50th 75th 90th
   Mean`) were a module constant, the same shape as After School's `FLAG_LABEL`.
   Now `tables.pct*` / `tables.mean`.

3. **`{shown.length} shown`** on the acceptance-list filter — interpolated JSX,
   the shape that hid After School's class count.

4. **`outcomes.stats[].value` was misclassified.** It was left as a skip on the
   reading that it held only bare figures — but it also holds **`8 of 8`,
   `5 of 8`, `3 of 8`, `63 of 64`**, where "of" is a real English word. The skip
   audit passed it because those values are mostly digits. Reclassified as
   prose; the currency and percentage values beside them round-trip unchanged.
   Coverage 1089 -> 1113 field sites.

5. **`outcomes.buckets[].tier` was misclassified**, found in the same print-out
   round. Skipped as "proper noun", and three of its five values are —
   `Ivy League`, `Power Four`, `“Ivy Plus”`. But two are descriptive phrases:
   **`Top-75 National Universities`** and **`Top-75 Liberal Arts`**. Now prose;
   the proper nouns round-trip identical. Coverage 1113 -> 1143.

   This is the third field in this topic with the same shape — a classification
   right for most of its values and wrong for a few. `value`, `tier`, and
   `outcomes.stats[].value` all needed splitting. **A leaf name describes a
   field's typical value, not all of them**, and the audit's heuristics judge
   the typical case.

The pattern across stages 4 and 5 is now unambiguous: **the checks catch data
problems, and the print-outs catch component problems.** Three of these four
were English living in a component or constant the overlay layer cannot reach.

---

## Stage 6 — Course Offerings (1,848 strings, 16,054 words)

Landed 2026-07-27. Full coverage: 2956/2956 field sites — by far the most field
sites of any stage, because course titles and tags repeat across six schools.

**Both Stage 5 lessons were applied BEFORE translating**, and both paid off:

1. **Read the component first.** `CourseOfferings.tsx` had four hardcoded
   strings, two of them **aria-labels** — screen-reader text that no print-out
   can ever reveal. That check found something the review process structurally
   cannot.

2. **Enumerate a field's values; don't read its leaf name.** `tag` has 70
   distinct values: 32 grade codes (`Gr 9–12`, `TK–Gr 5`) and **38 real words** —
   `Required`, `Elective`, `Semester`, `Fall`, `Audition`, `Pass/Fail`, `Weekly`,
   `Zero Hour`. Classifying by the codes would have shipped all 38 in English.

The residual detector then caught the biggest gap: `description`, `teaser` and
`notPublished` were unclassified, so the first extraction silently dropped 948
strings and 13k words. **Classifying them also raised The Arts from 641 to 659
field sites** — `teaser` had been missing there too, unnoticed since Stage 2.

### Course-title policy (project owner's decision)

Translate plain descriptive titles; keep anything a family must match against
the school's own published catalog. 378 titles kept as published:

- **AP / IB course names** — formally registered with the College Board and IBO
- **Level-numbered sequences** — `English 6`, `Algebra I`, `Latin III`
- **Branded names** — `Tech Tank`, `IDEAS@PDS`, `Learning Loft`, `ThinkTank`

Descriptive titles translate: `Music` → `Música`, `The Amazing Human Body` →
`El asombroso cuerpo humano`, `Contemporary Global Issues` → `Cuestiones
globales contemporáneas`.

### Terminology choices worth a second opinion

| English | Spanish used | Note |
|---|---|---|
| Honors (as a tag/suffix) | Honors | Left English. It is a formal course-level designation that appears on the transcript, like AP. |
| Semester / Year (tag) | Semestral / Anual | Adjectival, matching how the tag reads beside a title. |
| Pass/Fail | Apto/no apto | Standard Spanish academic phrasing. |
| Zero Hour | Hora cero | Literal; the surrounding description explains the 7 a.m. slot. |
| Language Arts | Lengua y literatura | The US subject name has no direct equivalent. |
| Social Studies | Ciencias sociales | Standard. |
| Advanced Topics (Cannon) | left English | A school-designed course tier, like AP — `AT` is its transcript tag. |
| Signature Learning Experience | left English | Cannon's own named capstone mechanism. |
| Winterim / Senior Externship | left English | Named programs. |
| Bible / Biblical Studies | left English | Charlotte Christian's department name as published. |
| study skills | técnicas de estudio | Literal. |
| makerspace | makerspace | The loanword is standard in Spanish ed-tech contexts. |

### Specific soft spots

1. **Departments named after school brands** — `IDEAS@PDS`, `iKNIGHTS`,
   `Knights Knews`, `MidKnight Knews`, `UKnight Worship` — kept English. Several
   are puns on the school mascot that do not survive translation at all.

2. **`charlotte-latin` Upper School descriptions are researcher-written**, not
   school copy: Latin publishes titles without descriptions, so every one reads
   "The junior-year survey of American literature." They are uniform by
   construction, and the Spanish is uniform to match. Check that reads as
   deliberate.

3. **Prerequisite grade thresholds** (`requires 90 in Algebra I`, `87 in Honors
   Precalculus`) — these are US percentage grades, not Spanish 1–10 marks.
   Left as figures per the standing rule, but a Spanish reader may misread `90`
   as a scale they know. Worth a reviewer's judgment.

4. **`Age 2 – Grade 4`** → `2 años – Grado 4`. The only `grades` value where the
   English word is an age rather than a grade band.

5. **Reading-list titles stay English** (`The Great Gatsby`, `Of Mice and Men`,
   `Beowulf`) — a student reads them in English here. But four canonical works
   were given their standard Spanish titles where the Spanish name is the one a
   Hispanophone reader knows: `1984`, `El extranjero`, `El gran Gatsby`,
   `Frankenstein`. That inconsistency is deliberate but debatable.

### Stage 6 — post-print-out corrections

The print-out caught two leaks in the very component I had read first, plus one
infrastructure bug the print-out could not have shown:

1. **`All` on the department tabs** — the word sits alone on its own JSX line,
   so the grep that found the other four strings (which matched `>text<` on one
   line) walked straight past it.

2. **`16 courses — scroll for full list`** — built from **template literals**
   (`` `${total} ${total === 1 ? 'course' : 'courses'}` ``), not a quoted
   phrase, so no string-literal search could see it. Now uses i18next `count`.

   Both are a lesson about the *method*, not the field: reading a component is
   only as good as the pattern used to read it. A literal-string grep misses
   bare identifiers and composed strings.

3. **`import.meta.glob` at module scope broke the build-time checkers.**
   Course Offerings is one module behind an accessor, so `check_translations.mjs`
   imports it directly — and plain Node cannot parse `import.meta.glob`. The
   checker reported **`0/0 field sites` for a fully-translated topic**, which is
   the Stage 1 failure exactly: a silent `catch` turning a real error into an
   apparently-empty topic.

   Fixed twice over: the glob is now deferred inside a function (still a
   build-time transform, so runtime behaviour is identical), and **both**
   `check_translations.mjs` and `i18n_extract.mjs` now log and set `exitCode = 2`
   when an ACCESSOR topic fails to import instead of silently returning
   `undefined`.

---

## Stage 7 — Financial Aid deep-dive report (571 strings, 9,630 words)

Landed 2026-07-28. Full coverage: 716/719 field sites (the 3 shortfall is one
empty source string occurring at three paths — it correctly stays empty).

**The most money-dense and most hedge-dense corpus in the rollout.** Nearly
every figure carries a caveat about its year, its units, or its accounting
basis. A figure-integrity pass over all 571 strings found exactly one flag,
which was a false positive (`2–4.5%` → `entre un 2% y un 4,5%`, same values,
more explicit phrasing).

Reading the component on the RENDER PATH rather than grepping it found six
hardcoded strings a literal search could not see:

- the chart legend `prior year` / `current` as **bare JSX text**
- `SOURCE` as a **default parameter value**
- `SECTION nn` and `Qn` built from **template literals**
- the meters caption as a **wrapped multi-line paragraph**

Enumerating values before classifying caught three mixed fields — `when`
(`15 Jan` but also `Every year`, `Not published`), `gift` (`$220K` but also
`Early Ed`, `Lower`, `Acclaim`), `figure` (`10×` but also `2 wk` and `—`).
The residual detector then found 13 unclassified paths including the **49
parent-facing questions** that are the entire point of the last section.

### Terminology choices worth a second opinion

| English | Spanish used | Note |
|---|---|---|
| need-based aid | ayuda por necesidad | Consistent throughout; the distinction from merit money carries the whole report. |
| merit scholarship | beca por méritos | Kept distinct from `ayuda`, since several schools state they offer one and not the other. |
| need-blind / need-aware | left English | Named US admissions terms. One school uses `need-blind` in a direct quote; the report explicitly declines to apply either label elsewhere, and that refusal must survive. |
| award / grant | ayuda | One word for both. Spanish has no clean pair, and the English uses them interchangeably. |
| average vs median | media vs mediana | **Load-bearing.** Several schools publish only an average; the report repeatedly warns it must not be read as typical. |
| enrolment deposit | depósito de matriculación | Literal. |
| tuition remission | exención de matrícula | Standard. |
| Tuition Refund Plan / Tuition Protection Program | left English | Named products a family signs up for. |
| Clarity / SSS by NAIS | left English | Platform names. |
| Opportunity Scholarship | left English | A named NC state programme. |
| all-in estimate | estimación total | The report's own term for the assembled figure. |
| ceiling (on awards) | techo | Literal and unambiguous. |
| unpriced | sin precio | Consistent; it is a status in the component grid. |

### Specific soft spots

1. **The three framing cards repeat across all six schools** — `Unpublished ≠
   deficient.` / `Published ≠ current.` / `K–12 aid only.` These set the
   epistemic frame for the whole report. Rendered as `No publicado ≠
   deficiente.` etc. Check the `≠` reads as intended in Spanish.

2. **`charlotte-latin:...withdrawal obligation`** — flagged in the English as
   *"the single most consequential unpublished item in this report"*. That
   ranking claim must not soften.

3. **Every "not retrieved" vs "not published" distinction.** The report is
   scrupulous that a document its tooling could not open is NOT a school
   failing — `no recuperado` vs `no publicado`. Several strings turn entirely
   on this, e.g. Latin's document library and Providence Day's missing rate
   archive. Collapsing the two would libel the schools.

4. **`cannon:...$3,000 vs $26,000`** — the report states two school figures do
   not reconcile and declines to pick one. Same for Providence Day's
   `$13,026` discrepancy across one document.

5. **The unit-change warning** (`students` vs `families`) at Providence Day —
   the report refuses to read 16% → 21% as growth. `Este informe renuncia a
   conciliarlas.`

6. **`—` as a payment-plan figure** at Davidson Day renders as an em-dash with
   the label `El menú completo no está publicado`. Deliberate.

7. **Clock and date formats** follow the standing conventions: dates are
   Spanish-style (`1 nov 2025`, `15 feb 2026`), currency keeps `$` and US digit
   grouping so `localizeMoneyText()` owns presentation.

---

## Stage 8 — ingested `src/content` prose (27 blocks, 1,061 words)

Landed 2026-07-28. **The final stage; `PROSE_TRANSLATED` now includes `'es'`.**

### The surface was measured three times and shrank twice

| Claim | Words | Why it was wrong |
|---|---|---|
| Rollout doc, original | ~39k | Right topic, but counted prose the report card replaces |
| My first measurement | 312,534 | Counted files on disk, not the render path |
| After dead-topic filter | 46,992 | Still counted card-replaced sections |
| **Actual** | **998** | Deep Dive prose is replaced for all six schools |

Two findings drove the collapse:

1. **The Deep Dive Report prose is dead.** All six schools have an entry in
   `financialAidReports.ts`, so `FinancialAidReportCard` renders instead —
   36,419 words Stage 7 already translated in structured form.

2. **Student Clubs has nothing left.** I had reported Cannon as a gap with no
   `clubClusters`/`clubCatalog` entry. Wrong — it is keyed `cannon: CANNON` in
   both maps, and my check grepped for `'cannon'` while object keys are written
   bare. The same bug let Cannon's 7,164-word Deep Dive body through as
   translatable. Fixed by parsing slugs from the map literal.

### What remains, and what deliberately stays English

The 998 words are the **Tuition History** card: snapshot notes, the
5.0%-increase explanation, the discontinued early-childhood options.

**26 quoted source citations round-trip byte-identical** — verified by pairing
quote marks in order rather than regex-matching, which had produced three false
positives by pairing one citation's closing quote with the next one's opening.
Rate tables and Wayback quote blocks are never extracted, so they miss by
construction and stay English. A family must be able to match them against the
school's own archived page.

One deliberate exception to the decimal-comma convention: block 10 quotes the
school's published **"5.0%"** claim. Our own prose says `5,0%`; the quotation
keeps the school's own punctuation, because misquoting a source is worse than a
locale inconsistency.

### Mechanism

Keyed by **content hash**, not field path — ingest regenerates this layer and
positional keys renumber when a sub-section is inserted. Sections are split into
blank-line blocks (one section body ran 7,164 words, not a reviewable unit).
A block the pipeline reorders still resolves; a block it *edits* misses and
renders English, the same safe failure the `src/data` overlays have.

Verified by a **runtime resolution test**: 18/18 blocks resolve through the
real code path, and a live section from disk localizes end-to-end.

### Two leaks the print-out caught (2026-07-28)

The card body rendered Spanish on the first pass, but two English strings
framed it — neither reachable by translating section bodies alone:

1. **Sub-section headings.** `SchoolDetail.tsx` renders `<h3>{s.subtopic}`
   directly, so `SOURCE SNAPSHOTS`, `TUITION BY BAND AND SCHOOL YEAR` and
   `NOTE ON THE PUBLISHED 5.0% INCREASE` sat in English above Spanish
   paragraphs. These are research content, not chrome — they vary per school
   and per note — so they are now extracted on the same content-hash
   mechanism, with `kind: 'heading'` and looked up whole rather than through
   the block splitter.

2. **The Deep Dive teaser.** The report replaces the prose BODY but the
   collapsed teaser still derived from the prose, so a Spanish card summarised
   itself in English. It now reads `report.title · report.meta`, both already
   translated in Stage 7.

The lesson is the Stage 7 one again, one layer out: **a card can be fully
translated and still be framed by English.** Checking the body is not the same
as checking what a parent sees around it.

---

# Bangla (Bangladesh / Dhaka standard) — complete

Landed 2026-07-28; print-out clean 2026-07-29. All eight prose topics plus the content-hash topic and the
UI chrome, in one pass. Coverage 100% on every topic, no drift, all 5,904
overlay entries hash-matched against live English.

The mechanism needed no work — field classification, `PATH_OVERRIDES` and the
checkers all key off the English source, so they were already correct. What
follows is Bangla-specific.

## Standing conventions (Bangla)

Same shape as the Spanish conventions above, with these differences:

- **Variety is binding: বাংলাদেশের প্রমিত বাংলা**, the Dhaka standard — not
  Kolkata. পানি not জল. A Dhaka reader notices the difference immediately.
- **Western digits, everywhere.** Bangla has its own (০১২৩), and this corpus is
  dense with citations a family matches against a school's English page —
  tuition tables, Wayback stamps, SAT scores, `2026–27`. Mixing numeral systems
  on one line reads as a typo. `check_bn_numerals.mjs` enforces it.
  Worth flagging to the reviewer: Bangladeshi Bangla does use both in practice,
  and `৩ মৌসুম` is not wrong in isolation. This is a consistency decision for a
  citation-heavy corpus, not a claim about the language.
- **Latin kept** for school/college/program names, platform names (SCOIR,
  Scoir, Naviance), course codes and catalog-matchable course titles, award and
  society names, and division names (Upper School, Lower School).
- **Translated:** generic descriptors, analysis, and every hedge.

## Terminology choices worth a second opinion

| English | Bangla used | Note |
|---|---|---|
| acceptance list vs matriculation list | ভর্তির-সুযোগের তালিকা / প্রকৃত ভর্তির তালিকা | The load-bearing distinction of College Support, as in Spanish. Kept rigidly consistent. |
| Class of 2025 | Class of 2025 | Left Latin — it is how the school labels the cohort in every document a family will see. |
| quintile | quintile | Kept Latin; the mechanism is explained in surrounding prose. |
| weighted / unweighted GPA | ওয়েটেড / আনওয়েটেড GPA | Transliterated rather than calqued; the Bangla equivalents read as statistics jargon. |
| quality point | quality point | No Bangla equivalent; appears beside the formula that defines it. |
| test-optional | test-optional | A named US admissions policy. |
| honor society | Honor Society | Institution name, kept Latin, matching the Latin-for-proper-nouns rule. |
| most rigorous | “Most rigorous” | Common App term of art, quoted as such. |
| seniors / juniors | senior / junior | Kept Latin. The Bangla ordinals (একাদশ/দ্বাদশ) do not map onto the US cohort labels a parent reads on the school's page. |
| spike (admissions) | বিশেষত্ব | Admissions jargon with no Bangla equivalent; verify it reads naturally. |
| Signature Learning Experience | signature learning experience | Cannon's own program name, left Latin. |

## Specific soft spots

1. **`school.dossierKicker` and the caps labels.** Bangla has no capital forms,
   so `text-transform: uppercase` is inert. The Phase 0 spike zeroed the
   letterspacing for `bn` (it was breaking conjuncts under the মাত্রা), but a
   reviewer should confirm the caps-styled labels still read as labels.
2. **Long hedges in College Support.** The conflicting-figure caveats are the
   densest prose in the corpus and degrade most easily. `charlotte-latin`'s
   unremoved internal editorial note, and the Providence Day $23M/$20M
   discrepancy, are worth a careful read.
3. **`courses.scrollHint`** keeps its leading space (` — scroll for full list`);
   it is concatenated onto a count in the component.

## The render layer is a separate surface — the Bangla lesson

Every Bangla defect found after the data was 100% clean lived in
`src/lib/format.ts`, not in the overlays. Both were invisible to all five
checkers because the checkers read the WORK FILES, and the work files were
right the whole time.

| Print-out | Rendered | Cause |
|---|---|---|
| 1 | `৩৬,৩২৫ US$` | `Intl.NumberFormat('bn')` defaults to Bangla digits |
| 2 | `36,83,971` | `bn` groups lakh/crore (2-2-3), not 3-3-3 |

The second is the instructive one. Fixing the digits looked complete because
5-digit figures — every tuition tile — group identically in both systems. Only
`$3,683,971` and `$472,595` exposed it, and a regrouped figure no longer matches
the Report on Philanthropy it cites, which is the same rule the digits break.

The rule now lives in `src/lib/figureLocale.ts`, deliberately dependency-free so
`check_bn_numerals.mjs` can import the SHIPPED logic instead of restating it —
an earlier guard grepped for the `-u-nu-latn` subtag and kept passing when the
subtag was present but no longer sufficient. It now formats a 7-digit sample
through the real `numberLocale()`.

**For the next language:** before the first print-out, run the target locale
through `Intl.NumberFormat` at 5, 7 and 9 digits and compare against `en-US`.
Anything that differs beyond the decimal/group SEPARATOR — different digits,
different grouping widths — needs the locale added to `FIGURE_SAFE_NUMBERS`.
Currency PLACEMENT is left alone: trailing `US$` is genuine CLDR convention for
both `es` and `bn`, and `money()` preserves each locale's own placement while
substituting a source-shaped number.

---

## Haitian Creole (ht) — 2026-07-29

Nine topics, 5,904 strings, one pass. Chrome catalog 327 keys.

> **Status: REVIEWED AND ACCEPTED 2026-08-23.** Originally closed 2026-07-29
> without a review; a Kreyòl speaker has since read the rendered pages and
> accepted the prose, working from this list. The calls below are therefore
> *confirmed*, not merely recorded — including the French-drift register
> decision in the next section, which was the thing most at risk.

### The register decision, and why it is the thing to review first

Bangla's binding call was Dhaka vs Kolkata. Kreyòl's analogue is **French
drift**, and it is more dangerous than Bangla's because it looks *more* correct
to a non-speaker rather than less. Kreyòl and French share enormous lexical
stock, so reaching for a "more formal" register slides into French almost
invisibly — `Upper School` → *l'École Supérieure*, `financial aid` →
*l'aide financière*. It is also the politically loaded axis in Haitian language
use: French is the language of institutional gatekeeping, Kreyòl the language
Haitians actually speak.

**Rule applied: write Kreyòl in standard IPN orthography.** Everyday Kreyòl
words where Kreyòl has them — *lekòl*, *elèv*, *pwofesè*, *kou*, *ane*, *lajan*,
*timoun*. Never a French cognate reached for as "formal", never French spelling
of a Kreyòl word (*lekòl*, not *l'école*).

**A reviewer should scan for French drift first.** That is the failure mode
this corpus is exposed to, and it is the one a non-speaker cannot catch.

### Terminology choices worth a second opinion

| English | Kreyòl used | Note |
|---|---|---|
| financial aid | èd finansye | Standard; *asistans* used for "assistance" to keep the school's own two-term distinction. |
| tuition | frè eskolè | Literal ("school fees"). Kreyòl has no single word for US-style tuition. |
| endowment | dotasyon | Technical; a lay reader may not know it. No better option found. |
| honor society | sosyete onè | Literal, as in Spanish. No equivalent institution exists. |
| documented minimum | minimòm dokimante | The corpus's key hedge — kept literal everywhere. |
| absence of evidence rather than a stated policy | absans prèv olye ke yon politik ki deklare | Long but the hedge must not be smoothed. |
| publication gap | mank nan piblikasyon | Flag chip; also used in prose. |
| acceptance vs matriculation | aksepte vs enskripsyon | The distinction the college-support cards rest on; kept sharp throughout. |
| juniors / seniors | elèv twazyèm ane / dènye ane | Avoided borrowing "junior/senior", which do not map. Verbose but unambiguous. |
| Upper / Middle / Lower School | left in English | Division names — searchable identifiers, per the standing convention. |

### Kept Latin (searchable identifiers)

School and institution names, `AP` / `IB` / `Honors` / `Advanced Topics`, course
titles, platform names (Clarity, Scoir, SCOIR, Veracross, UltraCamp), award and
festival names (Blumey, NCTC, NSDA, Morehead-Cain), athlete and staff names,
conference names, and **all verbatim quoted source strings** inside their
original quotation marks.

### Numbers

No numeral question at all — Kreyòl uses Western digits and 3-3-3 grouping, and
`Intl.NumberFormat('ht')` is byte-identical to `en-US` at 5, 7 and 9 digits.
`ht` is deliberately NOT in `FIGURE_SAFE_NUMBERS`, and must not be added.

### Provenance document — the extra check

`financial-aid-tuition` is the Wayback-citation document. Beyond the figure
sweep, all **27 verbatim quoted spans and all 38 Wayback timestamps** were
verified byte-identical between `text` and `t`. That is the check the figure
sweep is structurally blind to, and the one that caught the Spanish corruption
where a blanket `' and ' → ' y '` rewrote text *inside* a quoted citation while
every dollar figure stayed intact.

---

## Telugu (te) — 2026-07-29

**Status: IN PROGRESS.** Phase 0 (typography spike) complete; translation not
started. This section is being written as the rollout goes, so a reviewer gets
the agenda rather than 84k words. Full rollout doc:
`.claude/docs/prose-translation-te.md`.

### The register decision, and why it is the thing to review first

Bangla's binding call was Dhaka vs Kolkata; Kreyòl's was French drift. Telugu's
is **diglossia** — the genuine split between **grānthika** (classical/literary)
and **vyāvahārika** (spoken/modern).

**Rule applied: vyāvahārika at an educated written register** — the Telugu of
newspapers, school circulars and government notices. Not grānthika, which is
archaic for informational prose and would make a page about tuition read as
ceremonial; not colloquial, which varies more by region and reads as informal
for a document families use to compare figures.

**A reviewer should scan for grānthika drift first.** It is the Telugu analogue
of Kreyòl's French drift and fails the same way: reaching for a "more formal"
register looks *more* correct to a non-speaker, not less.

### Variety: bound to Andhra Pradesh

Owner's decision, 2026-07-29. Prefer coastal **Andhra** lexical choices; avoid
Telangana-marked vocabulary and Urdu-influenced Hyderabadi forms. The written
standards are much closer than the two Banglas — the divergence is mostly spoken
— but the call is binding, so it is a translation instruction and not a
footnote. **Second thing for a reviewer to check**, after register.

Locale code stays `te`; the picker names the region in both scripts
(`తెలుగు (ఆంధ్రప్రదేశ్)` / "Telugu (Andhra Pradesh)").

### Kept Latin — wider than the other locales

The standing list (school/institution names, `AP`/`IB`/`Honors`, course titles,
platform names, award and festival names, athlete and staff names, and all
verbatim quoted spans) **plus education terms of art**, which Telugu prose
commonly keeps in English anyway:

`Upper School` · `Middle School` · `Lower School` · `Honor Society` ·
`Extended Day` · `varsity` · `GPA` · `transcript` · `counselor`

Owner's decision: a parent must be able to search for and say these as published.
**Do not transliterate them** — స్కూల్ reads fluently but breaks searchability,
which is the whole reason for the rule.

### Numbers — te DIVERGES from bn, deliberately

Western digits (so the *first* Bangla defect cannot recur), but **native
lakh/crore grouping is KEPT**: `$3,250,000` renders `$32,50,000`.

`te` is deliberately **NOT** in `FIGURE_SAFE_NUMBERS` and **must not be added** —
this is the exact opposite of the `bn` line, which borrows `en-US` grouping. The
same rendering that was a defect in Bangla is the wanted behaviour here. Owner's
decision, 2026-07-29.

Currency stays USD; **formatting only, never conversion**. No INR, no exchange
rate, no dual display. The `$` leads in Telugu, derived from `Intl` via
`currencyLeads()` — never from a language check.

Grouping is applied at **render** time. Figures in the work files should
round-trip byte-identically; a regrouped figure appearing in a work file is a
defect, not a localization.

### Known gap, deliberately left: methodology prose inside `sources`

Seven sentences across the six financial-aid reports render **English on every
non-English page**. They are the aggregator-rejection notes at the end of each
report's `sources` string — e.g. "Commercial tuition aggregators were reviewed
only to identify discrepancies against the school's own page (Section 7) and are
the source of no figure here."

Not fixed, and the reason is the fix's shape rather than its size:

- `sources` is one long string per school: citations, then methodology, then the
  uniform disclaimer. The disclaimer is uniform so it became a chrome key
  (`cardLabels.notCommissioned`, see `reportSources()`). The methodology
  sentences vary per school, so no key can hold them.
- The prose overlay is not an option either: `walk()` in `localizeData.ts`
  translates a string by whole-path match, so putting `sources` in the overlay
  would translate the citations too — breaking the rule that a citation must
  match the document it names.
- A real fix means restructuring `sources` into `{citations[], methodology}`
  across six schools, re-extracting `financial-aid-report` in four locales, and
  re-verifying. That is a data-model change to move one footer paragraph.

Weighed against: it sits at ~99% of the page depth, inside the sources block,
and every trust-bearing statement a family acts on — the disclaimer, the
caveats, the hedges, the flag chips — is translated. Revisit this if `sources`
is ever restructured for another reason; do not restructure it *for* this.

**Consequence to expect on the page: a tile and the prose beside it will show
the same figure two different ways.** Found in the Providence Day print-out,
2026-07-29:

```
tile   (localizeMoneyText → numberLocale('te'))   $36,83,971
prose  (rendered verbatim, never re-typed)        $3,683,971
```

Both are correct, and each follows a standing rule: structured numeric fields
are regrouped at render, while figures inside research prose are never re-typed
so tuition data cannot drift between languages. It is only their *interaction*
that is new. Telugu is the first locale to surface it — `es` and `ht` do not
regroup digits at all, and `bn` opts out through `FIGURE_SAFE_NUMBERS` — which
was confirmed by re-rendering the same page under `en`/`bn`/`es`, where the two
forms agree.

No checker can see this: both figures are individually correct, so the sweep,
the coverage read and the hash parity check all pass. It is visible only in a
browser, on a page carrying an **unabbreviated 7-digit** figure. `$3.25M`-style
tiles prove nothing — the abbreviated forms have no grouping to disagree about.
The financial-aid sections are collapsed by default, so the panels must be
expanded before the figures are on screen at all.

**A reviewer should decide whether this is acceptable**, since it is a
presentation question rather than a translation one. It was left as-is rather
than resolved unilaterally: the alternatives (adding `te` to
`FIGURE_SAFE_NUMBERS`, or regrouping figures inside prose) each contradict a
decision the owner has already made explicitly.

### Typography — two defects found and fixed in Phase 0

Both in `src/index.css`, scoped to `[lang='te']`, verified in a real browser.

1. **Letterspacing** — same fix as Bangla (tracking → 0 across 43 rules), but a
   *different* mechanism. Telugu stacks subscripts vertically, so its conjuncts
   survive tracking intact (`రాష్ట్ర`, `విద్యార్థి` held together at 0.14em); what
   breaks is the spacing *between* syllable clusters, scattering the line so word
   boundaries stop being legible.
2. **Line-height** — worse than Bangla. Telugu stacks marks above *and* below the
   baseline with no headstroke anchoring them, so a two-line heading had line 1's
   subscripts meeting line 2's vowel signs. 1.6 on headings, 1.7 on body.
   `.stat-tile-val` excluded — it holds Latin figures.

Stat tiles were fine, as in Bangla. Font (`Noto Sans Telugu`) loaded first time,
no tofu.

### A PDF artifact that is NOT a bug in this app (2026-07-29)

An 81-page owner print-out of Charlotte Latin rendered perfectly on screen and on
paper, but the PDF's **text layer** extracted as mojibake — `పాఠశాల` came out
`!ఠ#ల`, `విద్యార్థులు` came out `;KLరుG లు`. It looks alarming and it is easy to
mistake for a font or encoding bug in the app. It is neither.

What was checked before concluding that:

- `document.body.innerText` on the live page is correct Telugu; zero occurrences
  of the corrupt forms in a 152k-char expanded DOM dump.
- A headless-Chrome PDF of the *same* route extracts **cleanly** — 14 and 18
  correct instances of `పాఠశాల`, zero corrupt.
- `pdffonts` on the clean PDF shows `uni: yes` — a ToUnicode map is embedded, so
  ligated conjunct glyphs reverse-map to characters.

The owner's PDF came from a generator that subset the font *without* a usable
ToUnicode map for the shaped conjunct glyphs, so extraction falls back to raw
glyph IDs, which land on ASCII punctuation. That is a property of how the print
path handles complex-script shaping, and **it would affect Bangla the same way**
through the same path. Nothing in `src/` causes it and nothing in `src/` fixes it.

**The consequence is still real and worth telling a family about:** a printed or
saved PDF of a Telugu or Bangla page may be unsearchable and unreadable to a
screen reader even though it looks perfect. Copy-paste out of it produces
garbage.

**Diagnostic order for the next language** — do this before filing a bug:
`innerText` first, then a headless PDF of the same route, then `pdffonts` for the
`uni` column. Comparing against a control PDF is what separates a real
encoding bug from a generator artifact; skipping the control makes an app bug out
of something the app did not do.

---

## French (fr) — rollout notes, 2026-07-30

Sixth language. Latin script, no declared font, **no typography spike** — the
first rollout that needed none at all. Cost shape follows Kreyòl, not Bangla.

### The figure decision, and why it is not the `bn` line

`fr` gets **no `FIGURE_SAFE_NUMBERS` entry**, even though it is unlike every
predecessor: narrow no-break space grouping (U+202F), comma decimal separator,
trailing symbol — `3 683 971 $US`.

The reason is that **French grouping is still 3-3-3**. The group boundaries do
not move, so a figure stays recognisable against its English source. That list
exists for *regrouping* — `bn`/`te` lakh-crore turning `3,683,971` into
`36,83,971` — not for separator swaps. The precedent is **Spanish**, which also
diverges on separators (`3.683.971`) and is likewise excluded, not Bangla.

Consequence worth knowing: `check_bn_numerals.mjs` asserts the 3-3-3 shape only
for locales *inside* the list, so it correctly stays silent about `fr`. The
per-topic `check_figures.py` sweep is the real guard.

### Percent signs stay UNSPACED — found by the sweep on topic 1

French orthography wants `80 %`, and `Intl` agrees. **The corpus does not.**
Verified across `es`/`ht`/`te` over six topics: zero spaced percents, even
though Spanish has the identical convention. These percentages are citations a
parent matches against the school's own page, and the sweep reads the space as
a dropped figure. The `%` travels with the digits.

### Six decimals had been re-typed with a French comma

`0.5 credit` → `0,5`, `4.4 each` → `4,4`. Restored to source form. A credit
value is as citable as a GPA. **Note the shipped `es` overlay does this**
(`5.0%` → `5,0%`); `fr` deliberately does not follow it.

### The French-specific trap: an identifier wearing a sentence's clothes

This is the **inverse** of the Telugu leak shape and it needs its own checker.

Telugu leaked via *a sentence wearing an identifier's clothes* — a hedge in a
proper-noun field, which `i18n_audit_skips.mjs` can catch. French leaks the
other way: `French III Honors` and `AP French Language and Culture` are
searchable course codes that, **in French only**, read as ordinary translatable
prose. They sit in the same work file as `A five-level French sequence.`, which
genuinely must move. Both are correctly classified as prose, so neither the skip
audit nor the figure sweep can see the difference.

977 strings in the corpus contain the word "French". `scripts/check_fr_identifiers.mjs`
guards them. Three things it had to learn, each from a false positive:

1. **Presence, not occurrence count.** French drops repetitions English keeps
   (`…en Middle School ; le modèle de clubs y est…`), so demanding ×2 → ×2
   flags correct prose.
2. **Some terms are context-sensitive.** `Honors` is a course code in
   `French III Honors` but an ordinary word in the card heading
   `Honors & distinctions →`. `Francophone` is frozen in
   `French 7 Advanced: Francophone Culture through Literature` but is prose in
   `the African Francophone world` → `monde francophone africain`.
3. **Whole-token matching.** A substring test fired `AP` on the word **TRAP**,
   reporting the heading `A COMPARISON TRAP IN THE EARLY YEARS` as a lost code.

### Sport names stay English — the prior precedent was split

The shipped `es` overlay translates 6 sport names and leaves 19 in English;
`ht` is inconsistent the same way. `fr` needed one rule and keeps them English:
they are the team's name on the school's own athletics page, and **French
"football" means soccer**, so translating the label on an American football
program would be actively wrong rather than merely awkward.

### `check_runtime_resolution.mjs` — the check the repo was missing

Coverage reporting 100% does not mean the page renders French. A shipped entry
resolves only if its FNV-1a stamp still equals the hash of the live English at
that field path; if it does not, the runtime falls back to English **silently**
— no error, no coverage change. That is the Spanish failure mode, and until now
nothing verified it outside a browser. The new script recomputes all 5,924
stamps from live `src/data/**`, and passes for `es`/`bn`/`ht`/`te` too.

### Native-speaker review — PASSED, 2026-07-30

French speakers read the rendered pages and accepted the prose. French ships
**REVIEWED**, in Spanish/Bangla/Telugu's position rather than Kreyòl's. The
list below is kept as a record of what the review covered, not as work owed:

- **Register.** Formal `vous` throughout was the owner's call. The corpus is
  mostly third-person declarative, so `vous` surfaces mainly in the "Ask on the
  tour" questions — check those read as a parent would actually speak.
- **Hedge strength.** The whole corpus depends on these. `semble être` vs `est`,
  `n'a pas pu être confirmé` vs `n'existe pas`, `minimum documenté` vs
  `minimum`. A softened hedge turns a caveat into a claim.
- **The frozen identifiers** (§1a of the rollout doc). A French reader is the
  only person who can say whether leaving `French III Honors` untranslated reads
  as deliberate or as an oversight.
- **Division names.** `Upper School` / `Middle School` / `Lower School` stay
  English as searchable identifiers. This is the choice most likely to feel
  wrong to a native reader, and it is deliberate.

### The print-outs — four defects, three of them cross-locale

Two rounds, both in a real browser with every panel expanded. **Every automated
check had passed on all four.**

| Round | School | Found |
|---|---|---|
| 1 | Charlotte Latin, 65pp | `18 h 00` clock tile · prose money unlocalized · hardcoded `US$` |
| 2 | Providence Day, 80pp | topic-header stat tiles rendering raw |

Only the first was French-specific. Two affect Spanish identically; one affects
`te`/`ht`/`en` too.

**The through-line: three separate render paths were bypassing
`localizeMoneyText()`** — `RichText` in three card components, the stat tiles in
`SchoolDetail`, and (found by the new checker rather than by eye) the
financial-aid figure captions. Every instance is invisible to an English reader
by construction, since `localizeMoneyText` is a no-op on `en`. That is why four
rollouts' worth of checkers never saw them.

Two checks now close it, both verified in *both* directions:

- `npm run check:currency` — every money form in a locale carries the same
  symbol on the same side; English never moves.
- `npm run check:money` — greps JSX for figure-shaped expressions rendered
  without localizing, with a `REVIEWED` list for fields hand-verified never to
  hold one. It immediately found 8 sites nobody had thought to check.

**Why the second school mattered.** Latin's tiles read `$36,500` / `$3.25M` —
wrong, but only once you know. Providence Day puts `$3.68M` and `3 683 971 $US`
on the *same document*. Two schools is not belt-and-braces; it is what makes a
defect legible.

---

# Hindi (हिन्दी) — 2026-08-02

**Status: COMPLETE and REVIEWED (2026-08-23).** Full rollout doc:
`.claude/docs/prose-translation-hi.md`. This section is the reviewer's agenda —
what to look at first, and why — rather than a summary of 84k words.

**NATIVE-SPEAKER REVIEW: ACCEPTED 2026-08-23.** It was run ON THE LIVE SITE — a
Hindi speaker read the deployed pages at charlotteschoolinsights.com
(`?lang=hi`), not a local build (commissioned 2026-08-02, accepted 2026-08-23).
`hi` ships **reviewed**, alongside every other locale.

Reviewing production is a stronger test than a local render — it is what a
family actually sees. The trade it carried (unreviewed prose publicly visible
while the review was open) is now spent: the review returned and accepted.

**This section is kept as the record of what was judged**, not as a pending
agenda — the register axis in the next section is what the reviewer assessed. Everything mechanical — figures, digits, grouping,
glyphs, stranded English — has already been verified twice over, once by
automated checks and once by a 131-page browser print-out of two schools that
came back clean. What no check can reach is whether the Hindi *reads naturally
to a parent*.

## The register decision, and why it is the thing to review first

Every prior non-Latin rollout pinned one register axis: Bangla's was Dhaka vs
Kolkata, Telugu's was grānthika vs vyāvahārika, Kreyòl's was French drift.

**Hindi's axis is how Sanskritized.** The rule applied is **मानक हिन्दी** — the
educated modern written standard of a school circular or a newspaper education
page — and specifically **not over-Sanskritized शुद्ध हिन्दी**:

| Preferred | Avoided |
|---|---|
| कोर्स / पाठ्यक्रम | अध्ययनक्रम |
| रिपोर्ट | प्रतिवेदन |
| स्कूल / विद्यालय | शिक्षणसंस्थान |
| फ़ीस / ट्यूशन / शुल्क | शुल्क-राशि |
| प्रतिशत | शतांश |

**A reviewer should scan for Sanskritization drift first.** It fails exactly the
way Kreyòl's French drift and Telugu's grānthika drift fail: reaching for the
"more proper" register looks *more* correct to a non-speaker, not less — so it
is invisible to everyone who cannot read the language, and to every automated
check in this repo. The Telugu and Farsi native-speaker reviews each caught this
class and nothing else.

The corpus is parent-facing. A family comparing tuition should not feel they are
reading a government gazette.

Equally worth checking: the prose should not have drifted the *other* way into
Hinglish or a chatty register. It is descriptive third-person throughout, with
no आप-forms.

## Loanwords — two rules, deliberately different

- **Domain loanwords Hindi genuinely uses are written in Devanagari:** स्कूल,
  कॉलेज, कोर्स, रिपोर्ट, ट्यूशन, कैंपस, क्लब, टीम, कोच, स्कोर. Calquing these into
  Sanskrit equivalents is the drift above.
- **Searchable identifiers stay in LATIN script:** `Upper School`,
  `Middle School`, `Lower School`, `Extended Day`, `Honor Society`, `varsity`,
  `GPA`, `transcript`, `counselor`, `AP`, `IB`, `Honors`, `NCISAA`, plus every
  institution, college, platform, award and person name.

So `स्कूल` for the generic noun but `Upper School` for the division a school
names on its own site. Same call Bangla made in its §4.4 and Telugu in its §1b.
**Do not transliterate the identifiers** however fluently they read — it breaks
the searchability that is the whole reason for the rule.

## Numbers — hi follows te, NOT bn

Western digits (Devanagari `०१२३` never appear in a figure — guarded by
`scripts/check_hi_numerals.mjs`), but **native lakh/crore grouping is KEPT**:
`$3,250,000` renders `$32,50,000`, `$3,683,971` renders `$36,83,971`.

`hi` is deliberately **NOT** in `FIGURE_SAFE_NUMBERS` and **must not be added**.
This is the `te` line, the opposite of the `bn` line. Owner's decision,
2026-08-02, on the reasoning that Hindi readers in India read lakh/crore
natively and Telugu already proved the render layer handles it —
**re-confirmed by the owner after the rollout shipped**, with the tile-vs-prose
split below on screen. It is a settled call, not a default anyone fell into.

Note the two lakh/crore locales differ in *why* they sit where they do, which is
worth keeping straight before citing either as precedent:

- `bn` is on the list for **digits AND grouping** — Intl emits `৩৬,৮৩,৯৭১`, not
  one glyph of which matches the school's published figure.
- `hi` faces **grouping only** — its digits are already Western, so Bangla's
  first defect cannot arise here at all.

### The interaction this creates — inherited from Telugu, on purpose

A stat tile and the prose sentence beside it can show the same figure two ways:

```
stat tile   (rendered from a raw number, regrouped by Intl)   $36,83,971
prose       (baked in the data, never re-typed)               $3,683,971
```

**Both are individually correct** and every automated check passes with both on
screen. Tiles regroup at render; prose figures are never re-typed, because a
figure in prose is a citation a family matches against the school's own page.

This is the single most likely thing for a reviewer to report as a bug. It is
not one. It is the documented consequence of keeping native grouping, and it is
identical to what Telugu ships.

Currency stays USD — **formatting only, never conversion.** No INR, no exchange
rate, no dual display. The `$` leads in Hindi, derived from `Intl` via
`currencyLeads()`, never from a language check.

## Typography — Devanagari is the Bangla case, not the Telugu one

Recorded because the three non-Latin scripts break differently and the
distinction keeps getting re-derived:

- **Bangla** joins under a মাত্রা headstroke → tracking forces gaps *inside* a
  character.
- **Telugu** stacks subscripts vertically → conjuncts survive tracking; the
  spacing *between* clusters is what scatters.
- **Devanagari** joins under a शिरोरेखा headstroke → tracking **cuts the
  stroke**, like Bangla.

Measured, not eyeballed: rasterising `पाठशाला` at 64px and counting contiguous
ink runs along the stroke row gives 3 runs at tracking 0 (Noto's own hairline
joins) but **5 runs at 0.06em and above**, with gaps widening from 3px to 12px.

Line-height: Devanagari ink rows genuinely **overlap** at 1.05 (−5.1px), 1.15
(−3.2px) and 1.30 (−0.3px), first clearing at 1.45. Shipped at 1.45 on headings
and 1.6 at body size — between Bangla's 1.65 and Telugu's 1.7.

All overrides are scoped `:root[lang='hi']`, verified in a browser across all
nine locales rather than by reading the built CSS: every Latin locale is
byte-identical to English on every probed property.

## Deliberate departures a reviewer might question

**Two financial-aid content blocks diverge from Italian.** In
`financial-aid-tuition.content`, entries `a540e708` and `45fe4467` were left
entirely English in the Italian overlay. They are **not** pure citation — each
wraps our own analysis around quoted spans. Hindi translates the analytic frame
and leaves every span inside quotation marks byte-identical English. That is the
standing rule applied correctly; Italian is the outlier. Worth a second opinion.

**No `UNIT_SUFFIX.hi` entry.** `format.ts` localizes `/yr`, `/mo` etc. for
`es`/`fr`/`it` but not for Hindi, so `$1,725/yr` keeps its English suffix. The
reasoning: that suffix sits immediately after a `$` figure, inside what is
functionally one Latin-script citation run, and splicing `/वर्ष` into the middle
mixes scripts inside a single token for no comprehension gain — the surrounding
Hindi prose already says "per year". The Latin-script locales have no such
problem, which is why they have entries. ~64 sites; a one-line change if a
reviewer disagrees.

**The 7-string known open defect is carried forward**, as in every prior locale
— see CLAUDE.md. Hindi inherits the same English strings in `program`/`value`/
`year` fields.

---

# Arabic (`ar`) — soft-spots for a native-speaker review

**REVIEWED AND ACCEPTED 2026-08-03** (fix shipped as PR #97). An Arabic speaker
read the deployed pages and accepted the prose, flagging one issue: *Charlotte*
was rendered تشارلوت with a leading ت; the correct spelling is شارلوت, which
Farsi already used. This block is kept as the record of what was judged — it was
written as the reviewer's agenda and served that purpose.

(This section said "ships unreviewed" until 2026-08-23, months after the review
actually passed. When a rollout doc and `CLAUDE.md` disagree on review status,
trust `CLAUDE.md`.)

## The one thing most likely to be reported as a bug — and is not

`ar` is deliberately **absent** from `FIGURE_SAFE_NUMBERS`, unlike the other
RTL locale (`fa`). This is measured, not inherited:

```
Intl.NumberFormat('ar').format(3683971)  →  "3,683,971"   (Western digits, 3-3-3)
Intl.NumberFormat('fa').format(3683971)  →  "۳٬۶۸۳٬۹۷۱"   (Eastern-Arabic digits)
```

Modern Standard Arabic as CLDR renders it uses **Western (ASCII) digits with
3-3-3 grouping** — byte-identical to the school's own English figure. `fa` is on
the safe-list because its Eastern-Arabic digits are unmatchable against the
English source; that reason does **not** apply to `ar`. Arabic is therefore the
`es`/`fr`/`it` case (symbol placement and direction differ, but the digits and
group boundaries never move), and it is the **first RTL locale NOT on the
safe-list**. A reviewer who assumes "RTL ⇒ follows Farsi" will call this a bug.
It is not — see `src/lib/figureLocale.ts`.

## Currency trails, and the symbol is `US$` with an RLM

`currencyLeads()` returns **false** for `ar`: `Intl` places the symbol after the
amount (`3,250,000 US$`) with a leading U+200F RLM. This is the first locale to
**both** trail the symbol **and** be RTL. Placement is derived from
`Intl.formatToParts` positions, never a language check. Verified on the
print-out: money reads left-to-right inside the RTL paragraph (LRI…PDI isolate),
the `US$` sits correctly, and the amount is never re-typed. Currency stays USD —
formatting only, no conversion, no dual display.

## Register — Modern Standard Arabic, school-circular level

Target is **فُصْحى المدارس / newspaper-education register** — the Arabic of a
school circular or an education page, *not* Classical/Qur'anic فصحى and *not* any
spoken dialect (Egyptian, Levantine, Gulf, Maghrebi). Concretely:

- Domain loanwords are written in Arabic script where a parent would expect them
  (المدرسة, الرسوم, المنحة), while searchable Latin identifiers stay Latin
  (`Upper School`, `GPA`, `AP`, course titles, department names, award names).
- Hedges must stay hedges. `~`, "approximately", "documented minimum",
  "for reference only" survive as وهي مُعلَّمة كذلك / تقريبًا / حدّ أدنى موثَّق —
  never hardened into a bare claim. This is the highest-value thing to check.
- No over-classicised diction (avoid archaic connectives / rhymed سجع). A
  reviewer should flag anything that reads as literary rather than
  administrative.

## Identifiers kept English — consistent with the reviewed locales

The cross-locale leak diff (`npm run i18n:leaks -- --lang ar`) reports 133
strings `ar` kept English that ≥2 other locales translated. **Every one is an
identifier or proper noun** — course titles, department names, grade-band tags
(`Gr 5–8`), named awards (`McDonald's All-American`), group names
(`Super Women's Affinity Group`), quoted terms (`"Ivy Plus"`). `ar` follows the
**reviewed** locales (es/it/te/fr), which keep these English; the diff only fires
where the *unreviewed* bn/fa/ht chose to translate an identifier. Zero genuine
prose leaked — verified by confirming no `.summary`/`.note`/`.detail`/`.text`
field is among the flagged items. If a reviewer wants any specific award or
program name in Arabic, that is a per-string editorial call, not a systematic gap.

## Archive-source tuition blocks stay English inside their quotes

In `financial-aid-tuition.content`, the verbatim snapshot tables
(`"Tuition: JrK $18,330 …"`, Wayback codes like `` `20220127142845` ``) are
citations a parent matches against the archived page — kept **byte-identical
English**. Only the framing prose around them is translated (`Wayback`, `under`,
`Verbatim:`, the validation sentences). Same rule Italian and Hindi applied.

## The 7-string known open defect is carried forward

As in every prior locale — see CLAUDE.md. Arabic inherits the same English
strings in `program`/`value`/`year` fields. Not ar-specific; not fixed here.

---

## Hickory Grove Christian backfill (9th school) — 2026-08-17

Not a locale rollout: one school's prose added to nine already-complete locales.
517 strings each (479 Hickory Grove, 38 Carmel Christian metric-values entries
that shipped untranslated in PR #140 and nothing had surfaced until Hickory Grove
landed on the same Compare rows).

**Method — hash-keyed backfill, not re-translation.** The extractor blanks every
`t`, which is right for a fresh rollout and wrong here. Existing translations were
restored by content hash (`of`) before any model saw the file, leaving only the new
strings blank. Merging is by hash and never by index: an index-keyed merge ships
fluent prose attached to the wrong original at 100% coverage. The result is
additive — no shipped wording changed in any locale.

**Three Phase-1 data defects were fixed rather than translated around**, each of
which would have shipped English inside otherwise-translated cards in all nine:

- `counseling.rosterTitle`, `outcomes.bucketsTitle` — lifted chrome. Hickory Grove
  was the only school setting either, and both have translated `sections.*`
  fallbacks. Deleted from the data. Third occurrence of this shape after Covenant
  Day and Carmel; the extractor's "unclassified field" warning is what catches it.
- Three `music.tracks[].ensembles` values were descriptive prose in a field
  correctly classified as an ensemble proper noun for every other value — the
  "right about 12 values, wrong about the 13th" shape. Normalised to the
  convention; the detail moved into `boardNote`, which is prose and translates.

**A defect class no check in this repo looks for: Cyrillic homoglyphs.**
Composing Kreyòl emitted six `е` (U+0435) inside otherwise-correct words. Invisible
in review, invisible to grep unless you search the codepoint, and it breaks search
silently. Caught during self-verification; all nine locales then swept clean. Worth
adding to the standard sweep — it costs one regex over the work files.

Arabic hit the mirror-image version: composing RTL prose around Latin identifiers
emitted 44 stray U+200F RLM marks. The render layer owns bidi isolates, so
hand-injected controls are a defect. Same fix, same invisibility.

**Cross-locale leak triage by consensus, not by eye.** Inverting `i18n:leaks` gives,
per field path, the set of locales that kept it English. Kept by 1–3 of 9 → almost
always a real miss; kept by 6+ → a deliberate identifier retention. That separated
27 genuine leaks (`Math`, `Reading & Fluency`, `Elementary`, `Aggregator`,
`Guidance lunches`, `CEEB code`, `head coach`, `College Prep`, the `Rising N`
grade-band terms) from 3 correct keeps (`AP Capstone Diplomas`, the two
`AP Scholars` tiers). All 27 fixed to the consensus rendering.

## `source` citation lines carry editorial prose — pre-existing, NOT fixed

The browser sweep flagged, in every locale, the `clubCatalog.ts` `source` line:

    privateschoolreview.com — HGCS profile (the only source naming all 27
    non-sports orgs) · hgchristian.org — Academics & Arts pages (corroborating …)

`source` is classified `'citation label'` and skipped, which is right for the URL
list and wrong for the parenthetical judgement inside it. **This is not Hickory
Grove's doing** — every school on `main` has one (`named orgs only; no public
chartered directory`, `roster assembled from several pages`, `third-party roster`).
Left alone deliberately: fixing it means widening the `source` path rules and
re-extracting a topic complete in nine languages, which is the same cost that keeps
the 7-string defect open. Recorded so the next rollout finds it as a known item
rather than rediscovering it as a bug.

---

## RESOLVED 2026-08-19 — descriptive phrases in music track labels (was: `ensembles`)

`ensembles` is classified *"proper noun — ensemble name"* in
`scripts/i18n_fields.mjs` and is therefore SKIPPED from extraction. That is right
for `Concert Choir` and `Honors Wind Ensemble`, and wrong for the handful of
values that are descriptive phrases. Those ship as English to all nine prose
locales, and no automated check can see them — coverage reads 100% because the
field was never extracted at all.

Found by a browser print-out of the Gaston Day page, which is the only step that
catches this class. Gaston Day's own instance was fixed at the DATA layer rather
than by reclassifying the field: `Private lessons with contracted professional
musicians` became `Private lessons`, and the detail moved into `boardNote`, which
is already prose. Four remain across other schools:

| Value | File |
|---|---|
| `Prior experience — or audition if inexperienced` | `artsPrograms/cannon.ts` |
| `Vertical progression — a four-year ladder` | `artsPrograms/cannon.ts` |
| `Middle School — non-auditioned, in the daily curriculum` | `artsPrograms/charlotte-country-day.ts` |
| `Auditioned — new students must audition` | `artsPrograms/davidson-day.ts` |

**UPDATE 2026-08-19 — this entry named the WRONG FIELD, and the defect was almost
entirely already fixed.** The four values above do not live in `ensembles`; they live in
the sibling **`music.tracks[].label`**, which *is* an extracted prose field. Measured
across all nine locales, all four were already translated in eight of them. The single
genuine remainder was `Prior experience — or audition if inexperienced` in **`fa` only**,
now translated (`تجربهٔ پیشین — یا آزمون در صورت نداشتن تجربه`).

`ensembles` itself remains correctly skipped — it holds the proper-noun ensemble names
(`Honors Jazz Combo`, `Honors Concert Chorus`) beside each label, and the reasoning below
for not flipping it still stands.

**The lesson is about the doc, not the data:** this entry was written from the field name
in a grep hit rather than from the resolved overlay path, and then read as authoritative
by two later sessions. When recording a leak, record the **`at` path from the overlay
work file** (`cannon:music.tracks[1].label`), not the key you found in `src/data`.

**Why the field was not simply flipped to prose.** `music.tracks[].ensembles`
holds 95 values across the ten schools and 91 are genuine proper nouns. The
extractor matches `PATH_OVERRIDES` by path suffix, so flipping it would newly
extract all 95 — re-opening a topic already complete in nine languages, to
translate ensemble names that must stay English anyway. The same-shaped fix used
here (move the prose to a neighbouring prose field) is cheaper and safer per
occurrence.

This is the fourth instance of the recorded shape: a field correctly classified
for most of its values and wrong for a few — after `value`, `tier` and `kind`.

---

## Shared-hash role labels — one entry, three school pages (2026-08-19)

Overlay entries are keyed by **content hash, not by school**, so a single entry
serves every school whose English text matches at that field path. Two athletics
labels in `sports.<lang>.json` are shared this way:

| String | Paths | Schools |
|---|---|---|
| `Athletic Director` | 4 | `charlotte-catholic`, `covenant-day`, `gaston-day` |
| `Strength & conditioning` | 2 | `charlotte-catholic`, `covenant-day` |

This is why the Charlotte Catholic Phase 2 triage (PR #150) **refused** both: the
agents were scoped to `charlotte-catholic:` paths and correctly declined to rewrite
other schools' pages from a single-school brief. Fixing them is a deliberate
cross-school decision, taken here.

**`Strength & conditioning` was a real leak — translated for `bn`, `te`, `it`, `hi`.**
The evidence is `facilities.care[].label`, a homogeneous class of 21 sibling labels:
every locale already translates 18–21 of them, including the immediately adjacent
`S&C staff` and `Strength as curriculum`. The lowercase `conditioning` marks it as a
descriptive label rather than a job title.

**`Athletic Director` is a deliberate KEEP for `bn`, `te`, `fr`, `hi` — not a leak.**
Those four locales keep **6 of 6** bare `Director` job titles in Latin, with no
exceptions: `Director of Athletics`, `Director of Sports Performance`, `Director of
Athletic Performance`, `Associate Athletic Director`, `Football Program Director` and
`Athletic Director` itself. The only `Director` strings they touch are compound ones
where a *sport-name prefix* is translated while the title stays Latin (`কুস্তি ·
Director of S&C`). Translating this one would make it the sole translated director
title in each locale, contradicting their own established convention. `es`, `ht`, `fa`,
`ar` and `it` do translate it, and keep it translated — the test applied is each
locale's own consistency, not a cross-locale majority.

Four sibling strings flagged by `i18n:leaks` in the same pass were measured and
rejected as convention, not leaks: `Basketball` and `Soccer` (every locale keeps
75–97% of sport labels Latin), `Health` (95–99% of `courses[].title` Latin — course
titles are searchable identifiers), and `Choral`. Recorded so a later pass does not
re-litigate them.

---

# The cross-locale leak KEEPS ledger — 2026-08-23

`scripts/find_english_leaks.mjs` (`npm run i18n:leaks`) says in its own docstring that it
is **a review queue, not a defect list**, and that the KEEP decisions must be "recorded
somewhere durable so the decision is documented rather than merely implied by absence."
Until this section existed there was no such record, so every rollout re-triaged the same
strings from scratch.

**This is the record. It is documentation, not a gate** — nothing fails a build because a
string is or is not listed here. This repo has twice parked a checker at a permanent
non-zero and watched it stop being read; a ledger avoids that by not pretending to be
enforcement.

## What was triaged, and what was not

The tool reports **2,625 review items across the nine prose locales**, which dedupes to
**740 distinct English strings**. Banding each string by *how many of the nine locales kept
it in English* is what makes the pile tractable:

| Kept by | Distinct strings | Reading |
|---|---|---|
| 1 locale | 218 | strongest leak signal — 8 locales translated it |
| 2 locales | 68 | strong leak signal |
| 3–6 locales | 377 | ambiguous middle — **not triaged**, see below |
| 7+ locales | 77 | consensus keep — **not triaged** |

**The triaged scope is `kept ≤2 locales AND ≥15 characters` — 147 distinct strings.** The
length floor matters: below it the ≤2 band is dominated by grade/time labels
(`Gr 1–5 · 3:00–4:30`) whose treatment is a separate convention question.

Outcome: **133 LEAK, 13 KEEP, 1 English-side defect.** The ratio is worth stating plainly
— in the ≤2 band the cross-locale diff is right about nine times out of ten, which is what
justifies spending a pass on it at all.

## The test used, and the one that overrides it

Default test: **if 7–8 locales rendered a string as running prose, it is prose.** A KEEP has
to be a course code or catalog title a family matches against the school's published page,
a proper noun, a named award, a unit, or a figure label.

**That test is overridden by a locale's own internal consistency.** This is the same rule
already applied to `Athletic Director` (2026-08-19, below): the question is not whether a
cross-locale majority translated a string, but whether translating it would make it the
*sole* exception inside the locale that kept it. A locale that consistently keeps a whole
class of identifier in Latin is following a convention, not leaking.

That override changed exactly one call here — and it was the call the implementation plan
had cited as a **verified example of an unambiguous leak**. See `Director of Counseling
Services` below. Recorded because it is the failure mode this ledger exists to prevent: a
string that looks like a leak from the cross-locale view and is a convention from inside
the locale.

## The KEEPS

| English | Kept by | Why it is a keep |
|---|---|---|
| `Director of Counseling Services` | `bn` | **`bn` keeps all six bare `Director` job titles in Latin** — `Director`, `Assoc. Director`, `Sr. Assoc. Director`, `Co-Director`, `Director of Counseling` and this one. Translating it would make it the only translated Director title in the locale. The per-locale-consistency override, not the cross-locale majority. |
| `The Educational Resource Program` | `fr` | Named in-house program at Charlotte Country Day; a family matches the name against the school's page. The other locales only strip or keep the leading article. |
| `"Due to the small class size and the college-bound nature of Covenant Day's population… Therefore, we do not rank."` | `bn`, `te` | A **verbatim quotation** from the school's published profile. Quoting convention legitimately differs per locale; `fr` keeps it as a quote too. |
| `~30,000 sq ft, 2022` · `~47,000 sq ft, 2022` · `50,000 sq ft, 2001` · `53,000 sq ft, 2001` | `it` | Figure + unit. **Whether converted units belong in this data at all is an open question** recorded in CLAUDE.md — only `es` converts today. Not this pass's call to settle. |
| `Concert Choir, Chamber/Honors Choir, Symphonic Band, Honors Symphonic Band, Orchestra, Honors Orchestra, Percussion Ensemble, Piano class` | `fa`, `hi` | Ensemble proper names as printed in the arts catalog. `bn` and `ht` keep them verbatim too — only the trailing `Piano class` varies. |
| `Music & Performing Arts: Performance Ensemble (theatre), Contemporary Ensemble, Modern Music, Film Studies & Production` | `fa` | Course/ensemble catalog names; only the parenthetical gloss varies, and `bn`/`ht` keep the names as well. |
| `Music: Honors Concert Chorus, String Ensemble I–IV, Upper School Band, Jazz Combo, Modern Ensemble, Music Technology I–III` | `fa` | Course catalog names; the leading category word is the only prose. |
| `Visual: Honors Visual Foundations → Studio-2D / 3D → Studio Arts II → III → AP Studio Art; plus Advanced Topics: Art History` | `fa` | Course catalog names in sequence; the leading category word is the only prose. |
| `Improv & Musical Review` | `fr`, `it` | Named enrichment offering in Davidson Day's arts ladder. |
| `National Honor Society (28 in '25), Global Studies Diploma, Acclaim Scholars` | `bn` | Three named programs and awards; only the `in` is prose, and `es`/`ht`/`te` keep the names verbatim. |

## The English-side defect this pass exposed

`clubCatalog.ts`, Charlotte Catholic, `St. Augustine Club` carried the note
**`'The St — advisor Mr. Kennelly, 309'`** — the ingest truncated the source sentence at
the period in *St. Augustine*, leaving a two-word fragment that nine locales then
faithfully translated or kept. Repaired from `source-material/student-clubs/charlotte-catholic/`
using the sibling notes' `…` convention.

It is the **"sentence wearing an identifier's clothes"** class this repo keeps hitting,
with a twist: here the English itself was broken, and the leak report is what surfaced it.
A cross-locale diff finds English-side data defects as a side effect, because a fragment
that makes no sense is one that locales disagree about how to handle.

## Deliberately NOT triaged, and why

- **The 3–6 band (377 strings).** Dominated by grade/time labels (`TK · 1:00–3:00 pm`,
  `Gr 1–5 · 2:55–4:30`, `$1.00 / min`). These need **one convention decided once and
  applied to all nine locales**, not string-by-string triage — four locales translate them,
  five do not, and either answer is defensible as long as it is uniform.
- **The 7+ consensus band (77 strings).** Course titles and proper nouns
  (`World Myths and Legends`, `NC A&T`, `Science Lab`). Sampled and confirmed correct; no
  work warranted.
- **Strings under 15 characters in the ≤2 band.** Same convention question as the 3–6 band.

## Phase 2 — what the translations reclassified (2026-08-23)

Phase 2 translated the 1,172 `(string, locale)` edits the triage confirmed. **182 of them
were reclassified as KEEPs while being translated** — 44 distinct strings, listed below.

The reason is the rule Phase 1 wrote down and Phase 2 then had to apply string by string:
**adjudicate on the locale's own siblings.** Phase 1 classified the grade/time rows as a
*convention class* — "a translatable word remains, so translate it" — but that verdict was
reached from the shape of the English, not from what each locale actually does with it.
Applied against the siblings, a large share of those rows had **nothing left to translate**:

```
es   "Junior Kindergarten · to 2:00 pm"  ->  "Junior Kindergarten · hasta las 2:00 pm"
```

`es` translates only `to` — it keeps `Junior Kindergarten`, and it keeps the clock. So bare
`Junior Kindergarten`, and bare `TK · 1:00–3:00 pm`, are correct KEEPs in `es`: the
convention was already satisfied. The same held for `fr`'s `Session N` (identical word in
French) and for the AP/National Merit award-tier rows with no trailing prose.

This is the *third* time this repo has recorded the same lesson — PR #190 corrected its
triage 74 times, Phase 1 corrected the ledger's `te` National Merit claim, and Phase 2
corrected 182 rows of Phase 1's own convention class. **A verdict reached from the English
shape is a hypothesis; only the locale's siblings settle it.**

Rows are keyed `(string, locale)`: several of these strings are genuine LEAKs in the
locales *not* listed, and were translated there in the same pass.

| String | Kept in | Why |
|---|---|---|
| `After School / After YCC · 3:00–6:00` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `Junior Kindergarten` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Division name — every locale keeps it in the translated siblings (es `Junior Kindergarten · hasta las 2:00 pm`). |
| `Kindergarten` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Same: kept verbatim inside already-translated sibling labels in all nine. |
| `Learning Academy` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named in-house support programme. |
| `SAT EBRW — 2025` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | `EBRW` is a College Board code and the year is a figure — nothing translatable remains. |
| `Band / Strings / Choir` | `ar`, `bn`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Three ensemble names as printed in the course slot; the locales keep ensemble identifiers. |
| `Before School · 7:30–8:00` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `te` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `Options Program / Pathways Program` | `ar`, `bn`, `es`, `fr`, `hi`, `ht`, `it`, `te` | Two named support tracks, slash-joined. |
| `Spanish Immersion` | `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named programme — es keeps it inside its own translated sentence (`Pasan a 1–3 (Spanish Immersion)`). |
| `Transitional Kindergarten` | `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Same division-name class as Kindergarten / Junior Kindergarten. |
| `Gr 10–12` | `ar`, `es`, `fa`, `ht`, `it`, `te` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `Gr 11–12` | `ar`, `es`, `fa`, `ht`, `it`, `te` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `After School / After YCC · 3:00–6:00 pm` | `es`, `fr`, `hi`, `ht`, `it` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `Young Cougars Club (K) · 1:15–3:00 pm` | `es`, `fr`, `hi`, `ht`, `it` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `$1.00 / min` | `es`, `fr`, `ht`, `it` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `$10 / 10 min` | `es`, `fr`, `ht`, `it` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `96% — 38 AP Scholars with Distinction, 27 with Honor, 33 Scholars` | `fr`, `hi`, `it`, `te` | AP award-tier names; te/fr/it/hi keep the tier tokens (the te National Merit convention, generalised). |
| `Kindergarten · 2:00–3:00 pm` | `es`, `fr`, `ht`, `it` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `Kindergarten · 2:00–4:30 pm` | `es`, `fr`, `ht`, `it` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `Kindergarten · 2:00–6:00 pm` | `es`, `fr`, `ht`, `it` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `TK · 1:00–3:00 pm` | `es`, `fr`, `ht`, `it` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `TK · 1:00–4:30 pm` | `es`, `fr`, `ht`, `it` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `TK · 1:00–6:00 pm` | `es`, `fr`, `ht`, `it` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `**7** Semifinalists · **7** Finalists · **2** Commended · 1 Scholar, 1 College-Sponsored Scholar` | `fa`, `fr`, `te` | All-award-tier row with no trailing non-award prose — the te National Merit rule exactly. |
| `After Care 4:00–5:30 pm (TK–8)` | `es`, `ht`, `it` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `Before Care 7:30–8:45 am (TK–8)` | `es`, `ht`, `it` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `Football · Asst. AD Facilities` | `fr`, `it`, `te` | Sport name plus an abbreviated AD role title — both kept classes. |
| `Gr 1–5 · 2:55–4:30` | `es`, `ht`, `it` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `Gr 1–5 · 2:55–6:00` | `es`, `ht`, `it` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `Gr 1–5 · 3:00–4:30` | `es`, `ht`, `it` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `Gr 1–5 · 3:00–6:00` | `es`, `ht`, `it` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `JrK–Gr 8 · 3:00–6:00` | `es`, `ht`, `it` | Clock/label row where the locale keeps the grade token, the programme name and the am/pm marker — after the convention is applied nothing translatable remains. |
| `Asst AD · Boys Basketball` | `it` | Same: abbreviated AD title plus a team identifier. |
| `Governance / leadership` | `it` | it renders both words identically to English. |
| `Musical (Blumey)` | `es` | `Musical` is the same word in Spanish; `Blumey` is the award’s proper noun. |
| `SAT Math — 2025` | `fr` | fr renders `Math` identically; nothing to translate (es/bn/te/hi/it DO translate it and are in the worklist). |
| `Session 1` | `fr` | `Session` is the same word in French; the sibling `Session 2 of the flagship day camp.` translates only the trailing prose. |
| `Session 2` | `fr` | As above. |
| `Session 3` | `fr` | As above. |
| `Session 4` | `fr` | As above. |
| `Session 5` | `fr` | As above. |
| `Session 6` | `fr` | As above. |
| `Session 7` | `fr` | As above. |
| `Softball · MS Girls Basketball` | `ar` | Same: two team identifiers, middot-joined. |

### One English-side defect fixed in the same pass

`it` rendered the *rising-grade* vocabulary three different broken ways, none of which
either detector reports — the value differs from English, so both consider it translated:

```
"Rising K"          ->  "K in salita"              # literal 'uphill' — a mistranslation
"Rising 9th–12th"   ->  "In ingresso Rising 9th–12th"   # English word never removed
"Rising 1st–5th"    ->  "In ingresso 1st–5th"      # English ordinals inside Italian
```

All three were normalised to `in ingresso` with Italian ordinals across **73 entries**,
including ~30 full prose sentences in the Carmel card that also said `in salita` — fixing
only the labels would have left the card internally inconsistent. Verified in-browser:
0 occurrences of either defect remain on Carmel, Cannon or Gaston Day.

**Neither detector can see this class.** A wrong-but-not-English translation is invisible
to a tool that asks only *"is this still English?"* — the same gap `check:live` gate 3
closed for the content overlay.

## Reproducing this

```
node scripts/find_english_leaks.mjs --lang <code>     # per-locale review queue
```

Note the tool's default `--refs` is a **seven-locale list that excludes `hi` and `ar`** as
reference locales. Per-locale totals are unaffected, but any banding computed from it is
scored against seven peers, not eight — worth knowing before comparing a future count
against the numbers above.

---

# Phase 2 — what translating actually found (2026-08-23)

Phase 1 triaged **133 of the 147 as LEAK** and handed Phase 2 a worklist of
**174 (string, locale) edits**. Translating them changed that verdict substantially:
**100 were translated; 74 were reclassified as KEEPs.**

Every one of the 74 was reclassified for the **same reason the ledger already names as the
override** — per-locale internal consistency. Phase 1 scored each string on the
cross-locale test (*7–8 locales rendered this as prose, so it is prose*) without opening
the locale's own siblings. Phase 2 opened them, and in 74 cases the locale that "kept" the
string was following a convention it applies to the whole class.

**The lesson is about the method, not the strings.** The cross-locale diff is a good
*detector* and a poor *adjudicator*. It cannot see the one piece of evidence that decides
the call: how the same locale treats the string's siblings in the same card. Triage that
skips that lookup will over-report leaks at roughly the rate seen here — a 43% correction.

## Reclassified by locale, with the sibling evidence

| Locale | Kept | The convention that decided it |
|---|---|---|
| `te` | 35 | Keeps **all 12** bare National Merit award-tier strings (`**9** Semifinalists`, `34 Semifinalists · 33 Commended · …`), translating only when extra prose is attached (`— 17 in the 97th percentile or above`). Also keeps division/course titles (`Lower School Courses`, `Fine Arts electives`), bare sport names (`Swimming`, `Wrestling`, `Cross country / track`) and `drop-in` as a loanword. |
| `fa` | 14 | Keeps course-catalog titles and `visual.media[].detail` technique lists verbatim (`hand-building, wheel throwing, glazing, firing`), translating only running sentences. Same for arrow-sequence ladders (`Drawing & Painting beginner → intermediate → honors → AP`). |
| `fr` | 7 | Keeps **all 20+** `Sessions N, M` camp labels — `Session` is French. `FBLA, Euro Challenge, PD Economics Challenge — plus DECA` is four org names and `plus`, also French. |
| `it` | 5 | Keeps `Top-75 …` tier labels (all three), `grades N–M` as an identifier token (`per le grades 6–8`), and uses `Leadership` / `Governance` / `media` as Italian loanwords — so `Leadership / media` is already Italian. |
| `hi` | 5 | Keeps `Full Day …` category labels (all three), `Musical` as a loanword (translating only `Play` → `नाटक`), and `varsity` + `baseball` as loanwords. |
| `ar` | 3 | Keeps **11 of 12** Charlotte Catholic department names in Latin — only `World Languages` is translated. Translating these three would have made them the odd ones out in a single rendered card. |
| `bn` | 3 | Keeps `drop-in` as a loanword, so `Lower School · drop-in` has nothing left to translate. |
| `es` | 1 | `NCISAA, individual` — `individual` is spelled identically in Spanish. The correct translation is byte-identical to the English. |
| `ht` | 1 | Keeps `Top-75 National Universities` and `Top-75 Liberal Arts` as tier labels; `Top-75 Liberal Arts Colleges` is the same class. |

## The same string is a leak in one locale and a keep in another

`Cross country / track` is the clearest case: a **KEEP** in `te`, which keeps bare sport
names as roster identifiers, and a genuine **LEAK** in `hi`, which renders it
`क्रॉस कंट्री / ट्रैक`. Both are correct. A ledger keyed only by English text would have to
record this string twice with opposite verdicts — which is why every row above is keyed by
**(string, locale)**, never by string alone.

`Top-75 Liberal Arts Colleges` behaves the same way (KEEP in `it` and `ht`, translated by
`es`/`bn`/`te`/`fr`), as does `FBLA, … — plus DECA` (KEEP in `bn` and `fr`).

## Phase 1's one English-side defect is now translated

The repaired `St. Augustine Club` note shipped English in all nine locales at the end of
Phase 1 (its stamp was re-cut, blanking every translation). All nine are translated here,
and `check:runtime` moves 11,407 → **11,408 entries per locale** as a result.

## A build trap found in Phase 2 — the wrong overlay builder silently empties a file

`financial-aid-tuition.content` is the odd overlay: it stores a `blocks` **object** keyed by
hash, and its work file keys units under **`sections`**, not `strings`. Running the ordinary
`i18n_build_overlay.mjs` against it **exits 0 and writes `{"strings": []}`** — a
syntactically valid overlay holding nothing, which the runtime then falls back through to
English for all 70 blocks. Use `i18n_build_content_overlay.mjs` for this topic, and note it
takes `--topic financial-aid-tuition` **without** the `.content` suffix.

`check:live` catches the damage (gate 2), which is how it was found — but only after the
file was already overwritten.

## Three content blocks were translated in the SHIPPED file and English in the WORK file

Rebuilding `financial-aid-tuition.content` for `fr`/`it`/`hi` regressed three blocks per
locale (`92553f5e`, `78e448bd`, `df673496` — the Wayback tuition quotes) from good
translations to English, because the work file had never received them. The shipped overlay
was ahead of its own source.

This is the mirror image of the documented `check:runtime` blind spot: that check validates
the work file, so it reported green on both the stale-work-file state and the regression.
**`check:live` is the only check that saw it.** The work files now carry the translations,
so a future rebuild is safe — but the general lesson is that **a rebuild is not a no-op**:
diff the shipped overlay against `HEAD` after rebuilding, and treat any block you did not
intend to touch as a regression to investigate.

---

# The within-locale sibling ledger — 2026-08-23

`scripts/find_sibling_leaks.mjs` (`npm run i18n:siblings`) is the second detector in the
i18n kit, built by the `midband` plan. Where `find_english_leaks.mjs` compares **one string
across locales**, this one compares **one locale's string against its own siblings** in the
same rendered card. It exists because PR #190's retrospective concluded, after correcting
its own triage 74 times, that the cross-locale diff is **a good detector and a poor
adjudicator**: it cannot see the evidence that actually decides the call.

**It is documentation and a review queue, not a gate.** The script exits 0 always and is
deliberately **not** chained into `npm run build` — this repo has twice parked a checker at
a permanent non-zero and watched it stop being read.

## Why a second detector was needed — the 7+ blind spot, measured

`find_english_leaks.mjs` defaults to `--min 2`: it reports a string only if **≥2 reference
locales translated it**. A string that 7 or more of 9 locales keep almost never clears that
bar, so it **never enters that queue at all**. That is not a tuning choice; it is structural.

The sibling detector's first run surfaced **151 distinct strings** across 749 candidates.
Banding them by how many of the nine locales keep them:

| Cross-locale band | Distinct strings | Reachable by `i18n:leaks`? |
|---|---|---|
| 1–2 | 22 | yes — closed by PR #190 |
| 3–6 | 45 | yes |
| **7+** | **84** | **no — structurally invisible** |

**84 of 151 sit in the band PR #190 declared "no work warranted".** They are strings almost
every locale keeps, yet inside a single card each is a lone English cell among translated
siblings. The two detectors are **orthogonal on purpose**; their union is the coverage.

## The step-3 pin, and the one expectation that was wrong

The plan required the detector be pinned against PR #190's known answers in both
directions. Result: **three of four as predicted, and the fourth was the plan's error, not
the detector's.**

- ✅ Flags `Relax/Choice Time` in `es` (11 of 13 siblings translated).
- ✅ Does **not** flag `ar`'s Charlotte Catholic department names.
- ✅ Does **not** flag `fr`'s `Sessions N, M` labels.
- ❌ **Does** flag two `te` National Merit tier strings, which the plan said would indicate
  mis-grouping.

The detector is right and the ledger's earlier claim was over-broad. PR #190 recorded that
`te` "keeps **all 12** bare National Merit award-tier strings, translating only when extra
prose is attached." Re-measured, `te` keeps only **2** of the six rows in
`providence-day:transcript.merit`, and it **translated** a bare-looking sibling:

```
TRANS  "**7** Semifinalists · **16** Commended · 13 College Board National Recognition awards"
    -> "**7** Semifinalists · **16** Commended · 13 College Board National Recognition పురస్కారాలు"
KEPT   "**7** Finalists · **16** Commended · 8 College Board Achievement Scholars"
KEPT   "**9** Semifinalists"
```

The real convention is narrower and more precise: **`te` keeps the award-tier tokens
(`Semifinalists`, `Commended`, `Finalists`) and translates only trailing non-award prose**
(`awards` → `పురస్కారాలు`). The two kept rows have no trailing prose, so nothing remained
to translate. They are genuine KEEPs — reached by triage, not by the detector staying
silent. **A detector that stays silent proves nothing; one that flags and is then
adjudicated leaves a record.** That is the argument for this script.

## The standing conventions, decided once and applied to all nine

Settled here from what the already-translated instances actually do, rather than by
preference — the majority behaviour was checked before being adopted as the rule.

**1. Grade / time labels — translate the word, keep the clock and grade tokens
char-for-char.**

```
"Kindergarten · 2:00–6:00 pm"  ->  ar  "رياض الأطفال · 2:00–6:00 مساءً"
                                   te  "Kindergarten · మధ్యాహ్నం 2:00–సాయంత్రం 6:00"
"Gr 1–5 · 2:55–4:30"           ->  fr  "Niv. 1–5 · 2:55–4:30"
                                   hi  "कक्षा 1–5 · 2:55–4:30"
```

The grade word (`Gr`, `Grades`, `Kindergarten`) and the am/pm marker are prose and move.
The digits, the en-dash span and the `·` separator never do.

**2. Money and unit labels — the same rule.** The unit word translates; the figure is
copied char-for-char, and the currency stays USD.

```
"$95/week"     ->  es "$95/semana"   fr "$95/semaine"   ht "$95/semèn"
"$1.00 / min"  ->  hi "$1.00 / मिनट"  te "నిమిషానికి $1.00"
```

This does **not** reopen the converted-units question `CLAUDE.md` records (only `es`
converts `sq ft` today). That stays open and is out of scope here.

**3. Dates and session labels — the month name and the counter word translate; the numbers
do not.**

```
"Week 1 (Jun 8–11)"  ->  es "Semana 1 (8–11 jun)"   it "Settimana 1 (8–11 giu)"
"August 12, 2025"    ->  fr "12 août 2025"          ar "12 أغسطس 2025"
```

The phrase around the date translates with it — `by October 16`, `on or before Apr 16`,
`from June 1` — not just the month word. A bare date label (`Nov 2026`, `15 Sep`) is prose
too, never a code. Digits stay Western and range separators are copied char-for-char
(`June 1-5` → es `1-5 de junio`; the `-` never becomes `–`).

- **The one KEEP: a verbatim quote.** An English date may stay in a translation only if
  the English `text` holds it inside a quoted span (`"…"` / `“…”`) **and** the translation
  carries that same span verbatim. A quote the locale translated gets its dates translated
  too. The exemption is decided from the English text, never from a hash allowlist.
- **First of the month.** fr `1er`, it **`1º`** (the ordinal indicator U+00BA — never the
  degree sign `1°`), ht **`1ye <month>`** (never bare `1 <month>`). Both it and ht had
  drifted; the majority form won.
- **`npm run check:dates` enforces both**, and is chained into `npm run build`. It found
  750 English-form dates across all nine locales and 21 first-of-month drifts when it was
  written (2026-10-04, plan `datetranslate`), all fixed in the same PR.
- **`check:dates` sees only extracted strings.** A date in a field the extractor skips
  renders English in every locale and never reaches it. `npm run audit:daterender` (served
  build, real Chrome) is the render-site census that finds those: it found 54 per locale in
  the admissions deadline strip, stat tiles and one clubs service tile (2026-10-05, plan
  `figuredates`).

**4. The one exception that keeps rule 1 honest — a grade word followed by a SUBJECT noun
is a course title, not a grade tag.** `9th Grade History`, `Sixth Grade Bible`,
`5th Grade Math` and seven siblings are **KEEPs**: verified across all nine locales, **not
one translates any of them**. Without this carve-out the convention would have translated
ten catalog-matchable course titles.

## What the triage found

| | Count |
|---|---|
| Sibling candidates (749 rows) | **151 distinct strings** |
| Mid-band 3–6 substantive strings (≥15 chars, non-convention) | **151** |
| Verdict LEAK → Phase 2 worklist | **1,172 (string, locale) edits · 237 distinct** |
| Verdict KEEP → this ledger | **612 rows · 102 distinct** |

The dominant genuine-leak shape is a **department or subject-category name** sitting in a
list whose every sibling is translated — `Health & Fitness` beside a translated `Science`,
`English`, `Mathematics`; `Biblical Studies` beside eight translated departments;
`Library / Information Literacy` beside a translated `Physical Education`. The dominant
KEEP is a **proper noun or named award**.

One score-table case is worth naming because it is the cleanest defect the detector found:
in `gaston-day:wholeClass.scoreTables[0].rows`, five `SAT total — YYYY` rows are translated
and the two subscore rows — `SAT Math — 2025`, `SAT EBRW — 2025` — are not. Nothing about
those two is an identifier; they were simply skipped.

## An English-side bug this pass surfaced

`it` renders `Rising 9th–12th` as **`In ingresso Rising 9th–12th`** — the translation was
prepended without removing the English word. Left as-is for Phase 2 to fix with the rest of
the convention class; recorded here because it is a *translation* defect that neither
detector reports (the string is not identical to English, so both consider it done).

## The KEEPS — keyed by (string, locale)

PR #190 established that the same string is legitimately a **leak in one locale and a keep
in another** (`Cross country / track`: KEEP in `te`, real LEAK in `hi`). Every row is
therefore keyed by string **and** locale.

| English | Kept by | Why it is a keep |
|---|---|---|
| `— Class of 2022 · TO VERIFY` | `bn`, `fa`, `hi`, `ht`, `it`, `te` | Editorial provenance marker; the sibling that IS translated is the longer sentence form of it. |
| `"Although service is not a graduation requirement at Cannon, students' deep sense of com…` | `bn`, `hi`, `it`, `te` | Verbatim quotation from the school profile (ledger class, PR #190). |
| `"Due to the small class size and the college-bound nature of Covenant Day’s population, …` | `bn`, `te` | Verbatim quotation (already a bn/te ledger KEEP, PR #190). |
| `"multiple Scholastic Art Award winners"` | `bn`, `es`, `ht`, `te` | Verbatim quotation naming an award; quoting convention differs per locale (ledger, PR #190). |
| `(SEC · Big Ten · ACC · Big 12)` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Four named athletic conferences. |
| `**7** Finalists · **16** Commended · 8 College Board Achievement Scholars` | `te` | te keeps the award-tier tokens (Finalists/Commended/Scholars) and translates only trailing prose — this row has none. |
| `**9** Semifinalists` | `te` | Bare award tier with no trailing prose; nothing left to translate under the te convention. |
| `**College Application Bootcamp**` | `ar`, `bn`, `es`, `fr`, `hi`, `ht`, `it`, `te` | Named counselling-timeline milestone. |
| `**College Kick-Off**` | `hi` | Named counselling-timeline milestone, same class as College Application Bootcamp. |
| `~30,000 sq ft, 2022` | `it` | Figure plus unit — the open converted-units question, not this pass to settle (ledger, PR #190). |
| `~47,000 sq ft, 2022` | `it` | Figure plus unit. |
| `11 National Merit Commended Students (2025)` | `te` | Award-tier tokens under the te convention; the translated siblings carry non-award prose. |
| `2 National Merit Finalists (2025)` | `te` | Same as above. |
| `11 National Merit Commended Students (2026)` | `te` | Same as above (catholicprofile, 2026-11-05). |
| `7 National Merit Finalists (2026)` | `te` | Same as above (catholicprofile, 2026-11-05). |
| `2026 Blumey — Best Actress` | `bn`, `hi`, `te` | Named award category with its year. |
| `50,000 sq ft, 2001` | `it` | Figure plus unit. |
| `53,000 sq ft, 2001` | `it` | Figure plus unit. |
| `A Princess Castle Dollhouse Adventure` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named camp offering as printed in the catalog. |
| `ACC · Big Ten · Big 12 · SEC` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Four named athletic conferences. |
| `Acts and the Early Church + Case for Christ` | `ar`, `bn`, `fa`, `fr`, `hi`, `it`, `te` | Named curriculum units; the sibling prose keeps them verbatim inside a translated sentence ("পড়ানো হয় Acts and the Early Church"). |
| `Advanced Topics` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named course category (the "AT" in school-designed AT courses); catalog-matchable. |
| `AFAR International Research` | `ar`, `bn`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named programme (AFAR); catalog identifier. |
| `After School Program · 3:00–6:00 · $3,784/yr` | `fa`, `hi`, `it` | Programme name, clock span and a figure — the grade/time convention leaves nothing. |
| `Apple Distinguished School` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named Apple certification. |
| `Art Studio I–IV` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Course code with roman-numeral range; catalog-matchable. |
| `Arts Jam · Cabaret` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named season events. |
| `Assoc. Director` | `te` | Bare Director job title; te keeps the class (ledger, PR #190). |
| `Athletic Director` | `bn`, `fr`, `hi`, `te` | Standing ledger KEEP (2026-08-19) — the per-locale-consistency override. |
| `Battle of the Books` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named competition. |
| `Blumey Best Show` | `bn`, `fr`, `hi`, `ht`, `it`, `te` | Named award category. |
| `Camp Victor · 8:30am - 3:30pm` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named camp plus a clock span. |
| `Charger Chill Day Camp · 8am–5pm` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named camp plus a clock span. |
| `Christians in Theatre Arts (CITA)` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named organisation with its acronym. |
| `College Counselor` | `te` | Bare job title beside a kept Director; same class. |
| `College Essay Bootcamp` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named camp offering. |
| `Cross Country / Track` | `fa`, `hi`, `te` | Bare sport names as roster identifiers (ledger precedent, PR #190). |
| `DECA, Debate, Model UN, Latin Club` | `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Four organisation names in a list. |
| `Digital Art and Graphic Design` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Course-catalog title in a media list. |
| `Digital Art, Graphics, and Anime` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Course-catalog title in a media list. |
| `Director of Athletics` | `bn`, `fr`, `hi`, `it`, `te` | Same class as Athletic Director; bn/te keep bare Director titles in Latin (ledger, PR #190). |
| `Edinburgh Fringe` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named festival. |
| `Family Individualized Tuition (FIT)` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named diocesan tuition programme with its acronym. |
| `February One Scholarship (NC A&T)` | `bn`, `fr`, `hi`, `ht`, `it`, `te` | Named scholarship. |
| `Friends of the Arts` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named parent volunteer organisation. |
| `Gatorade Player of the Year` | `ar`, `bn`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named national award. |
| `Gatorade Players of the Year` | `ar`, `bn`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named national award, plural. |
| `Girls Basketball` | `fa`, `fr`, `hi`, `it` | Bare sport name as a roster identifier. |
| `Governor’s School` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named NC state programme. |
| `Gr 1–4 · Bridge 2:40–3:35` | `es`, `ht`, `it` | Same shape as above. |
| `hand-building, wheel throwing, glazing, firing` | `fa` | Technique list in visual.media[].detail — fa keeps these verbatim by convention (ledger, PR #190). |
| `Health Occupations Students of America` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Official national organisation name (HOSA); the club catalog keeps org names verbatim. |
| `History 7: A More Perfect Union` | `bn` | Course title; the sibling History 6 keeps its "History 6:" prefix in Latin too, translating only the descriptive tail — same shape, and bn did translate that tail elsewhere. Catalog-matchable title. |
| `Hoffman Riley Court` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named venue. |
| `Improv & Musical Review` | `fr`, `it` | Named enrichment offering (already a fr/it ledger KEEP, PR #190). |
| `JK–K · Bridge 2:20–3:15` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Grade tokens plus a clock span, and Bridge is a named programme; per the grade/time convention nothing translatable remains. |
| `Johnson Scholarship, Washington & Lee (2026)` | `bn`, `es`, `fr`, `hi`, `ht`, `it`, `te` | Named scholarship at a named university. |
| `Junior Classical League chapter` | `te` | Named national organisation; "chapter" alone is not enough to make the string prose. |
| `Latin Arts Association` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named parent/faculty organisation. |
| `Leadership / media` | `it` | Both words are Italian loanwords already; the correct rendering is byte-identical (ledger precedent, PR #190). |
| `Lower School · PS–4th` | `bn`, `fr`, `hi`, `it`, `te` | Division identifier plus a grade token; the translated siblings all carry an extra prose word (weekly enrolment, drop-in). |
| `Lower School (JK–4)` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Division identifier with its grade span. |
| `Lower School (JrK–4)` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Division identifier with its grade span. |
| `Lower School (TK–5)` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Division identifier with its grade span; kept in Latin by every locale. |
| `McDonald's All-Americans` | `ar`, `fa`, `fr`, `hi`, `it`, `te` | Named national honour. |
| `Metrolina Athletic Conference` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named athletic conference. |
| `Middle School · 5th–8th` | `bn`, `fr`, `hi`, `it`, `te` | Same shape as above. |
| `Middle School (5–8)` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Division identifier with its grade span. |
| `Middle School (6–8)` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Division identifier with its grade span. |
| `Mike Hazel, NSCA CSCS.` | `es`, `fr`, `ht`, `it`, `te` | Person name plus certification acronyms. |
| `Mock Trial art 2nd NC` | `te` | Named competition plus a rank token; the sibling ranks (Chess 2nd place) that te translated carry a full word it could translate. |
| `Musical (Upper School)` | `bn`, `es`, `hi`, `it`, `te` | "Musical" is a loanword in these locales (hi ledger precedent, PR #190) and Upper School is a kept identifier. |
| `NASCAR Cup Series` | `ar`, `bn`, `fr`, `hi`, `ht`, `it`, `te` | Named racing series. |
| `National Honor Society (28 in ’25), Global Studies Diploma, Acclaim Scholars` | `bn` | Three named programmes/awards (already a bn ledger KEEP, PR #190). |
| `NC Mr. Basketball` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named state award. |
| `NC Mr. Football + All-Americans` | `ar`, `fr`, `hi`, `ht`, `it`, `te` | Named state award plus a named national honour. |
| `P.E. — Dancercise II` | `es` | Course code with a roman numeral and a coined brand word (Dancercise); catalog-matchable. |
| `Patriot Athletic Hall of Fame` | `ar`, `bn`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named school hall of fame. |
| `Promoting Respect, Inclusion and Safety for Sexual Minorities` | `bn`, `es`, `fr`, `hi`, `ht`, `it`, `te` | Official club name (PRISM) spelled out as printed. |
| `QuestBridge Scholar → Stanford` | `bn`, `fr`, `hi`, `ht`, `it`, `te` | Named programme plus a university name; the arrow is punctuation. |
| `Restoration & Sustainability` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named Covenant Day high-school department with its own director — the sibling prose calls it "a named department". |
| `Scholastic Art Awards` | `ar`, `bn`, `es`, `fr`, `hi`, `ht`, `it`, `te` | Named national award programme. |
| `Science Olympiad, Envirothon, Battle of the Books, Model UN` | `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Four named competitions. |
| `SMU Hunt Leadership Scholars Program` | `ar`, `bn`, `es`, `fr`, `hi`, `ht`, `it`, `te` | Named scholarship programme. |
| `Spanish I / French I / Mandarin I` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Course codes with roman numerals — a family matches these against the published catalog. |
| `Speech and Debate` | `ar` | Club name; ar keeps club identifiers in Latin, translating only the descriptive columns beside them. |
| `Spotlight on the Arts` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named recurring event. |
| `St. Augustine Scholars Program` | `ar`, `bn`, `es`, `fr`, `hi`, `ht`, `it`, `te` | Named school programme. |
| `Strength & Conditioning` | `bn`, `hi`, `it`, `te` | Role label already triaged and settled 2026-08-19 (PR #151) — bn/it keep it. |
| `Strength of America Award` | `ar`, `bn`, `fr`, `hi`, `ht`, `it`, `te` | Named award. |
| `Students Advocating for Gender Equality` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Official club name as printed in the catalog. |
| `Studio Art · Art History · Music Theory` | `ar`, `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Three AP course-catalog titles separated by middots. |
| `Studio Art (2-D & 3-D) · Art History` | `fa`, `hi`, `it` | Course-catalog titles with their dimension qualifiers. |
| `Super Women's Affinity Group` | `ar`, `bn`, `fr`, `hi`, `it`, `te` | Official affinity-group name as printed. |
| `The Educational Resource Program` | `fr` | Named in-house programme (already a ledger KEEP for fr, PR #190). |
| `Tuition Protection Program · $250/yr` | `it` | Named programme plus a figure; the translated siblings are common-noun fee names (Enrollment fee, New family fee). |
| `Ultimate Frisbee` | `ar`, `bn`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Sport name — the roster convention keeps bare sport names as identifiers (ledger precedent: te sport names, PR #190). |
| `Upper School Musical` | `hi` | Same as above — hi keeps Musical as a loanword and Upper School as an identifier. |
| `USA Lacrosse All-Americans` | `ar`, `fr`, `hi`, `ht`, `it`, `te` | Named national honour. |
| `varsity baseball` | `hi` | hi keeps varsity and baseball as loanwords (ledger, PR #190). |
| `Volleyball · Guidance Director` | `fr` | Sport name plus a bare Director title — both kept classes. |
| `Wachovia / Wells Fargo Cups` | `es`, `fr`, `ht`, `te` | Named state trophy under both sponsor names. |
| `Wells Fargo Cup` | `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named state trophy. |
| `Wells Fargo Cups` | `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Named state trophy, plural. |

## Reproducing this

```
npm run i18n:siblings -- --lang <code>          # the within-locale review queue
npm run i18n:leaks    -- --lang <code>          # the cross-locale review queue
```

Run **both**. Neither is a superset of the other, and the 84 strings above are the proof.
The full triage record and the Phase 2 worklist are in `.claude/plans/midband-data/`.

# The residual cross-locale leak ledger — 2026-08-24

The third and final triage pass over the cross-locale leak queue (`leakresidual`, after
#190 and #193). It closes the thread: every leak-shaped string is now either translated or
recorded here with a reason.

## What the pass actually measured — the plan's Context did not reproduce

The plan predicted **106** leak-shaped strings, concentrated as `ar 38` and
`financial-aid-report 36`. Re-measuring the same filter (kept ≤2 locales, ≥2 translated,
≥15 chars) over all nine work files gives **70**, with **`ar 3`** and
**`financial-aid-report 1`**.

Every other locale matched almost exactly — `te` 32 (plan: 33), `fa` 16, `it` 10, `fr` 10,
`hi` 7, `bn` 6, `ht` 1 — so this is two specific wrong figures, not a general drift.

It is **not** stale data. `financial-aid-report.ar.json` has not been modified since PR
#150, well before either prior triage pass, so nothing translated those 36 away in the
meantime; and the raw unfiltered detector output for `ar` contains exactly one
`financial-aid-report` row. Recorded because a future pass reading only the plan would
otherwise go looking for 36 leaks that were never there.

## The result

| | Count |
|---|---|
| Leak-shaped rows (topic + string) | **70** |
| Already settled by #190 / #193 | **24** |
| Genuinely untriaged `(string, locale)` pairs | **59** |
| Verdict LEAK → Phase 2 worklist | **9** |
| Verdict KEEP → this ledger | **50** |

**LEAK : KEEP is 1 : 5.56** — a higher keep ratio than either prior pass, which is the
expected shape for the tail of a queue: the easy leaks were taken first, and what is left
is dominated by per-locale conventions. The plan predicted this ("the translatable subset
is likely well under half"); it is not a sign the pass was wasted. A recorded KEEP is a
permanent result — it stops a fourth pass re-triaging the same string.

## Five provisional LEAK calls this pass overturned by measurement

Recorded because each looked like an obvious leak from the cross-locale view and was not.
This is the fourth consecutive pass where the cross-locale majority argued for the wrong
verdict.

| String | Locale | Looked like | Why it is a KEEP |
|---|---|---|---|
| `53,000 sq ft, 2001` and 3 siblings | `es` | 7 locales translate the unit word | The unit token was **deliberately restored to English by PR #194** (`unitrevert`) the previous day. Translating it would re-litigate a decision the user had just settled. |
| `NCISAA, individual` | `es` | 8 locales translated it | `individual` is spelled identically in Spanish — the correct translation is byte-identical to the English. |
| `Fine Arts electives`, `Innovation electives`, `Personal Skills electives` | `fa` | department names are translated 69/78 in `fa` | Measured across every `fa` topic: **7 of 7** elective-*category labels* are kept (`Arts Electives`, `Physical Activity Electives`, `Core Content Electives`). The 131 "translated" matches are long sentences that merely contain the word. |
| `Drawing & Painting beginner → … → AP`, `AP Music Theory; AP art courses …` | `fa` | contains connective prose 5 locales translated | `fa` keeps **17 of 17** course/ensemble roster lines in `ladder.divisions[].items[]`. Confirms the #193 ledger row. |
| `Cross country / track` | `te` | 8 locales translated it | Already recorded in #193: `te` keeps bare sport names as roster identifiers. |

**A method note.** The `fa` `visual.media[].detail` row in #193's table — "keeps technique
lists verbatim" — does **not** hold: `fa` translates **48 of 54** of them, including the
directly comparable `clay, plaster, wood, glass, metal and mixed media`. The three Cannon
entries are therefore genuine leaks. A convention claim in this ledger is only as good as
the count behind it; re-measure before reusing one.

## The KEEPS — keyed by (string, locale)

Keyed by string **and** locale, per the rule #190 established.

| English | Kept by | Why it is a keep |
|---|---|---|
| `Interdisciplinary Studies` | `ar` | Charlotte Catholic department name. `ar` keeps **6 of 6** department names at this school in Latin, though it is mixed globally (31 kept / 47 translated) — the convention is per-school. |
| `Visual and Performing Arts` | `ar` | Same Charlotte Catholic department-name class. |
| `Dual Enrollment` | `ar` | Same Charlotte Catholic department-name class. |
| `Lower School · drop-in` | `bn`, `te` | `drop-in` is a loanword in both; the rest is a division name they also keep. 4 of 4 sibling cost labels kept in each. |
| `Middle School · drop-in` | `bn`, `te` | Same class. |
| `Drop-in (YCC & After School)` | `te` | Same class — `drop-in` loanword plus two proper nouns. |
| `FBLA, Euro Challenge, PD Economics Challenge — plus DECA` | `bn`, `fr` | Four organisation names and `plus`, which is also French (ledger #193). |
| `53,000 sq ft, 2001` | `es` | Unit token deliberately restored to English by PR #194 (`unitrevert`), settled 2026-08-24. |
| `50,000 sq ft, 2001` | `es` | Same — PR #194. |
| `~30,000 sq ft, 2022` | `es` | Same — PR #194. |
| `~47,000 sq ft, 2022` | `es` | Same — PR #194. |
| `NCISAA, individual` | `es` | `individual` is spelled identically in Spanish. |
| `Fine Arts electives` | `fa`, `te` | Elective-category label; `fa` keeps 7 of 7 such labels, `te` keeps course/division titles (#193). |
| `Innovation electives` | `fa`, `te` | Same class. |
| `Personal Skills electives` | `fa`, `te` | Same class. |
| `Upper School course access` | `fa`, `te` | Course-title slot beside kept siblings `Honors Level Courses` / `Advanced Seminar Courses`. |
| `Drawing & Painting beginner → intermediate → honors → AP; Art & Design beginner → AP; AP Art History` | `fa` | Course-roster line; `fa` keeps 17 of 17 in this field. |
| `AP Music Theory; AP art courses including AP Sculpture; IB art courses including IB Theatre Arts` | `fa` | Same roster class — predominantly AP/IB course codes. |
| `Sessions 3, 4, 7` | `fr` | `Session` is French; `fr` keeps **24 of 24** camp session labels. The translation would be a no-op. |
| `Sessions 4, 5, 7` | `fr` | Same class. |
| `Sessions 1, 2, 5, 6` | `fr` | Same class. |
| `Sessions 2, 3, 4, 5, 6` | `fr` | Same class. |
| `Sessions 1, 2, 4, 5, 7` | `fr` | Same class. |
| `Sessions 2, 4, 5, 7` | `fr` | Same class. |
| `Full Day - Farm` | `hi`, `te` | Category label; both keep the whole `Full Day` family (#193). |
| `Full Day (STEM)` | `hi`, `te` | Same class. |
| `One-Acts (NCTC)` | `hi`, `it` | Festival-format name sitting beside its NCTC organiser; both treat it as an identifier. |
| `Top-75 Liberal Arts Colleges` | `ht`, `it` | Tier label; both keep the whole `Top-75` family (#193). |
| `Lower School Courses` | `te` | Division title; `te` keeps these (#193). **Note the asymmetry:** the same string is a genuine LEAK in `fa`, whose two sibling division titles are translated. |
| `History / Social Studies` | `te` | Division/course title; `te` keeps these (#193). Also a LEAK in `fa` — same asymmetry. |
| `Cross country / track` | `te` | Bare sport name as a roster identifier (#193). |
| `**6** Finalists · **16** Commended · 1 National Merit Scholar ([name withheld] ’24)` | `te` | Bare National Merit award-tier string — see the convention below. |
| `25 Semifinalists · 34 Commended · 7 National Hispanic Scholars` | `te` | Same class. |
| `34 Semifinalists · 33 Commended · 2 National Achievement Semifinalists` | `te` | Same class. |
| `**14** Finalists · **48** Commended Scholars` | `te` | Same class. |
| `**16** Finalists · **45** Commended Scholars` | `te` | Same class. |
| `2 National Merit Finalists · 11 Commended Students` | `te` | Same class. |
| `**11** Semifinalists · **13** Commended` | `te` | Same class. |
| `**7** Semifinalists · **8** Commended` | `te` | Same class. |

## The `te` National Merit convention, measured rather than inferred

The plan flagged this cluster as a trap, and it was — but the evidence is unambiguous once
counted. Across `college-support.te.json`, **47 of 47** entries containing `Semifinalist`,
`Commended`, `Finalist` or `National Merit` keep those award terms in Latin, including
inside rows that are otherwise fully translated:

```
"**12** Semifinalists · **18** Commended — all named in the school's own announcement"
  te  "**12** Semifinalists · **18** Commended — పాఠశాల స్వంత ప్రకటనలో అందరి పేర్లూ ఉన్నాయి"
```

`te` translates the **connective prose** and never the award term. A row that is *only*
award terms and figures therefore has nothing left to translate, which is exactly why the
eight bare rows above are kept while their siblings are not. One convention decision, eight
rows — not eight independent judgments.

## Reproducing this

```
npm run i18n:leaks    -- --lang <code> --refs <the other eight>
npm run i18n:siblings -- --lang <code>
```

Note the cross-locale detector's default `--refs` list omits `hi` and `ar`; pass all eight
others explicitly or those two locales never act as references. The full triage record,
the verdicts and the Phase 2 worklist are in `.claude/plans/leakresidual-data/`.

## Phase 2 (2026-08-24) — one more row reclassified at translation time

Translating the nine-row worklist produced **eight** translations and **one further
KEEP**. The reclassified row is worth recording, because it is the fourth consecutive pass
in which a LEAK verdict did not survive contact with the locale's own siblings.

| Value | Locale | Verdict | Reason |
|---|---|---|---|
| `Football QBs · Game Day Coordinator` | `te` | **KEEP** (was LEAK) | Both halves fall in `te` keep classes independently. Every bare job title in `sports.te.json` is kept Latin — `Director of Athletics`, `Athletic Director`, `Associate Athletic Director`, `Football Program Director`, `Director of Sports Performance`, `Strength & Conditioning` — and `Football` itself is kept in **20 of 25** entries containing it. Translating this one would have made it the locale's only Telugu-rendered `Game Day Coordinator`, the same defect the ledger already records for `bn`'s `Director of Counseling Services`. |

**What made the call decidable was measuring the middot class rather than eyeballing it.**
The `role` field's `sport · JobTitle` values split **6 kept / 6 translated**, so "does `te`
keep middot roles?" has no answer — but the six translated ones agree exactly on the rule:
*the sport name is translated, the job title stays Latin* (`Volleyball · Assistant AD` →
`వాలీబాల్ · Assistant AD`; `Wrestling · Director of S&C` → `రెజ్లింగ్ · Director of S&C`).
Applying that rule to `Football QBs · Game Day Coordinator` returns the string unchanged,
because its sport half is one `te` keeps. A 6/6 split is not an absence of convention; it
is a convention operating on a part of the string rather than the whole of it.

## The eight translated, and the sibling each was derived from

No rendering here was invented — each copies a form the same locale had already settled in
the same work file.

| Locale | Value | Rendering | Derived from |
|---|---|---|---|
| `fa` | `Lower School Courses` | `درس‌های Lower School` | `Middle School Courses` → `درس‌های Middle School`; division name stays Latin as a searchable identifier. |
| `fa` | `History / Social Studies` | `تاریخ / مطالعات اجتماعی` | Same department's `Core Academics` → `دروس اصلی`, `Structured Literacy` → `سوادآموزی ساختارمند`. `fa`'s Latin holdouts there are acronyms (`STEAM`), not subject names. |
| `fa` | `drawing, painting, printmaking, digital production` | `طراحی، نقاشی، چاپ دستی، تولید دیجیتال` | `Visual arts span drawing, painting, printmaking…` → `…طراحی، نقاشی، چاپ دستی…` in the same file. |
| `fa` | `graphic design, commercial illustration, photo manipulation, video` | `طراحی گرافیک، تصویرسازی تجاری، دستکاری عکس، ویدیو` | Sibling `cannon:visual.media[1].detail` list form, Persian comma `،`. |
| `fa` | `CAD, woodworking, metalworking, textiles, 3D printing, laser, CNC` | `CAD، نجاری، فلزکاری، منسوجات، چاپ سه‌بعدی، لیزر، CNC` | Near-identical sibling `CDE runs CAD, woodworking, metalworking…` → `CAD، نجاری، فلزکاری، … منسوجات، چاپ سه‌بعدی، برش لیزری و فرزکاری CNC`. `CAD`/`CNC` kept, craft terms translated. |
| `te` | `current listing` | `ప్రస్తుత జాబితా` | `guideYear` siblings are bare figures (`2025-26`), so no keep-convention applies; all eight other locales translate it. |
| `te` | `Honors Euclidean geometry.` | `Honors యూక్లిడియన్ జ్యామితి.` | Sibling descriptions keep `Honors` as a Latin token inside translated prose: `…యొక్క honors ట్రాక్.` |
| `te` | `conference Coach of the Year` | `కాన్ఫరెన్స్ Coach of the Year` | Direct sibling `PTR national Coach of the Year` → `PTR జాతీయ Coach of the Year`: award name Latin, modifier translated. |

**The `fa` `visual.media[].detail` correction from Phase 1 held up.** #193's ledger row
claiming `fa` "keeps technique lists verbatim" is wrong — `fa` translates **48 of 54** of
them, so the three Cannon entries were genuine leaks. Two rows in that column remain
legitimate keeps (`Digital Art and Graphic Design`, `hand-building, wheel throwing,
glazing, firing`); they are proper-noun course names and a term-of-art sequence, and were
settled by the earlier passes.

---

# capsleaks (PR pending, 2026-08-24) — the ALL-CAPS blind spot

## The bug: both detectors skipped every ALL-CAPS string

`find_english_leaks.mjs` and `find_sibling_leaks.mjs` carried the identical line
`if (!/[a-z]/.test(en)) continue`, on the theory that a string with no lowercase is an
acronym or code. **ALL-CAPS section headings are prose**, so `AVERAGE IS NOT MEDIAN`,
`HOW AID IS FUNDED` and `ALL AID IS NEED-BASED` were invisible to *both* tools — and
therefore to the three triage passes (#190, #193, #196) that each reported the tail clean.

Removing the skip surfaced **54 leaks across 59 (string, locale) edits**, 49 of them `ar`.

## The open question — is `ar` keeping Latin headings a convention? — answered NO

The plan flagged that 37 findings in one locale and one topic could be one decision
rather than 37. Measured in `financial-aid-report.ar.json`, it is not:

| Measure | Count |
|---|---|
| lowercase strings `ar` translated | 789 of 802 (98%) |
| ALL-CAPS strings `ar` translated | 14 |
| ALL-CAPS strings `ar` kept | 69 (26 of them bare figures like `$2.5K`, `3×`, `10%`) |

A blanket convention cannot produce that split, and two pairs settle it outright:
`ar` **translated** `ALL SCHOOL AID IS NEED-BASED` but **kept** `ALL AID IS NEED-BASED`;
it translated `NOT PUBLISHED — SEVEN CONTRACT & PAYMENT QUESTIONS` but kept
`NOT PUBLISHED — SIX ITEMS`. That is arbitrary coverage, i.e. the blind spot — not a rule.

## Consensus separates prose from codes; shape cannot

The plan predicted this and the re-measurement confirmed it. Bucketed by how many of the
eight other locales translated the same ALL-CAPS string:

| Consensus | Items | What they are |
|---|---|---|
| 8 of 8 | 48 | prose headings |
| 7 of 8 | 6 | prose headings |
| 6 of 8 | 2 | prose headings |
| 5 of 8 | 2 | grade-band codes (`JK & K`) |
| 4 of 8 | 2 | `K-12 (AM), K-8 (PM)` |
| 3 of 8 | 3 | year abbreviations (`'23–24`) |
| 2 of 8 | 7 | clock times (`7:30 AM–5:30 PM`) |

`JUN–AUG` is the case that proves the point. The plan cited it as the archetypal *code*
that a shape test cannot separate from `SEMIFINAL` — but **8 of 8 locales translate the
month abbreviations**, so it is prose. No shape test would ever have found it; consensus
did. Keep `--min` as the filter and never re-add a shape filter.

## The lowercase tail is EXHAUSTED — 64 candidates, 64 keeps, 0 leaks

The plan budgeted for a ~1:6.4 leak:keep ratio on the lowercase half. The real ratio is
**0 leaks : 64 keeps**, and **55 of the 64 were already ledgered** by #190/#193/#194/#196.
Three passes have now converged: the lowercase tail at >=6/8 consensus is fully triaged,
and re-running it costs a pass and yields nothing. **The two halves invert each other** —
the caps half is 100% leak because nothing had ever looked at it, the lowercase half is
100% keep because three passes already had.

The nine not previously ledgered are recorded below; each is resolved by a class rule an
earlier pass had already established, not by a fresh judgement.

## The KEEPS — keyed by (string, locale)

| Value | Locale(s) | Reason |
|---|---|---|
| `"Due to the small class size and the college-bound nature of Covenant Day’s population, we…` | `bn`, `te` | Verbatim attributed quotation from the school profile. fr keeps the English wording and merely swaps to French guillemets, signalling the quote-stays-in-original intent; bn/te keeping it whole is the same call. |
| `Athletic Director: Jim Rhodes. Assistant AD: Crystal Rhodes.` | `te` | te keeps every bare job title in sports.te.json Latin (`Athletic Director`, `Assistant AD`) — the same class the ledger settled for `Football QBs · Game Day Coordinator` (#196). Names are proper nouns. |
| `Full Day - Farm` | `te`, `hi` | Already ledgered (#193) — category label. |
| `Full Day (STEM)` | `te`, `hi` | Both keep the whole `Full Day` category-label family (#193); `Full Day - Farm` is already ledgered. |
| `Improv & Musical Review` | `fr`, `it` | `Improv`, `Musical` and `Review` are all loanwords in both locales — the translation would be near-identical. |
| `Middle School · drop-in` | `bn`, `te` | Exact twin of the ledgered `Lower School · drop-in`: bn and te both keep `drop-in` as a loanword, leaving nothing to translate. |
| `One-Acts (NCTC)` | `it`, `hi` | Festival entry plus its sanctioning-body acronym; it/hi treat the programme name as an identifier. |
| `Upper School course access` | `te`, `fa` | te keeps division/course titles as roster identifiers and fa keeps course-catalog titles verbatim — both ledgered classes (#193). |
| `Upper School Musicals` | `hi` | Plural twin of the ledgered `Upper School Musical`: hi keeps `Musical` as a loanword and `Upper School` as an identifier. |
| `JUN–JUL` | `es` | the correct Spanish abbreviation is byte-identical to the English. es translates the sibling `JUN-AUG` to `JUN-AGO`, where the letters differ. |

Plus **55 strings already ledgered by an earlier pass** and re-confirmed here — they are
listed in the #190/#193/#194/#196 tables above and are not duplicated.

## Bare figures are not leaks, and the filter already excludes them

Dropping the caps skip does surface `$2.5K`, `3×`, `10%`, `—` and similar. None reached
the worklist: they are kept by every locale, so their consensus is 0/8 and the >=6/8
threshold removes them without a shape rule. This is the same point as `JUN–AUG`, from
the other direction.

## The `--refs` default omitted `hi` and `ar`

`find_english_leaks.mjs` defaulted to `es,fr,it,te,bn,fa,ht` — so `hi` and `ar` never
acted as reference locales and their agreement was invisible. With `ar` holding 49 of
this pass's 59 edits, that compounded the caps skip: the findings were hidden twice over.
The default is now every other shipped prose locale.

## Reproducing this

```
npm run i18n:leaks -- --lang ar        # refs now default to all eight others
npm run i18n:siblings -- --lang ar
```

The worklist and every sibling rendering are committed at
`.claude/plans/capsleaks-data/`.

## Phase 2 (2026-08-24) — 58 translated, one row reclassified at translation time

The 54-string / 59-edit worklist produced **58 translations** and **one further KEEP**.
That makes it the **fifth consecutive pass** in which a LEAK verdict did not survive
contact with the locale's own siblings — the rate is now stable enough to plan for.

| Value | Locale | Verdict | Reason |
|---|---|---|---|
| `#28 NATIONAL` | `fr` | **KEEP** (was LEAK) | `NATIONAL` is the same word in French, so the correct French rendering is byte-identical to the English. The detector compares bytes, not meaning, and cannot tell a cognate from a leak. |

**The evidence was a sibling that was already a deliberate identical-keep.** `sports.fr.json`
holds `'National' -> 'National'` — translated, and translated to itself. The neighbouring
tag `#4 IN 6A` → `#4 EN 6A` shows what `fr` *does* change in this slot: the connector word,
never `NATIONAL`. The other three Latin locales all translate it (`es` `NACIONAL`, `it`
`NAZIONALE`, `ht` `NASYONAL`), which is exactly why the cross-locale majority read `fr` as
the odd one out — the majority is measuring vocabulary distance, not correctness.

**The general form of this trap: a cognate is indistinguishable from a leak by byte
comparison.** It will recur for any Latin-script locale sharing a word with English, and it
is the one leak class where the detector's core test is structurally unable to decide. The
check is cheap — look for the bare word already translated-to-itself in the same file — and
worth running before translating any short ALL-CAPS Latin-script candidate.

## What Phase 2 verified that Phase 1 could not

`ALL-CAPS leak-shaped strings remaining: 0` at the pass's own threshold (≥15 chars, ≥6 of
8 translated, ≥1 locale keeping) — the class this plan opened is closed. The lowercase tail
re-measures at 64 leak-shaped strings, all 64 already ledgered as KEEPs and **0 new**.

A browser check in headed Chrome (`ar`, panels force-expanded, 155k rendered chars) found
**0 of 9** probed English headings still on the page and confirmed the Arabic renderings in
place, with figures (`3,683,971 US$`, `13,695 US$`, `≈21%`, `2017–18`) correctly isolated
and `Form 990` / `Report on Philanthropy` correctly left Latin.

**One measurement trap worth recording for the next pass.** A first browser probe reported
`5/8` Arabic renderings found and looked like a partial failure. It was not: these headings
are **per-school**, and three of the eight belong to Charlotte Christian and Davidson Day,
not the Providence Day page being probed. Re-probed on their owning pages, all three
render. Check the `at` paths before reading a MISS as a defect — a heading absent from a
page it was never on is not evidence of anything.

## Follow-up (2026-08-24) — 35 more leaks the CONSENSUS detector cannot see by design

PR #197 ran only `i18n:leaks` (cross-locale consensus). Running `i18n:siblings`
(within-locale) as the plan's step 5 actually required surfaced **four more prose strings,
35 (string, locale) edits**, and exposed a structural limit worth stating plainly.

**The cross-locale detector needs ≥6 locales to have translated a string before it will
flag the holdouts. A string that almost every locale keeps therefore scores far below any
threshold and is invisible — the more widespread the leak, the less visible it is.**

| String | topic | kept by | why it is a leak |
|---|---|---|---|
| `KINDERGARTEN – GRADE 5` | course-offerings | **9 of 9** | same 3-item card as `GRADES 9 – 12`, which all 9 translate |
| `GRADES 6 – 8` | course-offerings | **9 of 9** | ditto |
| `ENROLLMENT ALSO DIVERGES` | financial-aid-report | 8 of 9 | its sibling tag `NOT PUBLISHED` → `غير منشور`; its own `body` fully translated |
| `REQUIREMENT` | student-clubs | **9 of 9** | see below |

`GRADES 6 – 8` and `KINDERGARTEN – GRADE 5` are the sharpest case: **three grade bands in
one card, and every locale translated exactly one of them.** That is not a convention — a
convention would be consistent across the three. Confirmed in a browser: the Spanish
Carmel Christian page rendered the kicker `KINDERGARTEN – GRADE 5` directly above the
Spanish heading *Asignaturas de Lower School*.

### `REQUIREMENT` — and a stale source comment that argued the wrong way

`ClubsProgram.tsx` renders `f.label ?? t(FLAG_LABEL_KEY[f.kind])`, and its comment claims
*"no school's data sets a `label`… so this constant, not the overlay, is what a reader
actually sees."* **`clubsPrograms/gaston-day.ts:72` sets one.** It is the only school that
does, so the comment describes the pattern correctly and the exception not at all — and
following it would have filed a live reader-visible leak as a dead field.

The consequence: every other school renders the localized chrome key
(`INDIVIDUAL — NO ES UN CLUB`), while Gaston Day's hardcoded `label` overrode it with
English in all nine locales. Translated at the overlay layer, matching each locale's own
register for that chip — caps for the Latin locales, normal script otherwise.

**The general lesson: verify a "does this render?" claim in a browser, not from a comment.**
A comment is evidence about the code when it was written.

### Method note for the next pass

**Run both detectors — they answer different questions and neither subsumes the other.**
Cross-locale consensus finds *one locale out of step with eight*; within-locale siblings
find *one string out of step with its neighbours in the same card*. A leak in all nine
locales is invisible to the first and obvious to the second.

After this follow-up: consensus class **0**, blind-spot prose class **0**. The 50 remaining
ALL-CAPS items kept by ≥6 locales all carry digits — clock times, SAT/ACT pairs, session
codes (`S1, S4, S6`), dollar figures — and are legitimate keeps.

---

## Sibling-detector tail (2026-08-24) — the 8 strings the ledger had not yet reached

`siblingtail`, Phase 1. The within-locale detector (`npm run i18n:siblings`) reports **653
raw rows across the nine locales**. Those rows double-count: a string flags once per parent
group *and* once per locale. Deduplicated, they are **574 `(string, locale)` pairs over 128
distinct strings** — and **120 of the 128 were already recorded in this ledger**, leaving a
real queue of **8 strings / 25 pairs**.

**The raw count is not the worklist.** Cross-referencing the ledger first is what turns 653
into 8, and it must be done mechanically: a bare substring test was additionally checked
two ways, because a false "already ledgered" silently hides a real leak. Every one of the
120 matches lands inside an actual ledger **table row** rather than surrounding prose, and
every flagged pair's **locale** is named in its own row (the ledger is keyed by
`(string, locale)`, so a string settled for `te` is not thereby settled for `fr`). Both
audits returned zero exceptions.

**Ratio: 4 LEAK : 4 KEEP by string, 8 LEAK : 17 KEEP by pair.** A third distinct ratio,
sitting between #196's 1:6.4 tail and `capsleaks`' 54:0 caps half — further evidence for
`capsleaks`' rule that these classes must never share one threshold.

**The clearest case yet for why this detector exists.** All nine locales keep
`7:45 AM–5:00 PM`, so it scores 0/9 on the consensus detector and is invisible to it *by
construction* — yet in `fr` and `ar` it is a lone English cell beside **four** clock-span
siblings those locales did translate. The more widespread the keep, the less visible the
leak (PR #198).

### The KEEPS — keyed by (string, locale)

| English | Kept by | Why it is a keep |
|---|---|---|
| `4.60 / 3.96 / 2.49` | `ar`, `bn`, `fa`, `fr`, `ht`, `te` | Bare figure triple (Class of 2026 GPA — highest, median, lowest). Figures are copied char-for-char; its caption sibling is translated and the sibling `21` is kept in the same group. |
| `DECA → ICDC ’26` | `bn`, `es`, `fa`, `fr`, `hi`, `ht`, `it`, `te` | Two organisation acronyms, an arrow and a year token. Every translated sibling in the cell carries a common noun to work on (`finalists`, `place`, `awards`, `medal`); this row has none. Same class as the ledgered `QuestBridge Scholar → Stanford`. |
| `Drop-in (Before School, CCS)` | `te` | te keeps `drop-in` as a Latin loanword throughout the topic (`Drop-in రేటు`, `Drop-in సంరక్షణ`) and `Before School` / `CCS` are kept identifiers — nothing translatable remains. **A LEAK in `ht` in the same pass** — the per-locale-consistency override again. |
| `Engaging the Culture - An Introduction to Apologetics and Worldviews` | `es` | All **nine** locales keep this title while all nine translate its short sibling labels (`Christian Doctrine` → `Doctrina cristiana`, `ईसाई सिद्धांत`, …). A published catalog course name with a subtitle, matchable against Covenant Day's own catalog. |
| `Pathway Program` | `fr` | Named Charlotte Catholic programme, beside `Options Program` which fr also keeps; the translated sibling prose names the track in Latin (`la filière Options`). |

### The LEAKS — translated in Phase 2

| English | Leaking in | Sibling that decided it |
|---|---|---|
| `7:45 AM–5:00 PM` | `ar`, `fr` | Four of five clock spans in the same cell localize the marker (`7:30 a.m.–5:30 p.m.`, `7:30 صباحًا–5:30 مساءً`); digits keep `H:MM` per the fr bell-schedule rule. |
| `Drop-in (Before School, CCS)` | `ht` | ht translates `Drop-in` itself (`Drop-in (YCC & After School)` → `San randevou (YCC & After School)`) and translated two of the three siblings. |
| `Fine Arts (Art, Music, Drama)` | `ar`, `fr` | Both locales translate the bare `Fine Arts` in the same file (`Beaux-arts`, `الفنون الجميلة`), so it is not a kept identifier in either; the parenthetical is three plain common nouns. |
| `World Language (daily)` | `fr` | fr translates `World Language` → `Langue étrangère` and `World Language Rotation` → `Rotation des langues étrangères` in the same file. |

`bn` and `hi` were triaged LEAK on `Drop-in (Before School, CCS)` from the group evidence,
but both keep `Drop-in` as a Latin loanword and translate only the tail common noun — and
this string's tail is the acronym `CCS`. Phase 2 re-decides them on that basis and is
expected to reclassify both to KEEP; see `.claude/plans/siblingtail-data/TRIAGE.md`.

### One adjacent finding deliberately NOT folded in

`World Language (Online)` (`course-offerings`, `carmel-christian`, `fr`) is the **same
defect** as the `(daily)` row above, and the detector did **not** flag it — its parent group
does not clear `--min-sibs 3`. Different school, outside this plan's stated scope; recorded
as a follow-up rather than fixed silently. A threshold that hides one instance of a defect
it flags elsewhere is worth remembering when reading a clean detector run.

### Reproducing this

```
node .claude/plans/siblingtail-data/build_worklist.mjs   # 653 rows -> 8 untriaged strings
```

## Phase 2 (2026-08-24) — 6 translated, 2 rows reclassified, 4 newly exposed

Six `(string, locale)` edits shipped. Every rendering was derived from a translated
sibling in the same locale and file, never composed fresh:

| String | Locale | New `t` | Derived from |
|---|---|---|---|
| `7:45 AM–5:00 PM` | `fr` | `7:45 a.m.–5:00 p.m.` | `7:30 AM–5:30 PM` → `7:30 a.m.–5:30 p.m.` |
| `7:45 AM–5:00 PM` | `ar` | `7:45 صباحًا–5:00 مساءً` | `7:30 AM–5:30 PM` → `7:30 صباحًا–5:30 مساءً` |
| `Drop-in (Before School, CCS)` | `ht` | `San randevou (Before School, CCS)` | `Drop-in (YCC & After School)` → `San randevou (YCC & After School)` |
| `Fine Arts (Art, Music, Drama)` | `fr` | `Beaux-arts (arts plastiques, musique, théâtre)` | `Fine Arts` → `Beaux-arts` |
| `Fine Arts (Art, Music, Drama)` | `ar` | `الفنون الجميلة (فنون، موسيقى، مسرح)` | `Fine Arts` → `الفنون الجميلة` |
| `World Language (daily)` | `fr` | `Langue étrangère (quotidien)` | `World Language` → `Langue étrangère` |

Clock digits keep `H:MM` and only the marker localizes; `Before School` and `CCS` stay
Latin, as every sibling keeps them.

### The two re-decided rows — both reclassified to KEEP, as Phase 1 predicted

`Drop-in (Before School, CCS)` in `bn` and `hi`. Phase 1 triaged them LEAK on group
evidence and flagged them for re-decision at translation time. The translation evidence
settles it:

| Locale | `Drop-in` itself | Sibling at `[724]` | Sibling at `[728]` |
|---|---|---|---|
| `bn` | kept as Latin loanword (`drop-in হার`, `drop-in সেবা`) | `Drop-in (YCC ও After School)` — only `&`→`ও` moved | `… WEE ভাইবোন` — only `sibling` moved |
| `hi` | kept (`Drop-in पंजीकरण`, `Drop-in देखभाल`) | `Drop-in (YCC और After School)` — only `&`→`और` moved | `… WEE भाई-बहन` — only `sibling` moved |

Both locales move **only the tail common noun**. This string's tail is `CCS`, an acronym,
and `Before School` is a kept identifier — so under each locale's own convention there is
nothing translatable left. That is the identical argument that made the string a KEEP for
`te`, which keeps `Drop-in` as a Latin loanword throughout the topic.

### The KEEPS — keyed by (string, locale)

| English | Kept in | Reason |
|---|---|---|
| `Drop-in (Before School, CCS)` | `bn`, `hi` | Locale keeps `Drop-in` as a Latin loanword and translates only the tail common noun; the tail here is the acronym `CCS`. Nothing translatable remains. Reclassified from LEAK at Phase 2, per plan. |
| `7:45 AM–5:00 PM` | `es`, `bn`, `ht`, `te`, `fa`, `it`, `hi` | Each of these seven keeps **all five** clock spans in the cell in English — a uniform per-locale convention, not a holdout. Only `fr`/`ar` localized four of five, which is what made those two LEAKs. |

The second row is the standing rule doing real work: **per-locale consistency beats the
cross-locale majority.** Seven locales were newly flagged by the consensus detector purely
because the `fr`/`ar` fixes pushed the string over its ≥6 threshold — and all seven are
correct as they stand.

### Four rows newly exposed by this pass, deliberately NOT folded in

Fixing `fr`/`ar` raised the translated-count on two strings past the consensus detector's
threshold, making previously-invisible holdouts visible — the PR #198 mechanism running in
reverse. These four share the shape of the leaks fixed above and are **probable leaks**:

| String | Locale | Evidence |
|---|---|---|
| `World Language (daily)` | `te`, `fa`, `it`, `ar` | Each translates bare `World Language` **and** `World Language Rotation` in the same file, then keeps this one. |
| `Fine Arts (Art, Music, Drama)` | `te`, `fa`, `it` | Each translates bare `Fine Arts` in the same file, then keeps this one. |

They are left for a follow-up rather than fixed here, for the same reason as the
`World Language (Online)` row above: the approved triage scoped this pass to 8 specific
strings, and the **within-locale** sibling detector does not flag any of them (checked:
0 flags in all four locales), so they sit below both detectors' thresholds. Measured
counter-evidence, recorded rather than glossed: in all four locales the
parenthetical-modifier construction is translated **0 of 3** times pre-pass, so a
uniform-convention reading is not fully excluded by the file alone.

**This is the pass's most reusable finding: translating a leak can expose others, so a
detector re-run after a fix is not merely a regression check — it is a fresh scan.**

### Reproducing this

```
npm run i18n:siblings -- --lang <l>    # 3 remaining flags = the bn/hi/te Drop-in KEEPs
npm run i18n:leaks    -- --lang <l>    # newly exposed rows, triaged above
```

# siblingtail2 (2026-08-24) — the parenthetical-modifier class, re-triaged and partly reverted

`siblingtail2`. This pass **overturns three of the six edits PR #200 shipped** and closes
the `<Head Noun> (<modifier>)` course-title class with a measured convention rather than a
sibling inference.

**Split: 0 LEAK : 5 KEEP : 3 REVERT.** Nothing was translated; three values were restored
to English char-for-char from `569a9bd^`.

> **Supersedes earlier rows in this file.** The `siblingtail` section above lists
> `Fine Arts (Art, Music, Drama)` (`fr`, `ar`) and `World Language (daily)` (`fr`) as
> LEAKs translated in Phase 2, and lists the `te`/`fa`/`it`/`ar` rows as "probable leaks"
> newly exposed. **Both readings are overturned here.** Read this section, not those, for
> this class.

## The governing finding — department names and course titles are separate classes

PR #200 translated three course-title head nouns on the evidence that `fr` and `ar`
translate the bare department name `Fine Arts`. **That inference is unsound.** Measured
across all nine locales, every locale translates `departments[].name` at 56–89% and
`courses[].title` at 2–29% — the gap is present in all nine, so the field distinction is a
project-wide convention, not one locale's quirk.

The decisive case is the *same string* in both slots, in data untouched by PR #200:

| lang | `Fine Arts` as department name | `Fine Arts electives` as course title |
|---|---|---|
| `fr` | `Beaux-arts` | **`Options Fine Arts`** — head noun kept |
| `te` | `లలిత కళలు` | **`Fine Arts electives`** — kept entire |
| `fa` | `هنرهای زیبا` | **`Fine Arts electives`** — kept entire |

`fr` answers the question against itself. The real rule these locales follow is *generic
subject-area label → translate; catalog entry a parent looks up → keep*, and the
parenthetical modifier is the marker of the latter.

## The REVERTS — keyed by (string, locale)

Each reverses part of PR #200. Values restored char-for-char from `git show 569a9bd^:…`,
never re-typed.

| English | Reverted in | Why PR #200 was wrong |
|---|---|---|
| `Fine Arts (Art, Music, Drama)` | `fr` | `fr` was **0 of 69** translated parenthesised course titles pre-#200, and keeps `Fine Arts` inside the course title `Options Fine Arts` in its own untouched data. PR #200's two edits were the only exceptions `fr` contained. |
| `Fine Arts (Art, Music, Drama)` | `ar` | `ar` was **0 of 69** pre-#200. Its `Fine Arts electives` translation is department-adjacent; against a 0/69 course-title record one edit is the exception, not the rule. |
| `World Language (daily)` | `fr` | Same 0/69 record. `fr` keeps `Spanish I / French I / Mandarin I` in the same parent group. |

After the reverts `fr` and `ar` return to **HEAD-NOUN = 0 of 39**, restoring the uniform
`te`/`fr`/`fa`/`it`/`ar` convention that held before PR #200.

## The KEEPS — keyed by (string, locale)

| English | Kept in | Reason |
|---|---|---|
| `Fine Arts (Art, Music, Drama)` | `te` | 0 of 69 parenthesised course titles; keeps `Fine Arts electives` entire while translating the `Fine Arts` **department** name. Parenthesis-marked convention. |
| `Fine Arts (Art, Music, Drama)` | `fa` | Identical to `te` — 0 of 69, keeps `Fine Arts electives` entire. |
| `Fine Arts (Art, Music, Drama)` | `it` | 0 of 69 parenthesised titles. Translates `Fine Arts electives`, so its rule is parenthesis-marked, not noun-marked. |
| `World Language (daily)` | `te`, `fa`, `it`, `ar` | 0 of 69 each; all four keep `Spanish I / French I / Mandarin I` in the same parent group. |
| `World Language (Online)` | all nine | Its parent group (`carmel-christian` dept 5) is `Spanish I`, `Spanish II`, `Spanish III`, `Honors Spanish IV`, `AP Spanish (Language & Culture)` — kept by **every** locale including `es`, which has 22 head-noun translations elsewhere. A 9/9 convention on a catalog group, not a threshold artefact. |

`es` (22), `ht` (9), `hi` (5) and `bn` (3) translate head nouns in this class freely and
translate these very rows. **Their rows are not in question and were not touched.** The
finding is not "nobody translates this class" — it is that each locale has a settled
position, and `fr`/`ar`'s was 0/69 until PR #200.

## The final HEAD-NOUN table — inherit this rather than re-deriving it

39 non-code parenthetical-modifier course titles per locale, after the reverts:

```
  lang  total  kept  paren-only  HEAD-NOUN
  es       39    16           1         22
  bn       39    33           3          3
  ht       39    29           1          9
  te       39    38           1          0
  fr       39    38           1          0   <- restored
  fa       39    38           1          0
  it       39    38           1          0
  hi       39    33           1          5
  ar       39    38           1          0   <- restored
```

**A locale at HEAD-NOUN = 0 keeps head nouns by convention; a lone exception in such a
locale is a leak in the fix, not in the data.** `paren-only` is the shape those locales do
use when something must move — `Special Areas (All Grades)` → `Special Areas (అన్ని గ్రేడ్‌లు)`,
head noun intact.

## The two detectors moved in OPPOSITE directions, and that is the reusable finding

Re-running both detectors × 9 locales before and after the reverts:

- **Consensus detector** (`i18n:leaks --min 6`): `Fine Arts (Art, Music, Drama)`
  **disappeared** from `te`, `fa` and `it`. PR #200's edits had pushed the string past the
  ≥6 threshold, manufacturing three holdout flags out of locales that were following their
  own settled convention. Total flags 437 → 434.
- **Sibling detector** (`i18n:siblings`): the three reverted rows **reappeared** as flags
  in `fr` and `ar` — correctly, since they are English again among translated siblings.
  They are ledgered above, which is what a flag on a settled row is for.

`siblingtail` recorded that *translating a leak exposes others*. This pass records the
converse: **reverting a wrong fix retracts the flags that fix manufactured.** A consensus
flag that appeared in the same pass as a fix elsewhere in its cohort is suspect evidence —
check whether the threshold moved before treating it as a discovery.

## Every remaining flag is ledgered — and one residual deliberately is not

**Sibling detector: clean.** 571 `(string, locale)` pairs over 127 distinct strings, and
**all 127 are ledgered**, verified two ways: every string lands inside an actual ledger
**table row** rather than surrounding prose, and every flagged pair's **locale** is named
in its own row. Both audits returned zero exceptions.

**Consensus detector at `--min 6`: 434 pairs, of which 267 are not ledgered — and that
count is identical before and after this pass (267 either way).** It is a pre-existing
surface this pass neither created nor touched, spanning classes well outside the
parenthetical-modifier scope (bare season words, grade bands, session lists, staff-role
columns, quintile labels). Recorded here as a **measured follow-up**, not glossed: the
approved scope was this one class, and triaging 267 pairs on the way past would be a
different pass with a different plan.

Note the two detectors are screened at different thresholds by design: the sibling
detector has no consensus threshold, while `--min 6` is the calibrated triage line for the
consensus detector. Neither instrument was retuned for this pass.

## Reproducing this

```
node .claude/plans/siblingtail2-data/measure_parenmods.mjs   # the HEAD-NOUN table
node .claude/plans/siblingtail-data/build_worklist.mjs       # 571 pairs -> 0 untriaged
npm run i18n:siblings -- --lang <l>                          # x9
npm run i18n:leaks    -- --lang <l> --min 6                  # x9
```

Verdicts and the full evidence: `.claude/plans/siblingtail2-data/TRIAGE.md`.

# Global Exposure (`international-travel`) — Phase 2, 2026-10-12

One school (Providence Day), 221 strings × 9 locales, plus 33 chrome keys (`topics`,
`metrics`, nine `cards.international-travel.*`, the `travel.*` block). The slug, overlay
filenames and work files keep `international-travel`; only the display name is "Global
Exposure", and each locale translated the *concept* rather than the words
(es *Experiencia internacional*, fr *Ouverture internationale*, ar *الانفتاح العالمي*, …).

**Soft spots for a reviewer:**

- **Identifier keeps, all nine locales:** Round Square, Global Studies Diploma, GSD, Model
  UN, PD Passport, Global Map, the partner-school names, conference names (including
  `57th Round Square International Conference`, whose `57th` therefore stays English),
  and `Lower / Middle / Upper School` — in the prose AND in the division filter tabs.
  That is why the credential card title is a bare `Global Studies Diploma` in fa/hi/ar.
- **Quoted titles stay verbatim English** ("Inward. Outward. Forward.", "TK Goes Global",
  conference themes, Postcard names, "Financial Assistance Beyond Tuition"); quoted
  *speech* (the alumna, the SAIS committee) is translated. The three unquoted division
  themes (`Wonder + Awareness`, …) are translated everywhere.
- **`i18n:leaks` residue that is a KEEP:** place names spelled identically in a Latin
  locale (Colombia, Kenya, Montpellier, Bermuda), `GSD.`, `Round Square International
  Service Project`, `Cheongshim International Academy Model UN`, and `Global Trips`
  (a program name — 4 locales keep it, 5 translate it; either reads correctly).
- **Fixed in this pass as genuine leaks:** ht kept the three division themes in English
  (8/8 others translated); te kept `Kui Buri National Park` (8/8 translated the park).
- **pdtrips2027 (2026-10-12) — the June 2027 trips.** 38 strings × 9 locales, spliced by
  stamp (14 dropped per locale, all edited Phase 1 English). Signing Up event titles
  (`signup.groups[].events[].name`) are now **prose** in `PATH_OVERRIDES`: the 2027
  deadlines ("First payment due") are phrases in a proper-noun field, the recurring leak
  shape. Promoting the path also extracted the four older calendar titles; all are
  translated except `GSD Donuts and Discussions: Promote Diplomacy!`, a named event series
  kept byte-identical in all nine. The quoted trip titles ("Continuity and Change", "A
  Living Lab for the Planet’s Future", "Layers of History & Culture") stay English per the
  rule above. `UN SDGs` had no precedent and each locale used its standard name for the UN
  Sustainable Development Goals. First of the month inside a range follows the ordinal
  rule (`1er–8 juin`, `1º–8 giugno`, `1ye–8 jen`). New `i18n:leaks` keeps: ht's
  `Tokyo, Hiroshima + Miyajima — "Continuity and Change"` (spelled identically in Kreyòl)
  and the France row's `Montpellier` homestay in the Latin locales.
- **Render fix, pdtrips2027:** the ledger year labels (`2025–26`), the exchange-partner
  years (`2022–25`), the Round Square conference years and the Signing Up group note
  (`2026–27`) rendered **`26–2025`** in fa/ar — the wrong-year defect `isolateNeutralFigures()`
  exists for, present since #338 because these four sites printed the raw string. They now
  pass through `localizeMoneyText()` (a no-op outside RTL). Measured by glyph x-position in
  Chrome. Small ranges (`4–13 ژوئن`, `9–11`, `6:30–7:00`) still draw right-to-left; that
  regex deliberately isolates only 4-digit year ranges, %, and fractions.
- **Render fix, not a translation:** the stat-tile value is wrapped in `<bdi dir="ltr">`.
  Without it, `~19`, `~375`, `280+` and `B−` rendered `19~`, `375~`, `+280`, `−B` inside
  fa/ar tiles — every checker passed, because the stored figure was correct. The other
  topics' stat tiles (`AdmissionsProgram`, `FinancialAidReport`, the Compare-metric
  tiles) do not isolate their value either; none was audited for a leading/trailing
  neutral in this pass.

## Charlotte Country Day (`ccdglobal`) — Phase 2, 2026-10-12/13

The second school in the area. 240 strings × 9 locales, spliced by stamp (242 kept, **0
dropped**: no Providence Day prose changed), plus 6 chrome keys. These are the new generic
`signup` title, `community`, `milestones`, `network@charlotte-country-day`, and
`travel.out` / `travel.in`, which became the school-neutral "Abroad:" / "Visiting:".
Providence Day's "& GSD" title was **moved** into `signup@providence-day` in Phase 1
(each locale's existing string, untouched), so it never regressed to English.

**Soft spots for a reviewer:**

- **"Visiting:" (`travel.in`) is the loosest label in every locale.** It sits before
  sentences like "Québec students visit in the spring". Several locales chose a noun
  rather than a participle, to avoid echoing the sentence: hi/bn *आगमन / আগমন*
  ("arrival"), fa *مهمانان* ("guests"), ar *الزوّار* ("the visitors"), te *సందర్శన*
  ("visit"). Each reads naturally in context; a native reviewer may prefer another.
- **"Firsts & Milestones" has no idiomatic equivalent anywhere.** The renderings are es
  *Primicias e hitos*, fr *Premières et jalons*, it *Primati e tappe*, ht *Premye Fwa ak
  Gwo Etap*, hi *पहली उपलब्धियाँ और अहम पड़ाव*. Spanish *primicias* can read as
  journalistic ("scoops").
- **"Sister school / sister city"**: es *colegio hermano*, fr *école jumelle*, it *scuola
  gemellata*, ar *مدرسة شقيقة*, te *సోదర పాఠశాల*. bn transliterates (*সিস্টার স্কুল*).
- **Identifier keeps, all nine:** the school and program names (King Edward VI School,
  Externat Saint-Coeur de Marie, Prescott School, Jinrui School, Academic WorldQuest,
  CHARMUN/VAMUN/MUNCH, Maine Coast Semester, …), "Global starts Local" (a quoted motto)
  and the Lower/Middle/Upper School identifiers. Form names (Parents' Financial Statement,
  Global Programs Financial Aid Application) stay English. "Office of International
  Studies" stays English except in **fa** (*دفتر مطالعات بین‌المللی*). That split is
  deliberate either way, because the office name is not on a searchable form.
- **The 1988 milestone title "International Studies"** is kept English in six locales as
  the program's name; ht/fa/ar translate it. Both readings are correct, and `i18n:leaks`
  will keep listing it.
- **Place names** follow each locale's exonyms (es *Breslavia*, it *Breslavia*, *Cordova*,
  fr *Birmanie*). The non-Latin locales transliterate (fa *آرکیپا*, *وروتسواف*;
  te/hi/bn likewise). The fa and ht agents flagged their less-common transliterations as
  worth a native check: ht *Kòdoba*, *Erkilanòm*; fa *کرفلد*, *مونته‌ورده*, *شی‌آن*.
- **Fixed in the cross-locale pass, as genuine leaks:**
  - it kept **"Québec City"** in five places, where the other eight translated it. It now
    reads *Città del Québec*.
  - hi kept **"English as a Second Language"**, where the other eight translated it. It
    now uses te/bn's pattern, with the native phrase and the English name in brackets
    (te and bn had fixed their own copies already).
  - es *…con China de Carolina del Norte* ("China of North Carolina") now reads *…con
    China en Carolina del Norte*.
- **`i18n:leaks` residue that is a KEEP:** destination names spelled identically in a
  Latin locale (Canada, Cuba, Costa Rica, Québec, Rwanda, Argentina, Arequipa,
  Monteverde, Southampton), "Jinrui." (bn/hi carry the danda: *Jinrui।*, as with their
  existing *GSD।*), and "International Studies" (above).
- **Fixed 2026-10-13 — the one stored bidi mark (ar PD `e3c6252e`, Postcards).** It held
  two U+200F RLMs, one before each "19" that followed a quoted English title ("Food is
  Love" 19 مدرسة). **The marks were doing real work:** without them, bidi rule W7
  attaches the European number to the preceding strong-L run, and Chrome drew "19" beside
  the verb instead of beside مدرسة (measured by glyph x-position). Deleting them would
  have shipped a misordered sentence while every checker passed. The fix is a rewording
  in which the number never follows Latin text: شاركت 19 مدرسة من 10 دول في "Food is Love".
  The ar/fa overlays now store **zero** bidi controls. **Rule for future RTL work:** when
  a figure must follow a Latin title, reorder the sentence; don't store a mark.
- **`check_work_integrity` cannot validate a new-school splice.** Its length assertion
  exits before the per-entry checks, so all nine locales report "242 → 482" and "0 newly
  translated". The same assertions were run directly against `main` by stamp: 0 lost,
  0 English or stamps mutated, 0 Providence Day `t` overwritten, 240 new entries (all
  Country Day), 0 empty. Cross-Latin byte-identical comparison found 1 pair, a
  legitimate PD keep ("…Future Problem Solvers o World Quest", es = it).

## Providence Day — community & milestones (`pdcommunity`) — Phase 2, 2026-10-13

41 strings × 9 locales, spliced by stamp: 482 kept, 41 added, **0 dropped**, because
the Verdict was not edited. There is no chrome change. The `community` and `milestones`
titles shipped with `ccdglobal`. Phrasing reuses each locale's Country Day rendering of
the same cards ("per the school", "firsts", "endowment", "Lunar New Year").

**Soft spots for a reviewer:**

- **"A national leader" (the 2019 milestone title) is translated in all nine locales**,
  even though bn/ht/hi keep the same SAIS quote in English inside the existing Round
  Square paragraph. A bare English heading reads as a leak, while a quote kept inside a
  sentence does not. A reviewer may want the two to match in those three locales.
- **"Endorsement" (IGL, 2026)** varies by locale: es *aval*, fr/it *reconnaissance /
  riconoscimento*, ht *rekonesans*, bn *স্বীকৃতি*, te *ఆమోదం*, hi *अनुमोदन*, fa
  *تأییدیه*, ar *اعتماد*. In ar, *اعتماد* also means "accreditation", the word the SAIS
  row uses. Both senses are right, but a reviewer may prefer *تزكية* for the IGL row.
- **"Students of color"** (Bhandari Mehta Endowment): bn *অশ্বেতাঙ্গ*, te
  *శ్వేతజాతీయేతర* and hi *गैर-श्वेत* ("non-white") are the closest idiomatic terms. es/fr/it
  use the calque *de color*, ar *من ذوي البشرة الملوّنة*, fa *رنگین‌پوست*. The register is
  worth a native check.
- **"World languages"** is *lingue straniere* in it and *lang etranje* in ht ("foreign
  languages", the school term in each). The other locales use "languages of the world".
- **Festival names:** Diwali, Shabbat and Eid al-Fitr use native script in
  bn/te/hi/fa/ar (*দিওয়ালি*, *దీపావళి*, *दिवाली*, *دیوالی*, *ديوالي*; *ঈদুল ফিতর*,
  *عید فطر*, *عيد الفطر*). ar glosses Shabbat as *السبت اليهودي (Shabbat)*. Hispanic
  Heritage Month stays English everywhere, as in the existing Charlotte Christian clubs
  prose.
- **Identifier keeps, all nine:** Cultural Connections, Charlotte Chinese Academy, Global
  Educator Certificate, Global Ambassador, Global Studies Diploma (ht adds the article:
  *Global Studies Diploma a*, as with *IB Diploma a*), and the Parents' Association,
  Office of Equity, Inclusion, and Belonging, the Desoer, Bessant/Clay and Bhandari
  Mehta award names, the Intercultural Dialogue Facilitator Certificate and the Seal of
  Biliteracy. These are byte-identical in all nine, so `i18n:leaks` correctly stays
  silent on them.
- **RTL:** fa/ar store zero bidi controls. Three sentences were reordered so that no
  figure follows Latin text (rule W7, above): the record-attendance figures (e.g. 250+
  نفر در Hispanic Heritage Month) and the "38 language courses … in Upper School"
  sentence. A scan for `[A-Za-z]…\d` in the 41 fa/ar strings returns nothing.
- **Integrity**, by stamp against `main`, all nine: 0 lost, 0 English/stamps/at-paths
  mutated, 0 existing `t` overwritten, 41 added, all under
  `providence-day:community.*` / `milestones.*`, 0 empty.
- **Fixed in this PR: `N+` figures drew the `+` on the wrong side in fa/ar.**
  - **Symptom:** prose rendered `250+` as `+250`, beside a stat tile showing `500+`
    correctly.
  - **Cause:** after an Arabic-script letter, bidi rule W2 makes the digits Arabic
    numbers, and W5 attaches a `+` only to European numbers. So the `+` stays neutral and
    resolves RTL. The tile has no Arabic letter before it, so it was unaffected.
  - **Not a PD-only defect:** Country Day's `100+`, PD's `280+`, `3.8+` GPAs and `50+`
    service hours all did it.
  - **Fix, in `src/lib/format.ts`:**
    - `isolateNeutralFigures()` now isolates `N+` (`250+`, `1,000+`, `3.8+`).
    - The money path carries a trailing `+` inside its isolate (`$13M+`), as it already
      does the leading `≈`.
    - Fifteen call sites in six components that printed text raw now go through `localizeMoneyText()`:
      the college-support roster detail, the club society table, the adjacent rows and
      the footnote, the club-catalog division text, the sports-funnel count, the arts
      notes and the course tag.
  - **Verified:**
    - A real-Chrome glyph-position scan of all 12 school pages in fa and ar, every
      `<details>` open, finds **0** `+` on the wrong side (it was 11 before).
    - `main`'s `format.ts` against the new one, over ~240k strings in 10 locales, gives
      byte-identical LTR output.
    - The newly formatted fields are byte-identical in English.
    - `check:bidi` now asserts that the `+` sits inside the isolate.
  - **Stored strings are unchanged.**

## Charlotte Latin (`latinglobal`) — Phase 2, 2026-10-14

The third school in the area. 211 strings × 9 locales, spliced by stamp: 523 kept, 211
added, **0 dropped**, because no Providence Day or Country Day prose changed. One chrome
key, `network@charlotte-latin` ("School Year Abroad & the Wider Network"), keeps
"School Year Abroad" in Latin script in all nine, as Country Day's title keeps "Model UN".

**Soft spots for a reviewer:**

- **"Latin" means the school, not the language.** Every locale keeps it as the school's
  name ("familias de Latin", "Latin परिवार", "خانواده‌های Latin"). ar writes
  *Charlotte Latin* in full. Only "French, Spanish and Latin" (the MS language list,
  `e92a20b1`) translates it as the language. The course codes French 6, Spanish 6,
  French I and Latin I stay English in all nine, including fr (`check:fr`).
- **"Rising 10th–12th graders" had no glossary precedent.** Each locale chose
  "students moving up into grades 10–12" (es *que pasan a 10.º–12.º grado*, it *che
  entreranno nelle classi 10ª–12ª*, hi *कक्षा 10–12 में जाने वाले*). For "rising juniors
  and seniors" most locales avoided adding grade digits the English lacks. es, it and
  fr wrote 11th/12th, which is accurate but adds figures.
- **Gendered forms.** es "two Lower School teachers" was first rendered feminine
  (*profesoras*), an assumption the English does not make. It is now *docentes*. it and
  ar render the two St. Anne's visitors as feminine (*studentesse*, *طالبتان*), which is
  correct, since St. Anne's is the girls' side of the exchange.
- **Program names kept English:** Holidays Around the World (8 of 9; bn adds a short
  gloss, hi brackets the English after *दुनिया भर के त्योहार*), Portrait of the Latin
  Leader, Silk Road Evening, Passport Program, Global Partners, the office names
  (Community, Belonging and Global Education; Office of Diversity, Equity and Inclusion)
  and the Model UN award names (Best Delegate, Outstanding Delegate, Best Position
  Paper). it first translated Holidays Around the World and was brought into line.
- **"World Fair"** is translated everywhere. te first kept it English, and it now follows
  hi's pattern: the native phrase with *(World Fair)* after it.
- **"Semester schools"** (the Network cell name) is translated in all nine. fr's
  running prose keeps *semester schools* in English as the category name. The cell
  label reads *Écoles semestrielles*.
- **Place names to spot-check** (new transliterations, no glossary precedent): fa
  *گواستالا*, *پیترماریتزبورگ*, *دماغهٔ امید نیک*; ar *بيترماريتسبرغ*, *آجان*, *مدينة
  لوتشو*, *دلتا تيغري*; bn *আজাঁ*, *উত্তমাশা অন্তরীপ*; hi *ग्वास्टाला*, *आज़ाँ*; ht *Kap Bòn
  Esperans*, *Vil Kebèk*. ht keeps Cape Town and Durban in Latin script.
- **ar spells grade ordinals as digits** (*الصف 6*) where the glossary spells them out
  (*الصف السادس*). This keeps the figure sweep's digit match and reads naturally.
- **RTL, rule W7:** "Harvard Model UN · 14 …" put the 14 after Latin text, so in fa/ar
  it would draw beside the conference name rather than beside "students". Both were
  reordered so the number follows Arabic-script text (fa *نمایندگی لیتوانی توسط 14
  دانش‌آموز*, ar *مثّل 14 طالبًا*). The remaining Latin-then-digit hits are course codes
  (French 6, History 6), where the digit belongs to the identifier. fa/ar store zero
  bidi controls.
- **Not translated, by precedent:** the four `start.framework[].name` labels (Travel
  Opportunities, Sister Schools, Faculty Development, On-Campus Programming) render
  English in every locale. The extractor skips `name` as a proper noun, and Country Day's
  framework names have rendered English since #344. Promoting the path would affect both
  schools; that is a separate decision.
- **Pre-existing, not from this data:** in fa/ar, the trip year-group label (*برنامه‌های
  2026–27*) and a bold Verdict topic (*سفرهای 2025–26.*) draw their year range reversed.
  Country Day's page shows the same two render sites reversed, so the cause is
  un-isolated render sites, not stored strings.
- **Integrity**, by stamp against `main`, all nine: 0 lost, 0 English/stamps/at-paths
  mutated, 0 existing `t` overwritten, 211 added, all under `charlotte-latin:*`, 0 empty,
  0 foreign-script. `check_work_integrity` itself fails on the length assertion, as for
  every new-school splice.

## Cannon (`cannonglobal`) — Phase 2, 2026-10-16

The fourth school in the area, and the first compact one (five cards, no conference
ledger). 100 strings × 9 locales, spliced by stamp: 734 kept, 100 added, **0 dropped**.
Two chrome keys: `credential@cannon` follows `credential@providence-day` (a bare
`Global Studies Certificate` in bn/te/fa/hi/ar, with an article in es/fr/it/ht), and
`network@cannon` follows `network@charlotte-country-day`.

**Soft spots for a reviewer:**

- **No precedent existed for four terms, so each locale chose its own:**
  - "Mastery Credit strands": es *ejes*, fr *volets*, it *aree*, bn *ধারা*, te
    *విభాగాలు*, hi *क्षेत्र*, fa *محور*, ar *مسارات*.
  - "capstone": a native "final project / essay" in most locales. bn and te
    transliterate it (*ক্যাপস্টোন*, *క్యాప్‌స్టోన్*), and it keeps the loanword.
  - "TECHO service builds": a coined phrase everywhere. Examples are es *proyectos de
    construcción solidaria*, fr *chantiers solidaires*, it *cantieri di volontariato* and
    ht *chantye sèvis*.
  - "Class of 2024": *promoción / promotion / pwomosyon 2024* in es/fr/ht. it keeps
    "Class of 2024" in English. hi and te put "batch" with the English in brackets.
- **"Junior Kindergarten" is split.** es/fr/it/ht/hi keep it in Latin, capitalised.
  bn/te transliterate it, and fa/ar translate it, following Country Day's lowercase
  "junior kindergarten" precedent. `JrK` stays Latin everywhere.
- **"International Program"** (the program's name) is translated in es/ht/fa/ar and
  kept in Latin in bn/te/fr/it/hi. Both readings are right.
- **"students 5 and up" (the 2019 Greece trip) is an age in all nine locales**, which
  matches the source ("age 5 and above", WB-TA-2019).
- **The two quoted English phrases stay verbatim** ("thinking globally and acting
  locally", "Required overnight class trips"), per the quoted-title rule. fr wraps them
  in « », it in “ ”, and the other locales use straight quotes.
- **New transliterations of Chinese and Costa Rican places** (Zhangjiajie, Fenghuang,
  Changsha, Chongqing, Playa Sámara, Guanacaste, Santa Elena) have no glossary
  precedent in bn/te/hi/fa/ar and are worth a native check.
- **`i18n:leaks` residue that is a KEEP:**
  - The Costa Rica place list is spelled identically in es/fr/it/ht.
  - ht's China city list matches fr/it apart from the apostrophe.
  - te keeps both network cell names in English with `&`, which is te's own house style
    for these cells (it has the same `Model UN & World Quest` cell for Country Day).
- **Fixed in the cross-locale pass:** ar's "Filter by division." now uses *صنّف حسب
  المرحلة.*, matching the three other schools' headlines.
- **RTL:** fa/ar store zero bidi controls. The only figure after Latin text is inside
  `Winterm 2026` / `Winterm 2025`, where the year belongs to the identifier. fa
  restructured the 100-hour badge point so `100` follows Persian text.
- **Integrity**, by stamp against `main`, all nine: 0 lost, 0 English or stamps mutated,
  0 existing `t` overwritten, 100 added, all under `cannon:*`, 0 empty, 0 bidi controls.
  The only "foreign-script" hits were bn/hi's danda (U+0964) and pure identifiers.

## Charlotte Christian (`christianglobal`) — Phase 2, 2026-10-17

The fifth school in the area: seven cards, with the network card retitled "SCORE
International & the Winterim Mission Partners". 227 strings × 9 locales, spliced by stamp:
834 kept, 227 added, **0 dropped**. One chrome key, `network@charlotte-christian`, follows
`network@charlotte-latin` (SCORE International and Winterim stay Latin in every locale).

**Fixed in the cross-locale pass:**

- **The two school quotes are kept verbatim in all nine locales.** The quotes are "The study
  of modern and classical languages equips students to impact the global culture for
  Christ." and "What does it mean to be an engaged global citizen?". es/fr/it/ht/ar had
  translated them, and hi had added a bracketed Hindi gloss. Every rollout doc says verbatim
  quoted source strings stay English, so all six now keep the English quote and translate
  only the framing ("In the school's words", "asking"). "Best of Ireland" (a tour title)
  was already kept everywhere.
- **"Lord of All Nations"** is the named theme of the Lower School's Multicultural Day, so it
  stays English in all nine. es and bn had translated it; seven locales kept it.

**Soft spots for a reviewer:**

- **"packet" (the Winterim packet), with no precedent:** es *dosier*, fr *brochure*, it
  *fascicolo (informativo)*, fa *دفترچه*, ar *كتيّب*, hi *पैकेट*, bn *তথ্য-পুস্তিকা*, ht
  *dokiman*.
- **"mission" / "ministry" in a faith-school sense:** fa *مأموریت مذهبی* (with *تبشیری* as the
  alternative), ar *إرسالي/إرسالية*, bn *পরিচর্যা* for ministry, te *పరిచర్య*, hi
  *स्पोर्ट्स मिनिस्ट्री* (a loanword), ht *evanjelizasyon* for "outreach".
- **"partners":** es uses *entidades*, not *socios*, in the card title and throughout.
- **"on record":** fr *documenté(s)*, it *documentato*, ht *nan dosye yo*. Check that
  these keep the force of "on record".
- **"Multicultural Festival" / "Multicultural Day"** are translated in most locales. fr
  translates the Festival but keeps "Multicultural Day" in English.
- **"varsity"** stays Latin in es/ht/te; fa has *تیم اصلی* and ar *الفريق الأول*.
- **Female-only groups:** it uses *studentesse*, ar *طالبة*, es *deportistas femeninas*.
- **New transliterations with no glossary precedent** (Neuschwanstein, Dachau, Baños,
  Panamá Viejo, Salzburg) in te/hi are worth a native check.
- **`i18n:leaks` residue that is a KEEP:** all twelve Charlotte Christian flags are place
  names (Portugal, Cuba, Costa Rica, La Paz, São Paulo, Rio de Janeiro, Birmingham, Panama,
  Quito, La Misión) or the `SCORE International, 2009–10.` identifier. The flagged locales
  differ only in transliteration or punctuation.
- **RTL: three fa strings were restructured so a digit follows Persian text.** In fa, a
  sentence that opens with a number after a lead ending in Latin text (`SCORE
  International، 2009–10.` + `31 دانش‌آموز…`) joins the lead's left-to-right run, so the
  `31` drew at the right edge, *before* the bold lead. The same thing happened inside
  `…سفر J-Term، 40 نفر…`, where `40` was split from *نفر*. All three were found by
  measuring glyph x-positions in real Chrome. The fixes are *در آن سال 31…* twice (the
  also-on-record row and the SCORE milestone) and *J-Term، جمعاً 40 نفر…* (the 40 is the
  combined count of students, staff and parents). ar was clean, because Arabic opens these
  sentences with a verb (*عمل 31 طالبًا*). The mechanism is the one Cannon's fa
  `100`-hour point hit, so check it whenever a Latin-ending lead sits before digit-led
  prose. fa/ar store zero bidi controls.
- **Not changed, site-wide:** un-isolated grade ranges such as `10–12` in RichText draw
  `12–10` left to right in fa/ar (RTL reading order). This was measured in fa: Providence
  Day draws 16 of 18 short ranges this way and Country Day 11 of 13. Only `\d{4}–\d{2}`
  year ranges are isolated, so this is a site-wide render-layer question rather than a
  data defect here.
- **Integrity**, by stamp against `main`, all nine: 0 lost, 0 English or stamps mutated,
  0 existing `t` overwritten, 227 added, all under `charlotte-christian:*`, 0 empty, 0 bidi
  controls, 0 foreign-script.
- **pdswitzerland (2026-10-18) — Providence Day's summer 2027 Switzerland Middle School
  trip.** 13 strings × 9 locales, spliced by stamp (7 dropped per locale, all edited Phase 1
  English; 1061 → 1067 entries). The two restored financial-aid rows were dropped at the
  pdtrips2027 review before that plan's Phase 2, so they had no earlier translation to reuse.
  - **The quoted title stays verbatim English** in all nine, with each locale's usual quote
    marks around it, which match its Japan-row precedent (fr « », it “ ”).
  - **"design thinking" is a loanword in es and it**, and is translated elsewhere (fr
    *pensée design*, ht *panse konsepsyon*). bn writes it as a loanword in Bangla script
    (*ডিজাইন থিংকিং*).
  - **Einstein** is localized in fa (*اینشتین*) and kept Latin in bn, te, hi and ar. No
    locale had a precedent.
  - **"Financial aid award decisions due" is ambiguous in English** (whose decision?). es
    and fr read it as the family's reply deadline (*Vence la respuesta…*, *Date limite de
    réponse…*); the other locales stay neutral. ht's award-letters row adds *voye bay fanmi
    yo* ("sent to families"), following its glossary row for the trip status letters.
  - **New transliterations with no precedent:** Winterthur (bn *ভিন্টারটুর*, te
    *వింటర్‌థర్*, hi *विंटरथुर*, fa *وینترتور*, ar *فينترتور*, fr *Winterthour*).
  - **RTL:** no fa or ar entry puts a digit right after Latin text. fa and ar store zero
    bidi controls.
  - **The Verdict headline (`verdict.headline`) is not rendered on the page** in any
    locale, English included. It is translated anyway, so the overlay stays complete.
  - **`i18n:leaks`:** nothing new. The only flag on an edited path is the existing
    `Global Trips` keep.
  - **No new soft spot beyond the items above.**

## Davidson Day (`ddglobal`) — Phase 2, 2026-10-19

The sixth school in the area: six cards, with the credential retitled "The Global Studies
Diploma Distinction" and the network card "AFAR & the Archaeology Conferences". 129
strings × 9 locales, spliced by stamp: 1067 kept, 129 added, **0 dropped**. Two chrome
keys, `credential@davidson-day` and `network@davidson-day`, follow
`network@charlotte-christian`. The program name stays Latin in every locale (es/fr/it add
an article, ht a trailing *la*), and "AFAR" stays Latin in the network title.

**Checked centrally, nothing to fix:**

- **The quoted GSD definition is verbatim English in all nine.** Each locale keeps its own
  quote marks (fr « », it “ ”). Five add a short framing so the sentence parses: bn and hi
  *"in the school's words"*, te *"its purpose:"*, fa *"its aim is stated as:"*, ar
  *"is described as"*. None of them glosses the quote.
- **"offered since"** is the label under the `2021` tile, so it reads after the year. te
  and hi had phrased it as a question (*"since when offered"*), and both were changed to a
  postposition that follows the number (te *నుంచి అందిస్తున్నారు*, hi *से उपलब्ध*). fa's
  *"Summer 2027, as announced"* had gained *"by the school"*, which was dropped because the
  English does not say who announced it.

**Soft spots for a reviewer:**

- **"sophomore year" has no equivalent anywhere.** es/ht say *second year of Upper
  School*, it/fa/ar *second year of high school*, bn/te/hi transliterate *sophomore*, and
  fr writes ***10e année***. That adds a digit the English lacks. It follows fr's existing
  *élèves de 12e année* for "seniors", and `check_figures` passes it.
- **The program name's gender:** fr and es make *Distinction* feminine (*la … proposée*),
  while it keeps the masculine article of Providence Day's *il Global Studies Diploma*.
- **"Distinction" used alone:** es, it and hi keep it Latin as a name. fa uses *نشان*,
  except in the Verdict's research-requirement question, where it stays Latin. te
  transliterates it *డిస్టింక్షన్*.
- **Archaeology vocabulary, no precedent:** "ball court" (fr *jeu de balle*, it *campo da
  gioco della palla*, ht *teren jwèt boul*); "fish-salting" (bn *মাছ-লবণজাতকরণ* and hi
  *मछली-नमकीन*, both a little technical); "dig" (ht *fouy*); "practicum" (es *prácticas*,
  fr/ht *stage pratique / estaj pratik*, te *ప్రాక్టికమ్*).
- **New place transliterations:** Tagus River (es *río Tajo*, ar *نهر تاجة*, bn *তাহো নদী*,
  te *టాగస్ నది*); Friedberg (fa *فریدبرگ*, te *ఫ్రీడ్‌బర్గ్*, Latin elsewhere); Belize in ht
  *Beliz* and Florida in ht *Florid*, neither with a glossary precedent. hi writes the
  National Museum of Finland in Hindi with the English in brackets.
- **"Early Childhood"** stays Latin as a division name in every locale that mentions it, like
  Lower School.
- **fa ordinals keep their digits:** `11مین`, `20مین` instead of spelled-out ordinals.
- **`i18n:leaks` residue is all KEEPs:** Helsinki, `Middle School.` (bn/hi differ only by
  the danda), `Tróia, Portugal` and Belize. The flagged locales differ only in
  transliteration.
- **RTL:** 3 fa strings were restructured so that no digit follows Latin text
  (`Mount Royal University، کلگری · در آنجا 10…`, `— در پاییز 2024، 10 دانش‌آموز`, and the
  Mieza row). ar opens these clauses with a verb. In real Chrome, glyph x-positions show
  **0 digit-after-Latin inversions in fa and ar** (100 digit tokens each). The only flags
  are the three `8–12`/`10–12`/`9–12` AFAR grade bands. They draw in RTL order, which is
  the same site-wide un-isolated short-range behaviour Charlotte Christian shows, recorded
  above. fa/ar store zero bidi controls.
- **Integrity**, by stamp against `main`, all nine: 0 lost, 0 English or stamps mutated,
  0 existing `t` overwritten, 129 added, all under `davidson-day:*`, 0 empty, 0 bidi
  controls, 0 foreign-script. The bn count reads 50 until U+0964 (the danda) is excluded,
  then 0.

## Learning Support & Student Services (`learningsupport`) — Phase 2, 2026-10-21

New topic `learning-support`, Hickory Grove Christian only: 104 strings per locale,
written as stamp→translation maps and applied by stamp. Work files were a fresh extract,
since the topic had none to splice into.

**Keeps (identical to English in all 9 locales, by decision).** `HS Instructional
Support Class` is the fee schedule's own class name. Other searchable identifiers stay
Latin inside translated prose: `Educational Support Services (ESS)`, `Student Services`,
`HGCS Accommodations Plan`, `Academic Flex`, `Academic Coaching`,
`Applied Interventions/Specially Designed Instruction` (a fee-schedule heading, kept in
quotes), `Orton-Gillingham`, `Wilson`, `TOEFL Jr.`, `SLEP`, `988 Suicide & Crisis
Lifeline`, `NC Peer Warmline`, `Mental Health & Crisis Resources` (a page name) and the
quoted `“/year”` misprint. Staff names are skipped; job titles translate.

**Glossary markers.** `[[504|…]]`, `[[iep|…]]` and `[[idea|…]]` were kept with the
identical term ids in every locale, asserted at apply time. Only the visible text after
the bar was translated, and most locales kept it as the English plan name.

**Gender.** The staff titles are shared by several people, and no pronoun or gender
was inferred from names. Gendered languages use neutral or slash forms: es
`Director/a`, `Docente`; fr/it/ar the function noun (`Direction de…`,
`Amministrazione di…`, `إدارة …`).

**RTL range trap: fixed by wording, not isolates.** A bare `1–2` at the start of an
fa/ar run rendered `2–1`, and `$1,500–$2,000` rendered `$2,000–$1,500`. Each `$`
figure is isolated at render, but two isolates joined by an en dash still reorder.
Every checker passed both. They were found in the browser and reworded to `1 تا 2` /
`$1,500 تا $2,000` (fa) and `من 1 إلى 2` / `بين $1,500 و$2,000` (ar). `K5–8`, `(9–12)`
and `2026–27` render correctly: the first two sit in Latin runs, and the year range
gets the render-time isolate. **A new fa/ar figure range is a browser check, not a
checker check.**

**Danda trap re-hit.** The foreign-script scan flagged every bn string. Bangla's `।`
(U+0964) sits in the Devanagari block; with U+0964/0965 excluded, bn is clean.

**Chrome.** Delivery codes are translated as short words (es `INTERNO · PAGO`, hi
`स्कूल में`). The `ls-h` / `ls-cell-title` / `ls-group-name` / `ls-code` classes were
added to the non-Latin `letter-spacing: 0` list.

## Learning Support — Davidson Day (`ddlearning`) — Phase 2, 2026-10-25

Third Learning Support school. 93 new learning-support strings plus 3 swapped
college-support strings per locale were spliced in (`i18n_splice_work.mjs`, 0
learning-support dropped, 3 college-support retired), then written as stamp→translation
maps and applied by stamp.

**fa/ar ranges are worded in advance, not after a browser finding.** `3-4 students` is
`3 تا 4` (fa) and `3 إلى 4` / `من 3 إلى 4` (ar). The admission grade bands
`2nd–4th Grade` / `5th–12th Grade` / `Junior Kindergarten–1st Grade` are ordinal words
(fa `پایه‌های دوم تا چهارم`, ar `من الصف الثاني حتى الرابع`). The summer date range is
`از 1 ژوئن تا 30 ژوئیهٔ 2026` / `من 1 يونيو حتى 30 يوليو 2026`. `2026-2027` and `2026-27`
stay as figures because the year range gets the render-time isolate. Glyph x-positions in
Chrome showed every learning-support range drawn in order, in both locales.

**Follow-up the same day (`fix/dd-rtl-ranges`).** Three ranges in Davidson Day's College
Support area drew reversed, for two different reasons:
- `Every acceptance, 2021–2025` is a **render-site bug**. The `Heading` (`.cs-h`) in
  `CollegeSupport.tsx` and `HighSchoolPlacement.tsx` printed its children raw, so the
  year range never got its render-time isolate. String children and `hint` now go
  through `localizeMoneyText`, the same fix as #350. That fixes the heading for every
  school: in Chrome, every `.cs-h` range draws in order on all 13 schools in fa and ar.
- `93–100` and `25-26` are members of the **site-wide un-isolated short-range class**
  recorded under Charlotte Christian above. Only these two were reworded, at the user's
  request: fa `93 تا 100` / `«در سال 25 تا 26 …»`, ar `من 93 إلى 100` /
  `"… في العام 25 إلى 26"`. A whole-page glyph scan finds that class on every school,
  roughly half of each page's ranges in fa/ar (grade bands, stat tiles, hours). That is
  still an open render-layer decision.

**Kept Latin:** `Learning Enrichment Center`, `LEC`, `Patriot Account`,
`Speech Techniques`, `Integrative Wellness`, `Gesell Readiness Assessment`, `ISEE`,
`Personalized Exploration (Enrichment)`, `Academic Coaching` (the page's own capitalised
programme name, inside a quote), the subject list `Language Arts, Math, Science, Social
Studies, and/or Foreign Language` (the school's own course names, inside a quote),
`Orton-Gillingham` and `Wilson`. Job titles translate, including `Director of Learning
Services` and the quoted `Director of Curriculum`.

**Gender.** Staff roles use slash or neutral forms (es `Director/a`, fr `Directeur(rice)`,
it `Responsabile`, ar `مدير/ة`). The one gendered form follows the English: the staff note
says the summer letter "signs him", so that sentence uses a masculine pronoun.

## RTL ranges fixed site-wide at render (`fix/rtl-short-ranges`) — 2026-10-25

This closes the "**Not changed, site-wide:** un-isolated grade ranges" entry under Charlotte
Christian above. A whole-page glyph scan on the fa and ar pages of all 13 schools found
about 2,000 reversed ranges out of about 6,900. They were grade bands, scales, scores,
clock times and phone numbers, spread over about 50 render sites that print data text raw.

**Fix, in two places, and no stored string changed:**
- `isolateFigures()` (`src/lib/format.ts`, formerly `isolateNeutralFigures`) now
  isolates any numeric range, chains included (`10–12`, `3 - 5`, `9:30–11:00`,
  `704-366-5657`). Before, it isolated only `\d{4}[–-]\d{2,4}`. A range glued to a letter
  or a `$`/`-`/`/`/`_` (`K5–8`, `$25-30`, `handbook-2025-2026.pdf`) is skipped.
- `localized()` (`src/lib/localizeData.ts`) applies a registered leaf transform to
  every string it walks. `src/main.tsx` registers `isolateFigures`, which is a no-op
  outside RTL. Node checkers never register it. Keys named url/href/src/link/email/
  photo/image/video/poster/slug/id/key, and values starting `http`/`mailto:`/`tel:`/`/`/`#`,
  are skipped. **Compare's `metricValues` opts out** (`localized(…, false)`), because
  Compare parses those strings to rank and tint cells.
- `ProseContent` table headers now go through `localizeMoneyText`.

**Verified in Chrome:**
- 0 reversed ranges on all 26 fa/ar school pages (range fully on one line).
- 0 hrefs changed, out of about 3,800 per locale.
- en/es pages carry no isolate.
- after-school and summer filter row counts are identical to English.
- Compare leader cells are identical in en/fa/ar.

The `1 تا 2`-style rewording done before this still reads correctly. A future fa/ar
range no longer needs rewording.

## English punctuation kept beside its English, at render (`rtlpunct`) — 2026-12-16

In fa and ar, a `.`, `,` or quote mark that belongs to English text drew on the far side
of it: `Frank R. Thies, Jr.` as `.Frank R. Thies, Jr`, `4:00 p.m.` as `.4:00 p.m`, and
curly quotes faced the wrong way. Same family as the ranges above: those marks are
bidi-neutral.

**Overlays still store no bidi marks.** `keepLatinPunctuation()` (`src/lib/format.ts`),
called at the end of `isolateFigures()`, adds them at render: an LRM after an
abbreviation's period (`Jr.`, `p.m.`, `D.C.`) and at the edges of a whole-English string,
and an isolate around an English quote in Farsi or Arabic text (a guillemet span only
when punctuation sits inside it, `«SOLD OUT!»`). **Never hand-add an LRM or an isolate to
a translation**: the render layer does it, and a stored one would be doubled.

**The Farsi or Arabic full stop after an English word is correct and left alone**
(`… در Middle School. بر اساس …`): it ends the RTL sentence, so its place is on the left.
That is why the abbreviation rule is a closed list, not "every period after a Latin
letter". A sentence ending on an abbreviation (`… ساعت 4:00 p.m.`) keeps its one period
with the abbreviation.

**A rendered string used as a key or a search target must have its marks stripped.** In fa
and ar a name can read `St.<LRM> Louis`, so `normName()` (college and high-school lookups)
and the search filters compare `stripBidiMarks()` text; the search highlighters match
through the marks with `findMatches()`. Without that, ar lost 31 college and high-school
links and 25 rank labels during the build. A new name-keyed lookup or highlighter does the
same.

`npm run audit:rtlpunct` measures every fa/ar page by glyph position. Before the fix it
found 495 misdrawn marks across 87 render sites in fa. After it, the one site left was the
topic stat-tile label (`“Ivy Plus”`), which printed raw and now goes through
`isolateFigures()`.

## Consensus leaks at `--min 6` (`fix/locale-leaks`) — 2026-11-02

This takes up the measured follow-up above. It started from 574 `(string, locale)` pairs over
336 strings, read from the work files as "identical to English while six or more locales
translated it". **177 pairs in 113 strings were fixed; 397 stay English on purpose.**

A first pass by reading alone marked 293 as leaks. **70 of those were keeps already in this
ledger,** which is the 43% over-report recorded above happening again. Each fix was then
re-checked two ways: an exact `(string, locale)` search here and in the `siblingtail` triage,
and a count of how the same locale treats the strings beside it on the same card, read from
`HEAD` so a fix could not vote for itself.

| Fixed | Locales | Note |
|---|---|---|
| Course tag words (`Semester`, `Required`, `Elective`, `Fall`, `Weekly`, …) | `te` | Kept as a whole family and in no ledger row. Translated as a family, so no card shows a mix. |
| `Rising N` grade bands | `bn`, `te` | The same terms were fixed as leaks in the earlier pass recorded above. |
| Department names (`Visual Arts`, `Technology & Innovation`, …) | `fr`, `it`, `ar` | Outside Charlotte Catholic, whose `ar` names stay Latin as a set. |
| Unit tokens (`$19 / hr`, `/mo`) | `es`, `it`, `fa` | Words, not figures. The figure is unchanged. |
| Short labels and counts (`22 AP subjects`, `12 ensembles`, `1 of 8`, `1st–5th`, `Quintile`) | various | Each locale's siblings on the card are translated, or the whole set moved together. |
| `hand-building, wheel throwing, glazing, firing` | `fa` | Overrides the #193 row: its five siblings are all translated, as the method note above predicts. |

**The 397 keeps fall into these classes:**

- **Identical in the target language:** `Sessions N`, `Canada`, `Campus`, `Regional`, `Sciences` (`fr`), `Gr` (`es`, `it`, `ht`).
- **Ledgered, or the class a ledger row sets:** `drop-in`, `Full Day`, `Musical` (`hi`), National Merit tiers, bare job titles, sport-plus-role rows, course rosters, `Top-75` tiers.
- **Programme names beside a clock:** the whole `Before Care` family, including `Lunch Care` and `Afternoon Care`, because `bn` and `te` already keep it (`Before Care সকাল 7:30–8:45`).
- **Named sections and units:** `Reading & Writing` beside `SAT Math` and `ACT English`; `sq ft`.
- **Verbatim quotes and proper nouns:** `Cannon School does not rank students`, `Rio de Janeiro`.

`check_figures.py` also reported four `es` and five `fa` items on other strings. Those were
fixed separately the same day: `es` now copies `$7,500`, `$50` and `$5,000`, and repeats
`2026`, and `fa` uses ASCII `%` in all 345 percent strings.

## Faith & Spiritual Life (`faithlife`) — Phase 2, 2026-11-26

New topic `faith-spiritual-life`, Charlotte Christian only: 196 strings (2,652 words) and 26
chrome keys per locale, from a fresh extract, written as stamp→translation maps and applied
by stamp. One translator per locale, each writing only its own file, so the parallel-agent
collision recorded for Trinity could not recur; a central script-purity scan found no
foreign script in any locale.

**Translated, by the user's decision:** the mission, the five core values and all ten
statement-of-faith articles, whole, with each locale's established church vocabulary (es
*justificados por gracia mediante la fe*, fa *پارسا شمرده می‌شوند*, ar from the Van Dyck
register). The browser pass counted ten articles in every locale. **Since plan `cdfaithlife`
(2026-11-27) the card shows nine:** one article was removed under the site's
rated-E-for-everyone rule, and its unit was dropped from every work file and overlay.

**Kept Latin in every locale:** chapter-and-verse references (`Micah 6:8`,
`Philippians 4:4-7`); the nine Upper and Middle School course titles (`Old Testament
Survey` … `Bible 8`); program, place and form names (`Alkire Auditorium`, `KnightLight
Worship`, `uKnight Worship`, `DIG`, `Camp S.L.A.M.`, `Carolina Point`, `Windy Gap`,
`Winterim`, `Haverim`, `Knight to Knight`, `Kingdom Impact Day`, `Operation Christmas
Child`, `Family Agreement Form`, `Honor Code`, `Family Handbook`, `Chapel Recap`); and the
named series and themes (`Blessing Burglars`, `The Rejoice Choice`, `Transformed by
Christ`). Most locales add a short parenthetical gloss on first use. A Bible book named in
running prose takes the language's own book name. Five titles are therefore identical to
English in most locales, by design: the three retreat titles where the locale keeps the
division name, `Family Agreement Form` and `Operation Christmas Child`.

**`.5 credit` is worded in fa and ar** (fa *نیم واحد*, ar *نصف رصيد*). A leading-period
decimal has no digit before its neutral `.`, so `isolateFigures()` does not catch it, and in
an RTL run it drew as `5.`. Found in a browser screenshot, not by any checker or by the range
probe. `check:digits` lists these two units; they are deliberate. A future `.N` figure in an
fa/ar string needs the same browser look.

**Soft spots for a native reviewer:**
- **"chapel"**: es *capilla*, fr *chapelle*, it *funzioni religiose*, fa *مراسم نیایش*, ar
  *الاجتماع الروحي*; bn/te/hi transliterate. **"worship"**: es *alabanza*, fr *louange*.
- **"partnership"** (article 10): es *alianza*; *colaboración* is the alternative.
- **"mission trips"**: fa *سفرهای بشارتی* leans evangelistic; *سفرهای خدمتی* is softer.
- **fa "your child's division director"** is rendered as the division's *spiritual life*
  director, because a bare *مدیر بخش* reads as the principal.
- **Gender:** staff roles use slash or neutral forms; `ask.questions[7]` ("meet with him")
  is masculine, following the English.
- **es `Israel`** is identical to English and flagged by `i18n:leaks`: the same word, a KEEP.

## Faith & Spiritual Life — Hickory Grove Christian (`hgfaithlife`) — Phase 2, 2026-11-27

The area's second school. 157 new strings per locale (about 2,000 English words), added
with `i18n_splice_work.mjs`, never a re-extract: 196 Charlotte Christian units kept, 157
added, 0 dropped in all nine locales. One translator per locale wrote a stamp→translation
map in the scratchpad, applied centrally by stamp and asserted against `HEAD`: 157 filled,
0 Charlotte Christian `t` changed, 0 empty, 0 lost. Two chrome keys, `faith.tenets` and
`faith.outcomes`, were added to the nine other catalogs beside `faith.statementOfFaith`.

**Translated, as for Charlotte Christian:** the mission, the seven listed beliefs
(`beliefs.tenets[]`), the three outcomes (`beliefs.outcomes[]`, name and text) and every
quoted school sentence.

**Kept Latin in every locale:** program and place names (`Grove Groups`, `Lions Connect`,
`Lions in Prayer`, `Chapel at Home`, `Quiet Time Cafe`, `Here I Stand`, `Chapel Band`,
`Praise Team`, `Kingdom Builders`, `Student on Mission`, `HGBC Food Pantry`, `Honor Code`,
`Global Missions & Language Certificate`, `Hickory Grove Baptist Church`, `Judson
College`, `Summit Ministries`, `XChange`), the Summit and high school course titles
(`Building on the Rock`, `Walking in Truth`, `Light Bearers`, `Christian Apologetics`,
`Systematic Theology`, `Introduction to Bible`, `Christian Leadership`) and staff names.
These are the 18 units identical to English in every locale.

**The Bible-classes tabs stay English in every locale:** `Elementary School`, `Middle
School`, `High School`. `Middle School` is a shared unit with Charlotte Christian's card
and is kept Latin everywhere, so es, bn and ar, which had translated the other two, were
set to the Latin form. That way the three tabs read as one set. This is 20
identical-to-English units per locale.

**Checks:** `check:runtime`, `check:fr`, `check:bidi`, `check:fa`, `check:hi`,
`check:dates`, `check:moneytext`, `check:chrome`, and `check:sepdrift` and
`check_figures.py` per locale all pass. `check:digits` compared 1,413 new units and
flagged 0. `i18n:leaks` shows one area hit, es `“Israel”`, the recorded keep above.

**Browser (real Chrome, every card open):** es, fa and hi at 1280, fa and ar at 390. Nine
cards, seven tenets, both new headings translated, overflow 0. Every range in the section
carries its LRI/PDI isolate except the `TK–5` chip, which starts with Latin letters and
draws correctly. Per-character x positions confirm `6–12` draws left to right; read the
glyph positions, not a paragraph screenshot, which misled the first look here.
`7:00 to 7:15 a.m.` is worded with fa *تا* / ar *إلى*, so it has no range glyph.

**Open, site-wide, not this plan's:** at 390px an isolated figure can wrap across a line
at its dash (`2026–27` in fa and ar, `6-12` in fa). The draw order holds, but the figure
splits. The whole Hickory Grove fa page has 7 such wraps, 5 in other areas. The fix
belongs in the render layer (keep an isolate on one line), not in any stored string.

**Soft spots for a native reviewer:** "missions in reverse" (te *ఎదురు దిశలో మిషన్*, hi
*उल्टी दिशा का मिशन*, ht *misyon nan sans envès*) is loose in every locale; "Kingdom
Education" is translated, not kept; ar renders the pastor roles masculine.

## Faith & Spiritual Life — Covenant Day (`cdfaithlife`) — Phase 2, 2026-11-27

The area's third school, and the first change to a shipped faith card. Added with
`i18n_splice_work.mjs`, never a re-extract: 351 units kept, 172 added (171 Covenant Day plus
Charlotte Christian's new `beliefs.headline`), 2 dropped in all nine locales. The two drops
are deliberate: one Charlotte Christian statement-of-faith article was removed under the
site's rated-E-for-everyone rule, and the old "ten-point" headline went with it. The two
articles after it kept their translations, and their `at` moved from `articles[8]`/`[9]` to
`[7]`/`[8]` (the splice joins by stamp). The removed article's stamp is in no work file and no
built overlay. One translator per locale wrote a stamp→translation map in the scratchpad,
applied centrally by stamp and asserted against `main`: 172 filled, 0 other `t` changed,
0 empty. The new Charlotte Christian headline is each locale's old one with only the count
dropped. The card shows nine articles in every locale.

Also in this pass: the Covenant Day Student Clubs `service.subhead` was reworded in English
("the school publishes no service-hour requirement"), so its one unit was re-spliced and
re-translated from the old rendering. And the chrome key `faith.statementOfFaith` now reads
"Belief statement, in the school’s own words", translated in all nine catalogs.

**Kept Latin in every locale:** Christ Covenant Church, Presbyterian Church in America (PCA),
the Westminster Confession, Windy Gap, Goodness Gorillas, Doulos Days, ContainIt, Moms in
Prayer, Dads Prayer Gathering, Worship Center, the course names (`Worship Leadership`,
`Christian Doctrine`, `Engaging the Culture - An Introduction to Apologetics and Worldviews`),
Bible references and staff names. Eight units are identical to English in every locale.
**`it` also keeps `High school: Windy Gap` and `Middle school: Windy Gap`** as written: Italian
uses the lowercase loanwords for the divisions throughout, as on Hickory Grove's cards.
`i18n:leaks` flags these two in `it`, and es `“Israel”` (recorded above). Both are KEEPs.

**"units", not "credits":** Covenant Day says "units", so es *unidades*, it *unità*, ar *وحدات*
and so on, kept apart from the "credits" Charlotte Christian's card uses.

**Checks:** `check:runtime`, `check:live`, `check:fr`, `check:bidi`, `check:fa`, `check:hi`,
`check:dates`, `check:moneytext`, `check:chrome`, and `check:sepdrift` and `check_figures.py`
per locale all pass. `check:digits` compared 1,557 new units and flagged 0.

**Browser (real Chrome, every card open):** es, fa and hi at 1280, fa and ar at 390. Ten cards,
nine articles, the new heading above them, overflow 0. Charlotte Christian shows nine articles
in es and fa under the new heading. In fa and ar, 20 ranges per page, 0 drawn reversed by glyph
position. At 390px one ar `2026–27` wraps at its dash, the site-wide wrap recorded above.

**Soft spots for a native reviewer:** "homeroom" has no precedent (es *aula de inicio del día*,
fr *classe de référence*, ar *حصة الصف الصباحية*, fa *کلاس آغاز روز (homeroom)*, it keeps it with
a gloss). "three-legged stool" is literal everywhere; fa keeps the idiom *چهارپایهٔ سه‌پایه* (a central edit to *یک چارپایه‌ای با سه پایه* marked the noun indefinite twice and spelled out "with three legs" clumsily, and was reverted at re-review). The fa and it `faith.statementOfFaith` headings were reworded at re-review to match the section's prose: fa *به بیان خود مدرسه* (not *زبان*, which can read as "language"), it *convinzioni* (not *credo*, a formal creed).
"Session" (the elders) is kept with a gloss in most locales. The six graduate outcomes are
imperatives in fa and hi, to match how Charlotte Christian's core values read. "1 Peter" keeps
its digit in every locale (fa *رسالهٔ 1 پطرس*, where *اول پطرس* is the usual form). ar renders
"Chaplain" *قسّيس/ة*; check it beside *راعي*.

## Faith & Spiritual Life — Carmel Christian (`cmfaithlife`) — Phase 2, 2026-11-28

The area's fourth school, and the first with an eleventh card, **Sponsoring Church**. Added
with `i18n_splice_work.mjs`, never a re-extract: 523 units kept, 196 added, 0 dropped in all
nine locales. One translator per locale wrote a stamp→translation map in the scratchpad,
applied centrally by stamp and asserted against `main`: 196 filled, 0 other `t` changed,
0 empty. The eleven belief articles are translated whole, one unit each, and the `…` in
`articles[4]` and `articles[8]` stays mid-article in every locale.

Also in this pass, each re-translated from that locale's old rendering:
- **Student Clubs**, 2 units (`service.footnote` and the `not-a-club` flag): only the group's
  name changed, to `CCS Prayer Ministry`. Splice: 2 dropped, 2 added per locale.
- **Financial Aid**, 1 unit (Carmel's "A related entity" box): only the last two sentences
  changed, to say the Give page routes gifts through the Foundation. Splice: 1 dropped,
  1 added per locale. Every figure and `**` span is unchanged.
- **Course Offerings**: Carmel's new tag paths joined existing units. Splice: 0 and 0.
- **Chrome:** `cards.faith-spiritual-life.church` and `faith.churchName` (`{{church}}.`) are in
  all ten catalogs. `churchName` ends in `।` in `bn` and `hi`, as `faith.mission` does.

**The card title per locale:** es *Iglesia patrocinadora*, bn *পৃষ্ঠপোষক গির্জা*, ht *Legliz ki
patwone lekòl la*, te *ప్రాయోజక చర్చి*, fr *Église de tutelle*, fa *کلیسای حامی*, it *La chiesa
promotrice*, hi *प्रायोजक चर्च*, ar *الكنيسة الراعية للمدرسة*. In ar the shorter *الكنيسة الراعية*
was set aside because *راعي* is also "pastor" in this area, so it could read "the pastoring
church".

**Kept Latin in every locale:** Carmel Baptist Church, Baptist Faith and Message, Carmel
Educational Foundation (CEF), Windy Gap, Young Life, SC Auditorium, Worship Center, Carmel
Room, Prayer Room, S202, See You at the Pole, Imago Dei Week, Connexion Week, House, Crew,
ABLE, the Ignite band names, Impact Week, The Timothy Project, Operation Christmas Child,
Sudan Interior Missions (SIM), CCS Prayer Ministry, Dads for Carmel, HS Mom’s Prayer, ES
Parent Book Study, Parent University, Pack N’ Pray, “A Carmel Christmas”, the course names
(including `Sixth`/`Seventh`/`Eighth Grade Bible`), Bible references and staff names. 21
units are identical to English in every locale, all of them these names.

**One RTL fix, fa only.** The Sponsoring Church card opens with the church's name in bold
and a period, then the school's quoted tie to it. In fa the quote began with Latin
(«Carmel Christian School…), so the period, the `«` and the quote's first words joined
the bold name in one left-to-right run, and the opening guillemet was drawn inside it. The
quote now opens with a Persian word, «مدرسهٔ Carmel Christian School…», as ar's already
did (*«تلتزم Carmel…*). Measured in Chrome after the fix: in fa and ar the period and `«`
sit left of the bold name. **Watch for this shape on any card that puts a Latin name in
bold before a quote that also starts with Latin.**

**Checks:** `check:runtime`, `check:live`, `check:chrome`, `check:dates`, `check:moneytext`
(all in the build), `check:fr`, `check:bidi`, `check:fa`, `check:hi`, and `check:sepdrift`
and `check_figures.py` per locale all pass. `check:digits` compared 1,791 new units and
flagged 0. `i18n:leaks` finds nothing new in the area: its only hits are the three keeps
recorded above (es “Israel”, it's two Windy Gap titles).

**Browser (real Chrome, headless, every card open):** es, fa and hi at 1280, fa, ar and es
at 390. Eleven cards in registry order with the new title translated, eleven articles, no
English sentence from Carmel's units left on the page (the same probe finds 130 on the
English page), page overflow 0. In fa and ar, 50 ranges per page, 0 drawn reversed by
glyph position. `audit:daterender` (all nine) and `audit:moneyrender` (es, fr), full sweep,
both clean.

**Soft spots for a native reviewer:**
- **Grade ranges like `K–1st`:** each locale has its own form. es *K–1.º*, it *K–1ª*,
  hi *K–1ली*, ht *K–1ye ane*, fr *Kindergarten–1re année*, bn *কিন্ডারগার্টেন–গ্রেড 1*.
- **"Sixth and 7th grade"** mirrors the English mix of a word and a digit: it *La sesta
  classe e la classe 7*, ar *الصف السادس والصف 7*, bn *ষষ্ঠ শ্রেণি ও গ্রেড 7*.
- **ABLE:** the acronym is kept, and each locale translates the three phrases with the
  English beside them so the letters still map. In ar the letters do not map.
- **The five graduate outcomes:** adjectives, as in English and Hickory Grove, not Covenant
  Day's imperatives. "Relational" is the weakest everywhere: fr *Tournés vers les autres*,
  ar *علائقيّون*, bn *সম্পর্কমুখী*.
- **Wording no earlier card used:**
  - "position papers": es *documentos de posición*, fr *prises de position*,
    fa *بیانیه‌های موضعی*, ar *أوراق المواقف*.
  - "Elder Liaison": glossed, with the English kept in parentheses.
  - "Guidance Office": translated in most locales. bn keeps it Latin with a gloss, hi keeps
    it Latin, and te translates it with the English in parentheses.
- **One typo in the source:** `articles[2]` says "He and is now exalted". Every locale
  translated the meaning; the English quote is printed as the school published it.

## Faith & Spiritual Life — Charlotte Catholic (`cchsfaithlife`) — Phase 2, 2026-11-29

The area's fifth school and the first Catholic one. It has ten cards: there is no What the
School Believes card, because the school publishes no statement of faith of its own. Added with
`i18n_splice_work.mjs`, never a re-extract: 719 units kept, 205 added, 0 dropped in all nine
locales. One translator per locale wrote a stamp→translation map in the scratchpad, applied
centrally by stamp and asserted against `main`: 205 filled, 0 other `t` changed, 0 empty.

Also in this pass, each re-translated from that locale's old rendering, changing only what the
English changed:
- **Student Clubs**, 7 units (7 dropped, 7 added): the Campus Ministry club roles became the
  school's Peer Ministers quote, "a diocesan requirement" was dropped, and the service subhead,
  deadline row, footnote and Club Catalog Service line now give both deadlines (March 1 on two
  school pages, April 1 in the 2026–27 handbook).
- **College Support**, 2 units (2 and 2): the grade-9 and grade-12 timeline lines give both
  deadlines.
- **Compare**, 1 `metric-values` unit (1 and 1): Charlotte Catholic's service-row tip, now four
  short sentences with both deadlines.

**Grades now written as digits in two re-worded units.** In the Club Catalog Service line and
the Compare tip, `bn`, `fa`, `it` and `ar` had spelled "9th grade" and "10th–12th" as words.
The re-translation writes the digits, so the figures match the English and `check:digits`
sees them.

**Theology titles follow Course Offerings.** The 27 units whose English is already on
Charlotte Catholic's Course Offerings card take that card's shipped rendering verbatim, so the
two areas agree. The course titles are kept English there, so they are here. There are two
exceptions, both for the card's sake:
- **ht** writes the row label "Theology" as *Teyoloji*, matching the prose and the locale's
  majority spelling, where Course Offerings has *Teoloji*.
- **ar** translates the group name "Philosophy" (*الفلسفة*) and the row label "Theology"
  (*اللاهوت*). ar Course Offerings keeps its department names Latin, but on this card both sit
  among Arabic labels and beside *مقرّرات اللاهوت المطلوبة*.

**Kept Latin in every locale:** Diocese of Charlotte, Mecklenburg Area Catholic Schools (MACS),
Catholic Schools Office (CSO), Diocese of Charlotte Foundation, Catholic Charities, Camp
Thunderbird, Hogar Immanuel, Mustard Seed Communities, Glenmary Missions, CMG Connect, Canvas,
Campus Ministry (as Student Clubs keeps it), the club names (Peer Ministers, Voices for Life,
Fellowship of Christian Athletes, Roamin' Catholic …), St. Augustine Scholars Program (SASP),
Family Covenant Agreement, the course titles, Bible references and staff names. 20–24 units per
locale are identical to English, all of them these names. fr adds three that are the same word
in French (`Admissions`, `Confession`, `Service`): `i18n:leaks` lists them, and they are KEEPs.

**This is the first card with Catholic liturgical vocabulary.** Each locale uses its own
Catholic usage, not the Protestant words the four earlier schools' cards use for worship:
es *Misa*, *Adoración*, *Confesión*, *días de precepto*; fr *messe*, *Adoration eucharistique*,
*fêtes d'obligation*; it *Messa*, *Adorazione (eucaristica)*, *feste di precetto*;
fa *مراسم عشای ربانی* (as this school's Course Offerings card already had), *آیین اعتراف*;
ar *القداس*, *السجود للقربان الأقدس*, *سرّ الاعتراف*; hi *मिस्सा*, *पापस्वीकार*;
bn *খ্রিস্টযাগ*, *পাপস্বীকার*; te *దివ్యబలి పూజ*, *పాపసంకీర్తనం*; ht *lamès*, *Konfesyon*.

**Checks:** `npm run build` green, including `check:live` (red in Phase 1, by design),
`check:runtime`, `check:chrome`, `check:dates` and `check:moneytext`. `check:fr`, `check:bidi`,
`check:fa` and `check:hi` pass. `check_figures.py` (all four topics) and `check:sepdrift` pass
for all nine. `check:digits` compared 1,935 new units and flagged 0. `i18n:leaks` finds nothing
new in the area beyond the fr keeps above. A script-purity scan finds no foreign script (bn's
`।` danda excluded), no Eastern digits, no Arabic ي/ك in fa, and no stored bidi characters.

**Browser (real Chrome, headless, every card open):** es, fa and hi at 1280, fa, ar and es at
390. Ten cards in registry order, no English sentence from the 205 units left on the page, all
ten re-worded units translated, page overflow 0. In fa and ar, 21 ranges per page, 0 drawn
reversed by glyph position; a 2× close-up confirms `2026–27` and the `9–12` chip. The Compare
service tip renders translated in es and fa.

**Soft spots for a native reviewer:**
- **Mass** and **Adoration** are new in most locales. es capitalizes *Misa*, *Adoración* and
  *Confesión* so *Adoración* is not read as the general "worship" other cards use; the RAE
  norm is lowercase. bn, te and hi also avoid their bare "worship" word for Adoration.
- **Glosses with English in parentheses:** fa and hi title the card *… (Eucharistic Adoration)*;
  bn, te and fa gloss Holy Days of Obligation, the prayers or the Immaculate Conception.
- **Peer Ministers** is kept, glossed once: es *(estudiantes que colaboran en el ministerio)*,
  fr *(animateurs de pastorale entre pairs)*, it *(animatori tra pari)*, ar *خدّام الأقران*,
  fa *خادمان همتا*.
- **Chaplain** is masculine in es, fr, it and ar (a priest's post). ar uses *المرشد الروحي*
  here, against *قسّيس/ة* on Covenant Day's card.
- **"pastor"** is the Catholic word: fr *curé*, ar *كاهن الرعية* (not *راعي*), fa *کشیش*
  (not *شبان*), bn *পাল-পুরোহিত*, hi *पल्ली पुरोहित*.
- **parish** is translated in bn (prose) and hi (*पल्ली*) but kept Latin in the re-worded hi
  Clubs and College units, and in te, as Student Clubs had it.
- **Christ** stays *मसीह* in hi, to match the other faith cards; the Catholic *ख्रीस्त* is the
  alternative. te writes "Church" *చర్చి*, as Course Offerings does, not *తిరుసభ*.
- **The fa Colossians 3:14 verse** is the translator's own, after the classic Persian Bible.
- **ht "egzanpsyon egzamen"** (exam exemptions) may lean toward French.

## Faith & Spiritual Life — Trinity Episcopal (`tesfaithlife`) — Phase 2, 2026-11-30

The area's sixth school, and the first Episcopal and first K–8 one. It has ten cards: no
Sponsoring Church card, and no belief-statement block on What the School Believes. Added with
`i18n_splice_work.mjs`, never a re-extract: 924 units kept, 156 added, 0 dropped in all nine
locales. One translator per locale wrote a stamp→translation map in the scratchpad, applied
centrally by stamp and asserted against `main`: 156 filled, 0 other `t` changed, 0 empty, and
every shipped overlay pair kept. No chrome key changed.

**Course and partner names follow Trinity's other cards.** The six units whose English
already had a rendering in the locale (Hebrew Scriptures, Christian Narratives, Faith Studies,
Chapel, Not described., Financial aid) take it verbatim. The course titles stay Latin where
Course Offerings keeps them.

**One exception: the Families row label "Chapel".** Its exact-text match came from Course
Offerings, where it is a course name kept Latin in te, fr, it, hi and ar. On this card it is
a row label beside translated rows ("Chapel attendance"), so it takes each locale's chapel word
instead: te *చాపెల్*, fr *Chapelle*, it *Funzioni religiose*, hi *चैपल*, ar *الاجتماع الروحي*.
`i18n:leaks` flagged it.

**The three grade 6–8 service themes** (Feeding Our Neighbors, Understanding Our Neighbors,
Advocacy and Social Action) keep the English name with a gloss in most locales; bn first kept
them bare, as bn Student Clubs does, and `i18n:leaks` flagged it, so bn now glosses them too.

**es moves the period outside the closing quote** (`”.`), as the 238 shipped es faith
closings do. The other locales follow their own file's convention: fa and ar close `».`.

**Kept Latin in every locale:** the partner names (Nourish Up, Meals on Wheels, InReach,
Roof Above, Urban Ministry Center, Children of the World Learning Center, Galilee Ministries
of East Charlotte …), Camp Kanuga, Hendersonville, Crowders Mountain, the program names
(12 Tribes of Trinity, Koinonia, Greet the Week, Spirituality and Chapel Music, Koinonia
Representatives), `CCA`, `staculty` (the school's coined word, glossed), Bishop Sam Rodman
and staff names. 9–14 units per locale are identical to English, all of them these names.

**This is the first card with Episcopal liturgical vocabulary.** Each locale used its
Anglican/Protestant words, not the Catholic ones on Charlotte Catholic's card: Eucharist is
es *Eucaristía (Santa Comunión)*, fr *eucharistie*, it *Eucaristia*, hi *प्रभु-भोज*,
te *పరిశుద్ధ సహవాసం*, bn *ইউখারিস্ট* (not *খ্রিস্টযাগ*), fa *آیین عشای ربانی (شام خداوند)*,
ar *الإفخارستيا (العشاء الرباني)*, ht *Ekaristi (Sent Kominyon)*. Book of Common Prayer,
Revised Common Lectionary and Lessons and Carols mostly keep the English with a gloss.

**Checks:** `npm run build` green, including `check:live`, `check:runtime`, `check:dates` and
`check:moneytext`. `check:fr`, `check:bidi`, `check:fa` and `check:hi` pass.
`check_figures.py --topic faith-spiritual-life` and `check:sepdrift` pass for all nine.
`check:digits` compared 1,404 new units and flagged 0. `i18n:leaks` finds nothing new in the
area once the two fixes above landed.

**Browser (real Chrome, headless, every card open):** es, fa and hi at 1280; fa, ar and es at
390. Ten cards in registry order, none of the 156 English strings left on the page (fa and hi
keep "Head Chaplain" only as a gloss after the translated title), page overflow 0. In fa and
ar, 30 ranges per page with 0 drawn reversed by glyph position, every `».`/`”.` closing in
order, and every time pair (`8:05 … 8:45`, `8:05 … 8:30`) in RTL order at 1280 and 390.

**Soft spots for a native reviewer:**
- **Chapel word differs from Trinity's Student Clubs card** in it (*funzione religiosa* here,
  *cappella* there) and ar (*الاجتماع الروحي* here, *قدّاس* there). The faith card follows the
  area's own word for all six schools.
- **Chaplain titles** use the slash form (es *Capellán/a*, it *Cappellano/a*, ar *قسّيس/ة*)
  or the inclusive fr *Aumônier(ère)*, as Covenant Day's card does, not Charlotte Catholic's
  masculine form.
- **"Our mission is not to convert"** is rendered as "not to change anyone's religion" in
  fa and ar; ht adds *moun* ("convert people").
- **"Scholarship"** as a core value (not financial aid): es *el estudio*, fr *le savoir*,
  ht *etid akademik*. Worth a reviewer's look.
- **"child of God"** is masculine in es and it (*hijo*, *figlio*), plural in ar.
- **Grandfriends** carries the translator's own gloss in every locale; the school does not
  define the word.
- **fa CCA gloss** mixes Latin and Persian inside one pair of parentheses, so the brackets
  take RTL direction and the line reads `CCA` → bracket → `Center for` in RTL order. It is
  correct bidi, but an LTR eye reads it as scrambled.

## School at a Glance (`addschoolglanceccd`) — Phase 2, 2026-12-14

New topic `school-at-a-glance`, Charlotte Country Day only: 157 strings (1,537 words) and 25
chrome keys per locale, from a fresh extract. One translator per locale wrote a private
stamp→translation map in its own folder, never the repo; the maps were applied centrally by
`of`. A central script scan found no foreign script in any locale, and the four Latin locales
were read side by side.

**Translated whole:** the mission statement and every school quote (`as of 6/30/26` is
translated around its kept digits in every locale; fr and te first left it in English and were
brought into line). The motto `“Fortitudine Ac Pietate”` stays Latin, its gloss translated.

**Kept as published in every locale:** the 16 Heads of School names, every person's name, the
two accreditor names, and building, campus, program and county names (Cannon Campus, Our Farm,
Purdy Center…, Country Day Fund, Bold Visionary Plan, Buccaneers). Most locales gloss "Head of
School" and "Board of Trustees" once in parentheses. Upper/Middle/Lower School and Junior
Kindergarten stay Latin where each locale's existing files keep them.

**Units are never converted; the unit word follows the house rendering:** fa `جریب` and ar
`فدّان` for "acre", as `sports.fa` / `sports.ar` (native-reviewed) already write `128-acre`.
Strictly both are different units; the figure is the school's own and stays. `$86.8 million`
keeps `$86.8` and translates the word (fr `millions`, which shipped fr also uses).

**Cross-reference to another area uses that area's chrome name.** The annual-report cell
(Country Day's, removed 2026-12-15) pointed to Financial Aid & Tuition; seven locales first left the English name, now each says
`topics.financial-aid-tuition` from its own catalog. Te reads "…ట్యూషన్ విభాగంలో" so the
suffix does not fuse into a conjunct.

**`i18n:leaks` triage.** Two titles it and hi first kept English were translated by the
other seven (`Dr. Tara Christie Kinsey, Head of School`, `Board of Trustees, 2026–27`): now the
consensus form with the English as a gloss. `117 acres` in es and fr is the same word: a KEEP.

**`check:digits`:** 2 to review, both "grade nine" written `9` (es *grado 9*, fr *9e année*):
deliberate, a KEEP. **`check:money`** flagged `<Figure value=…>` in `SchoolGlance.tsx`, which
localizes inside `Figure`; `SAFE_LINE` now names it rather than allowlisting the generic
`s.value` / `c.value`.

**Browser (real Chrome, headless, every card open):** es, hi and fa at 1280; fa and ar at
390. Seven cards, translated headings, no English sentence left, overflow 0. In fa and ar the
year spans (`2025–26`, `2026–27`) and `80–85%` draw in order, checked at 2× zoom.

**Soft spots for a native reviewer:**
- **"Students / faculty of color":** fr *issus de la diversité* (titles) beside *personnes de
  couleur* (text); ht *ki pa blan*; hi *अश्वेत…*; te *శ్వేతజాతీయేతర*; bn *অশ্বেতাঙ্গ*; fa
  *رنگین‌پوست*; ar *ذوي البشرة الملوّنة*. A sensitive term in every locale.
- **"Head of School":** es *director/a de la escuela*, fr *chef d’établissement* (Dr. Kinsey
  *directrice*), ht *Direktè Jeneral Lekòl*, bn *স্কুলপ্রধান*, ar *رئيس/رئيسة المدرسة*; it, hi
  and te keep `Head of School` in prose with a gloss on first use.
- **fa ordinals** carry a digit gloss (`سیزدهمین (13مین)`), to keep the figure; the word alone
  may read more naturally.
- **es `junta directiva`** for Board of Trustees; *patronato* is the alternative.

### Charlotte Latin added (`addschoolglancelatin`) — Phase 2, 2026-12-15

Spliced into the existing work files with `i18n_splice_work.mjs --topic school-at-a-glance`:
141 kept, **105 added (997 words)**, 0 dropped per locale. One translator per locale wrote a
stamp→translation map in its own scratch folder, applied centrally by `of`.

**Kept as published, identical in every locale (28 per locale):** the 6 Heads of School and
21 Board Chairs (name-only entry titles) and the grade value `TK–12`. Two more titles are kept
whole: `Latin Leads: The Five Goals` (the plan's name, a link) and `Thies Auditorium`. Inside
prose every locale keeps Latin Fund, Vision2020, The Nest, Gratitude Report, Form 990,
Inlustrate Orbem Building, Howard Levine Athletic Campus, Providence Road, Latin Leader, Honor
Code, Principles of Good Practice and NAIS, each with a translated gloss where it helps.

**Prescribed forms, so the nine agree:** the motto is `Honor Above All (<translation>)`; the
team title is `Hawks (<the word for hawks>)`, and "red-tailed hawks" in its text is the bird;
the six core values are translated (they are not quoted). `Latin Fund, 2025–26` carries a
gloss (es *fondo anual*, fr *Le Latin Fund*…) so the title is not English.

**Bare "Latin" for the school** became "Charlotte Latin" in es, fr, it, ht, bn, hi and fa,
where it would read as the Latin language. te and ar keep bare `Latin`, as their existing
sports and travel files do: it reads as a proper name in their scripts.

**Grades served:** te, fa and hi first wrote "most new students join at TK, kindergarten,
grade 6 and grade 9", the overclaim the English review removed (pass 1, R1). All three now
say student numbers *grow* most at those grades, like the other six.

**Checks:** `check:digits` 945 units, 0 to review; `check_figures.py` and `check:sepdrift`
clean in all nine; `check:dates` 0; `i18n:leaks` shows only `128 acres` in es and fr, the same
word, a KEEP like `117 acres`. bn's only Devanagari-block character is the danda (U+0964).
`check_work_integrity.mjs` cannot compare across a splice (it counts 141 → 246 as a
violation with `--base HEAD~1`); at HEAD it is clean, and the script scan above plus a read of
the four Latin-script locales stood in for it.

**Soft spots for a native reviewer:**
- **Hawks:** fr glosses the team *faucons* (falcons) but names the bird *buses à queue
  rousse*; it *falchi* vs *poiane codarossa*; ar *الصقور*; fa *سارگپه* (the exact species,
  where *شاهین* is the familiar word).
- **"Acting Headmaster":** es *Director en funciones* and ar *مدير بالنيابة* are masculine;
  the English title is too.
- **bn `সহ-সভাপতি`** now covers both Country Day's co-chairs and Latin's vice chair;
  *যুগ্ম সভাপতি* would separate them.
- **"civility" in the mission:** it *senso civico*, ht *sivilite*, fa *ادب اجتماعی*.
- **ar "the 1980s"** is `في ثمانينيات القرن العشرين (عقد 1980)`, to keep the digits; a
  simpler form may read better.

### Providence Day added (`addschoolglancepd`) — Phase 2, 2026-12-16

Spliced into the existing work files with `i18n_splice_work.mjs --topic school-at-a-glance`:
246 kept, **97 added (1,087 words)**, 0 dropped per locale. One translator per locale wrote a
stamp→translation map for the 91 prose units in its own scratch folder, applied centrally by
`of`.

**Kept as published, identical in every locale (6 per locale):** the campaign and society
titles `Soaring to the Future`, `The Campaign for Providence Day School`, `Tomorrow Begins
Today`, `Building the Foundations for Life`, `Charging Forward` and `Cornerstone Society`.
`Charging Forward Campaign` takes each locale's word for campaign around the kept name. Inside
prose every locale keeps the people's names, every building name, Teaching Fellows (glossed),
Global Studies Diploma, Global Online Academy, Annual Fund, Alumni Association (glossed in
most), the two Southern Association names, the eight acronyms and `“2030 & Beyond”`. `TK–12`,
`16-22`, `2,060` and `$28,668,134` are char-for-char; `45 acres`, `$55 million`,
`$27.8 million+` and `$40 million+` translate the word only (fa `45 جریب (acre)` and ar
`فدّانًا`, as Country Day's and Latin's acres).

**Caught at the checks:** bn, fa and it first glossed "Class of 2024" with the English, which
printed `2024` twice (`check:digits`, 3 to review); the gloss was dropped and the count is 0.

**Checks:** `check_figures.py` and `check:sepdrift` clean in all nine; `check:digits` 882
units, 0 to review; `check:dates` 0; `i18n:leaks` shows only `45 acres` in es and fr (the
same word, a KEEP like `117 acres` and `128 acres`) and es `Campus`, a shared unit already
shipped. `check_work_integrity.mjs` is clean at HEAD (across the splice it counts 246 → 343
as a violation, as Latin's did).

**Soft spots for a native reviewer:**
- **"Head of School" gender:** es *director*, it *Nominato il prossimo Head of School*, and ar
  verbs are masculine where the language allows no neutral form. The translators used the
  role or a noun phrase wherever they could.
- **"Master's degrees" as a cell title:** it *Master*, fr *Masters*, both short.
- **"Countries of origin":** bn *মূল দেশ* and te *స్వదేశాలు* are a little loose.
- **"carport":** es *cochera*, ht *garaj machin* (a closed garage, not an open shelter).
- **"Commencement":** ht *Seremoni Gradyasyon*, es *50.ª*.

### Charlotte Christian added (`addschoolglancecc`) — Phase 2, 2026-12-16

Spliced into the existing work files with `i18n_splice_work.mjs --topic school-at-a-glance`:
343 kept, **112 added (1,081 words)**, 0 dropped per locale. One translator per locale wrote a
stamp→translation map in its own scratch folder, applied centrally by `of`. A central scan found
every English figure in every translation, no foreign script and no bidi mark.

**Kept as published (3 in every locale):** `JK–12`, `North Carolina Department of Public
Instruction` (an entry title, as the other accreditor titles) and `Apple Distinguished School`.
es and fr also keep `50+ acres` (the same word, a KEEP like `117 acres`) and fr `Associations`.
Building-only titles drop "The" and keep the English name, some with a gloss. Inside prose every
locale keeps the people's names, the buildings, Calvary Christian Day School, Christian High
School, Christian School Association of Charlotte, Inc., Master Campus Plan, Annual Fund, Giving
Day and Campus Cup (glossed where it helps), and the eleven acronyms. hi and bn reuse the
mission quote and "non-denominational" from their shipped Faith & Spiritual Life files.

**"retention" is new to the area,** and every locale keeps it apart from the house word for
re-enrollment (es *retención*, fr *fidélisation*, it *permanenza*, ht *retansyon*, bn *ধরে রাখার
হার*, te *నిలుపుదల*, hi *बने रहने की दर*, fa *ماندگاری*, ar *بقاء الطلاب*), because it is a
different figure.

**Sports and College Support re-splice:** the two Sports units (46 titles) and the changed
scholarship line were minimal edits of the shipped translation; 46 follows the old 42's form
(a word in the subhead, a numeral in the baseball text). The new College Support verify flag was
translated whole (dev-only).

**Caught at the checks:** fa and ar wrote the Baseball "18th" as a word only, which shipped that
way before this plan (`check:digits`: 2 to review); both now carry the digit gloss, fa
`هجدهمین (18مین)` as the house ordinals, ar `الثامن عشر (18)`. `i18n:leaks` found it alone
keeping `Giving Day` bare where eight glossed it; now `Giving Day (giornata delle donazioni)`. it
first wrote Leslie Kincheloe's role feminine (*segretaria*), inferring from the first name; now
neutral *alla segreteria*, as es *en la secretaría*.

**Checks:** `check_figures.py` and `check:sepdrift` clean in all nine; `check:digits` 1,044 units,
0 to review; `check:dates` 0; `check:fr`, `check:fa`, `check:hi`, `check:bidi` pass.
`check_work_integrity.mjs` is clean at HEAD (across the splice it counts 343 → 455 and the
replaced Sports stamps as violations, as Latin's and Providence Day's did).

**Soft spots for a native reviewer:**
- **"retention" / "Retention rate"** on a stat tile, in every locale (above).
- **The mission quote:** "impact the culture for Christ" and "equipping and developing" (es
  *cristocéntrica*, fr *influencent la culture pour le Christ*, ar *الحقيقة الكتابية*).
- **"chair-elect" and "chaplain":** fr *président désigné*, it *presidente designato*, ar
  *الرئيس المنتخب القادم* and *القسّ*, fa *کشیش هیئت (chaplain)*, hi *पादरी (chaplain)*.
- **"field house":** glossed in several locales beside the word for gym (it *palestra coperta*
  beside *palestra*), which may blur the two buildings.
- **"college and university scholarships":** es *becas de colleges y universidades* keeps the
  loanword.
- **fa d656ac41:** a list of Latin building names joined with Persian commas.

### Cannon added (`addschoolglancecannon`) — Phase 2, 2026-12-16

Spliced into the existing work files with `i18n_splice_work.mjs --topic school-at-a-glance`:
455 kept, **118 added (1,128 words)**, 0 dropped per locale. None of Cannon's verify notes is
extracted, so every unit is parent-facing. One translator per locale wrote a stamp→translation
map in its own scratch folder, applied centrally by `of` after a scan for every English figure,
no added figure, no bidi mark and no foreign script.

**Kept as published (in every locale):** the eight Heads of School (name-only titles), `JrK–12`,
`The Mill` and `The Outback` (the "The" is part of each name, like Latin's `The Nest`) and
`Building Bright Futures` (fa alone adds a gloss). `Adaptive Expertise`, the school's named
philosophy, is bare in six locales and glossed in ht, fa and ar; its entry text explains it, so
`i18n:leaks` flagging it is a KEEP. Inside prose every locale keeps the people's names, every
building, campaign and fund name, Cabarrus Academy, The Bolles School, Academic Resource Centers
(glossed) and the eight acronyms. hi, te, it and ar keep the Leadership Team's English job titles
with a native gloss after each, so no title takes a gender from a first name; es and fr write each
role as a function (*dirección de…*, *direction des…*); bn and ht translate them whole.

**Prescribed forms:** the motto is `Go Beyond (<translation>)`, the pattern of Latin's `Honor
Above All`; the mission and vision are translated whole as quotes. Acres keep the house words
(fa `65 جریب (acre)`, ar `65 فدّانًا`); es and fr keep `65 acres`, the same word, a KEEP like
`117 acres`. `1050` stays without a comma, as the school prints it.

**Caught at the checks (`i18n:leaks`):** fr and it left `Cannon Fund, 2025–26` bare where five
locales glossed it; now fr `Le Cannon Fund, 2025–26` and it `Cannon Fund (fondo annuale),
2025–26`, the forms each uses for `Latin Fund, 2025–26` (fa and ar keep it bare with the Arabic
comma, as their Latin Fund title does). te and it kept `The Texas Grace Audio Lab` whole where
seven dropped the article or glossed it; now te `Texas Grace Audio Lab (ఆడియో ల్యాబ్)` and it
`Il Texas Grace Audio Lab`. bn first wrote উদযাপন without the ZWNJ its shipped file uses; now
উদ্‌যাপন.

**Checks:** `check_figures.py` and `check:sepdrift` clean in all nine; `check:digits` 1,062 units,
0 to review (`35.5%`, `13:1`, `1050` and `1998–99` intact everywhere); `check:runtime`,
`check:dates`, `check:fr`, `check:fa`, `check:hi`, `check:bidi`, `check:currency`, `check:money`
and `check:spans` pass. Real Chrome (headless), every card open, in all nine locales (es, hi, fa,
fr, it and te at 1280; fa, ar, bn and ht at 390): five cards, 0 overflow, no verify text, and 0 of
8–11 year spans drawn out of order in fa and ar.

**Soft spots for a native reviewer:**
- **"instructor" in "students per instructor":** es *instructor*, fa *مدرس*, ar *مدرّس* and te
  *బోధకుడు* keep Cannon's own word apart from the house word for teacher; bn, ht, it and fr use
  the teacher word, which loses the difference. hi writes *शिक्षक (instructor)*.
- **The vision quote,** "wholehearted and adaptive contributors": every locale paraphrases it
  ("people who contribute wholeheartedly and know how to adapt").
- **The motto gloss:** bn *সীমা ছাড়িয়ে যাও* is the informal তুমি form (*আরও এগিয়ে চলো* is the
  alternative); ar *انطلق إلى ما هو أبعد*; ht *Ale Pi Lwen*.
- **"Chief Advancement Officer":** hi *मुख्य उन्नति अधिकारी* may read stiff; ht *Direktè
  Devlopman ak Ranmase Lajan* and te's gloss name fundraising outright.
- **ht French drift:** *estidyo*, *konsepsyon*, *renovasyon*, *agrandisman*, *patenarya ak
  antrepriz*: common Kreyòl, but French-leaning.
- **"homerooms"** became the plain word for classes (es *Los grupos*, it *Le classi*, fa
  *کلاس‌ها*); **"hub stops"** es *paradas principales*, ar *محطة تجمّع رئيسية*.
- **Gender:** Mike Drew and Dr. Regina Nixon take the gender the English gives ("He", "She");
  the earlier heads' notes use "the first person to…" in es, it and ht.

### Davidson Day added (`addschoolglancedd`) — Phase 2, 2026-12-16

Spliced into the existing work files with `i18n_splice_work.mjs --topic school-at-a-glance`:
573 kept, **80 added (973 words)**, 0 dropped per locale. One translator per locale wrote a
stamp→translation map in its own scratch folder, applied centrally by `of` after a scan for every
English figure, no added figure, no bidi mark and no foreign script.

**Kept as published (in every locale):** `Gateway Campus` (a cell and an entry title) and
`Davidson Day School` (an entry title). es and fr also keep `15 acres` (the same word, a KEEP like
`117 acres`); fa and ar keep `Davidson Day Fund` bare, as their Latin Fund and Cannon Fund titles
(the other seven gloss it, so `i18n:leaks` flags fa and ar: a KEEP). bn, te and hi drop "The" from
`The 2A Wells Fargo Cup`, leaving the bare name. Inside prose every locale keeps the people's
names, every street, building, campus, company and fund name, Acclaim Academy of Davidson, The
Alexander Dawson School, Berwick Academy, Gould Academy, Diploma Distinctions, Normy the Eagle and
the eleven acronyms, and the county names in `Mecklenburg and Iredell` (te writes
`Mecklenburg, Iredell కౌంటీలు`).

**Prescribed forms:** the CORE values are translated with the English word in parentheses, so the
acronym still reads (es `Valentía (Courage)`; fr drops the gloss on `Courage`, the same word); the
mission is translated whole as a quote; the team is `Patriots (<word>)`, Latin's Hawks pattern; the
strategic plan `Moving Forward, Together` and its three pillars keep their English names with a
gloss. `None` in the Endowment cell is the plain word for none (es *Ninguno*, fr *Aucun*, it, hi
*कोई नहीं*, bn *নেই*, fa *هیچ*…). No staff member's role takes a gender from a first name: es, fr
and it write roles as functions (*dirección de…*, *direction des…*, *si occupa della tesoreria*),
te, hi and it keep the English titles with a gloss, ar uses role noun phrases; only Andrew R.
Bishop is masculine, as the English says.

**The Arts:** the five rewritten venue strings (`63326994`, `369d8429`, `6c00f2a9`, `bd812366`,
`f3cbc524`, replacing `d1f75dd2`, `10d1c0b1`, `1ace0f9e`, `169aa37d`, `9e0f293f`) are minimal edits
of the shipped translations; `Gordon Theater` and `Yates Gymnasium` stay English.

**Caught at apply:** ar first wrote "25th-anniversary" as a word only, dropping the digit run; it
now carries the house gloss `الخامسة والعشرين (25)`, as `الثامن عشر (18)`. fa uses
`بیست‌وپنجمین (25مین)`.

**Checks:** `check_figures.py` (both topics) and `check:sepdrift` clean in all nine; `check:digits`
765 units, 0 to review; `check:live` green again (the five Arts stamps resolve); `check:runtime`,
`check:dates`, `check:fr`, `check:fa`, `check:hi`, `check:bidi`, `check:currency`, `check:money`
and `check:spans` pass. `check_work_integrity.mjs` counts the splice growth (573 → 653) and the
replaced Arts stamps as violations, as every earlier splice did. Real Chrome (headless), every
Glance and Arts card open, in all nine locales (es, hi, fa, fr, it, te at 1280; fa, ar, bn, ht at
390): five cards, 0 overflow, no verify text, no bare `None`, 0 of 10 year spans drawn out of order
in fa and ar.

**Soft spots for a native reviewer:**
- **"Ownership" and "Resilience" in CORE:** es and it *Responsabilidad / Responsabilità* (close to
  Latin's "Personal Responsibility"); hi *लचीलापन* reads as "flexibility" (*दृढ़ता* is the
  alternative); ht *Kenbe Fèm* chosen over French-leaning *Rezilyans*; te and bn write both as
  phrases.
- **fa `هیچ`** alone in the Endowment figure cell may read abrupt; *ندارد* is the alternative.
- **"immediate past chair":** fa *رئیس پیشین* and hi *पूर्व अध्यक्ष (immediate past chair)* lose
  "immediate" in the word itself; es *ocupó la presidencia inmediatamente anterior* may read stiff.
- **"Chief of Staff":** te *ముఖ్య సిబ్బంది అధికారి*, hi *मुख्य स्टाफ़ अधिकारी*, ar *(رئاسة الموظفين)*
  may read stiff or loose.
- **"pre-kindergarten":** es and ht keep the English word, matching their kept `kindergarten`;
  fr *prématernelle (pre-kindergarten)*; *prekínder* may read better in es.
- **"About page":** es, it and ht keep `About` as the page's name; fr *la page « About »*; ar
  *صفحة «من نحن»*.
- **ht gym:** *jimnaz* in Glance (its file's word) beside *jimnazyòm* in the Arts strings (that
  file's word).

### Charlotte Catholic added (`addschoolglancecchs`) — Phase 2, 2026-12-17

Spliced into the existing work files with `i18n_splice_work.mjs --topic school-at-a-glance`:
653 kept, **108 added (1,102 words)**, 0 dropped per locale. One translator per locale wrote a
stamp→translation map in its own scratch folder, applied centrally by `of` after a scan for every
English figure, no added figure, no bidi mark, no foreign script and a mission identical to the
locale's Faith & Spiritual Life wording.

**Kept as published (11 in every locale):** `Lumen Accreditation`, `Mecklenburg Area Catholic
Schools`, `MACS`, `CCHS Foundation` (both the governance entry and the history entry, whose "The"
every locale drops), `St. Mary’s Seminary`, `Charlotte Catholic High School`, `Our Lady of Mercy`,
`Sister Paulette Williams, RSM`, `Pineville-Matthews Road`, `MACS Fine Arts Center` and
`St. Augustine Scholars Program`. es, ht, fr and it also keep `Gala`, the same word in each, so
`i18n:leaks` flagging it is a KEEP. Inside prose every locale keeps the people's names, Rev. and
Dr., the Diocese of Charlotte and its Foundation, the Catholic Schools Office, the Sisters of Mercy,
the church, street, building and program names, MacBook Air and every institution in the
President's bio, glossed on first use where it helps.

**Prescribed forms:** the mission is the locale's Faith & Spiritual Life quote, byte for byte, so
the two areas agree; the vision is translated whole as a quote. `Strategic Framework` and the two
campaign names (`Grounded in Tradition, Focused on the Future`, `Building Faith through
Education`) keep the English with a gloss, as the plan asks. Note that the earlier campaign
titles (`Charging Forward`, `Building Bright Futures`) stay bare in es, bn and ar; the gloss here is
deliberate, not drift. `Teacher Impact Fund` and `CCHS Annual Fund` drop "The" and take a gloss
(bn keeps the Impact Fund bare). The Advisory Council is glossed after the native word (es *consejo
asesor*, hi *सलाहकार परिषद*, fa *شورای مشورتی*, ar *المجلس الاستشاري*). Word numbers stay words
("nine", "seven", "Sixteen", "four-year"), so no digit is added. "650-seat" is `650` + the house
seat phrase (te `650 సీట్ల`, bn `650 আসনের`), as each locale's `125-seat`.

**Gender:** only Michael Seeley takes a gender, as the English gives it ("He"). The Principal, the
assistant principals, the deans and the Leadership Team are written as functions (es *dirección*,
*subdirección*; fr *chef d’établissement*, *direction des…*; it *figura del Principal*), as nouns
that carry no gender (bn, ht, fa, te), or as the English title with a native gloss (hi, te, it, ar).
ar's *مدير المدرسة* for Principal is the generic masculine noun, with no gendered verb.

**Caught at the hand spot-check (es):** "Approaching $5 million" first read *Cerca de* ("about"),
now *Casi $5 millones*; "year its roots began" *año de sus orígenes*; "Toward the $10.5 million
total" *Hacia el total…* (was the stiff *Para el total…*).

**Checks:** `check_figures.py` and `check:sepdrift` clean in all nine; `check:digits` 972 units,
0 to review; `check:runtime`, `check:dates`, `check:fr`, `check:fa`, `check:hi`, `check:bidi`,
`check:currency`, `check:money` and `check:spans` pass; `i18n:leaks` shows only `Gala` in this
area.

**Soft spots for a native reviewer:**
- **"Principal" beside "President":** fr *chef d’établissement* is the word other schools use for
  Head of School; hi *अध्यक्ष (President)* can read as a board chair; ht *Direktè Lekòl* sits close
  to *Direktè Jeneral Lekòl*.
- **"charity" in the vision:** te *ప్రేమ* (love), bn *দয়া ও ভালোবাসা*, hi *प्रेम-भाव*; "uphold
  faith" fr *gardent la foi*, it *custodiscono la fede*.
- **"great books":** fr *grands livres*, fa *کتاب‌های بزرگ*, te *గొప్ప పుస్తకాలు*, each with the
  English as a gloss; a literary-canon phrase may read better.
- **"Gala":** fa *جشن خیریه* and ar *الحفل الخيري* say "charity celebration".
- **"Dedicated on the campus":** te and hi read as an opening (*ప్రారంభిస్తారు*, *लोकार्पण*), bn
  *উৎসর্গ* as a consecration; the English means both.
- **"deans of students":** es *decanos* and ht *dwayen* read as university words.
- **ar "Chaplain"** is *المرشد الروحي* (a function), where Charlotte Christian's file has *القسّ*.

### Carmel Christian added (`addschoolglancecm`) — Phase 2, 2026-12-22

Spliced into the existing work files with `i18n_splice_work.mjs --topic school-at-a-glance`: 761
kept, **89 added**, 0 dropped per locale; `financial-aid-report` gained one unit (`680f6575`, "aid
totals, averages, or aid budgets"), a minimal edit of the old label's translation in eight locales
(es already said "aid budgets" and keeps its wording). One translator per locale wrote a
stamp→translation map for 88 units in its own scratch folder, applied centrally by `of` after a scan
for every English figure, no added figure, no bidi mark and no foreign script. The mission
(`1fbdef1b`) has the same stamp as Carmel's Faith & Spiritual Life mission, so each locale's shipped
quote was copied byte for byte rather than translated again.

**Kept as published (5 in every locale):** `Cognia`, `Association of Christian Schools
International`, `Carmel Educational Foundation` (entry titles, as the other accreditor and
foundation titles), `Mission Forward` and the Latin motto `Scientia et Sapientia in Christo`, whose
text translates its meaning. Inside prose every locale keeps the people's names, Carmel Baptist
Church, CEF, Legacy Fund, Impact Report (glossed on first use in most), Student Center, STEM,
Pineville-Matthews Road, Matthews and the association names. Elementary / Middle / High School stay
English, as on Carmel's other cards in each locale.

**Prescribed forms:** the School Board, the CEF's 7-person committee, "a ministry of Carmel Baptist
Church", the Elder Liaison and Spiritual Life follow each locale's Carmel Faith & Spiritual Life
file. The mascot is `Cougar (<word>)`, the pattern of Latin's Hawks (es *puma*, fr *couguar*, fa
*شیر کوهی*, ar *أسد الجبال*, te *కొండ సింహం*). `Carmel Fund` takes the house gloss (es, fr, it, hi,
te, bn, ht) or stays bare (fa, ar), as each locale writes Latin Fund and Cannon Fund. "30th" keeps
its digits in the house ordinal (es *30.º*, it *30º*, fr *30e*, fa `سی‌امین (30مین)`, ar `الثلاثين
(30)`); word numbers (twelve, seven-person, Thirteen, thirteenth) stay words. `$1.5 million` keeps
`$1.5`. No role takes a gender from a first name: es, it and ar write Head of School, Associate
Head and the executive directors as functions; hi, te and fa keep the English title with a gloss.

**Checks:** `check_figures.py` (both topics) and `check:sepdrift` clean in all nine; `check:digits`
810 units, 0 to review; `check:runtime`, `check:live`, `check:dates`, `check:moneytext`, `check:fr`,
`check:fa`, `check:hi`, `check:bidi`, `check:currency`, `check:money` and `check:spans` pass.
`i18n:leaks`: only the five keeps above, identical in all nine. `check_work_integrity.mjs` counts the
splice growth (761 → 850, 999 → 1000) as violations, as every earlier splice did. Real Chrome
(headless), every Glance card open, in all nine locales (es, hi, fa, fr, it, te at 1280; fa, ar, bn,
ht at 390): five cards, 0 overflow, no verify text, 0 of 19 year spans drawn out of order in fa and
ar; `audit:mobile` (all nine, 320–390px) and `audit:daterender`, scoped to the Phase 2 diff, pass.

**Soft spots for a native reviewer:**
- **"discipleship"** in the core values and the strategic plan: es *discipulado*, fr *discipulat*,
  fa *شاگردسازی (discipleship)*, hi *शिष्यता*, ht *fòmasyon disip*.
- **"Advancement" (fundraising and outreach):** es *desarrollo institucional*, fr *développement*,
  ar *التطوير*, ht *Devlopman ak Ranmase Lajan*, hi and te keep the word with a gloss.
- **"Cougar":** pumas and mountain lions; fa *پوما*, ar *الكوغر* and te *కౌగర్* are the alternatives.
- **"A graduate's child":** es *la hija o el hijo de un exalumno*, it *il figlio di un diplomato*
  (generic masculine); te uses the neuter verb.
- **"Executive directors":** fr *Directeurs exécutifs* and ar *المديرون التنفيذيون* are generic
  masculine plurals, though both people named are women; it *Direzione esecutiva* avoids it.
- **fa "gifts":** *هدایا* here (the Faith file's word) beside *هدیه‌ها* in the other Glance schools.
- **hi "Head of School":** Glance *स्कूल प्रमुख* beside the Faith file's *विद्यालय प्रमुख* on the
  same page.
- **ht French drift:** *sansibilizasyon*, *agrandisman*, *patenarya*, *vitrin pou ekspozisyon*.

### Covenant Day added (`addschoolglancecovenant`) — Phase 2, 2026-12-23

Spliced into the existing work files with `i18n_splice_work.mjs`: School at a Glance 850 kept,
**124 added**, 0 dropped per locale; College Support 2 replaced (the degree tile, `74%` → `83%`
and its label); Financial Aid 5 added, 2 replaced (the narrowed tile label, the new note, box and
tag, and Covenant's `meta` date line). Two Glance units, the mission quote (`1f42aa5c`) and
`Endowments` (`2d320b2d`), have the same stamps as Covenant's Faith & Spiritual Life file, so each
locale's shipped text was copied byte for byte. One translator per locale wrote a stamp→translation
map for the other 129 units in its own scratch folder, applied centrally by `of` after a scan for
every English figure, no bidi mark, no native digit and no foreign script. The three replaced
units are minimal edits of the shipped translations; the `meta` line's new `22 Dec 2026` takes
the same form as the line's two other dates in each locale.

**Kept as published (in every locale):** `Council on Educational Standards and Accountability`
and the other accreditor titles, `Forever Covenant`, `The 1989 Society` (the "The" kept, as
`The Mill`) and the people's names. Inside prose every locale keeps Christ Covenant Church (PCA),
Warner Park, Lions Fund, Lions Theater, Wilcox C Building, Covenant Field/Davis Track, Annual
Report (glossed in most) and the association acronyms. `27 acres` follows the house words (ht
`27 akr`, as the other Glance schools; es and fr keep `27 acres`, the same word, a KEEP like
`117 acres`). `6:1-11:1` and `20-22` keep the school's hyphen.

**Prescribed forms:** "a ministry of Christ Covenant Church (PCA)", the Session's appointment of
trustees and Head of School follow each locale's Covenant Faith & Spiritual Life file. The motto is
translated as a quote, with `2 Corinthians 10:5` in each locale's book name and the digits kept
(fa `رسالهٔ 2 قرنتیان`, ar `2 كورنثوس`). "Base discounts" are tuition discounts in every locale,
and "capital campaign" is fundraising for buildings. No role takes a gender from a first name:
the board officers and Anne Warner (first athletic director) are written as functions where the
language forces gender (it first wrote *segretario* and *direttrice*; now *la segreteria a…* and
*la prima persona a dirigere lo sport*). Mark Helmer takes the English "he".

**Caught at the checks (`i18n:leaks`):** bn kept `Board of Trustees, 2026–2027` in English where
the other eight translated it; now `ট্রাস্টি বোর্ড, 2026–2027`, the form of its `2026–27` title.

**Checks:** `check_figures.py` (three topics) and `check:sepdrift` clean in all nine;
`check:digits` 1,179 units, 0 to review; `check:runtime`, `check:live` (red in Phase 1 by
design, green after the splice), `check:dates`, `check:moneytext`, `check:fr`, `check:fa`,
`check:hi`, `check:bidi`, `check:currency`, `check:money` and `check:spans` pass.
`check_work_integrity.mjs` counts the splice growth and the two replaced College Support stamps
(6 per locale) as violations, as every earlier splice did. Real Chrome (headless), every Glance
card open, in all nine locales (es, hi, fa, fr, it, te at 1280; fa, ar, bn, ht at 390): five
cards, 0 overflow, no verify text, no debt text, College Support shows 83%, and 0 of 18 year
spans drawn out of order in fa and ar.

**Soft spots for a native reviewer:**
- **"a degree beyond a bachelor's":** fr *diplôme supérieur à la licence (bachelor’s)* replaced the
  shipped tile's *troisième cycle*, which reads as a doctorate; ht *lisans* for bachelor's, so the
  teaching license is *pèmi pou anseye*.
- **"All" (two cells):** fa *همه*, ar *الجميع*, te *అందరూ*: bare under the cell titles.
- **The motto** is the translators' own wording, not a quoted Bible edition (fr follows Segond).
- **"adds to its Fireplace Room"** is ambiguous in the English; fa, ht and te read it as the room
  being enlarged.
- **hi "Head of School":** *विद्यालय प्रमुख* here (the Faith file's word) beside Carmel's Glance
  *स्कूल प्रमुख*; ar *مدير/ة المدرسة* (Faith) beside Carmel's *رئيس المدرسة*.
- **"capital campaign":** bn *ভবন ও স্থাপনা নির্মাণের তহবিল সংগ্রহ অভিযান* is long.


### Hickory Grove Christian added (`addschoolglancehg`) — Phase 2, 2026-12-23

Spliced with `i18n_splice_work.mjs`: School at a Glance 975 kept, **58 added**, 0 dropped per
locale. The mission quote (`1f42aa5c`) has the same stamp as Hickory Grove's Faith & Spiritual
Life file, so each locale's shipped text was copied byte for byte. One translator per locale wrote
a stamp→translation map for the other 57 units in its own scratch folder, applied centrally by
`of` after a scan for every English figure and no bidi mark. Hickory Grove has **four cards** (no
Finances card, user 2026-12-23).

**Tiles carry no words.** `~850` and `68` are authored without words because a tile value is not
extracted unless it is one whole word; every locale shows them as written, `16-18` isolated in RTL
at render. **Kept as published:** Hickory Grove Baptist Church, Harris Campus, Mallard Creek, MAP,
NCISAA, Metrolina Athletic Conference, Cognia, the people's names and the address
`7200 E. WT Harris Blvd.`; Early Education Center and International Student Program keep the
English name with a gloss (as Covenant's Early Education Building). **Prescribed forms:** the
vision quote, "a ministry of Hickory Grove Baptist Church" and the three Expected Student Outcomes
follow each locale's Hickory Grove Faith & Spiritual Life file. No role takes a gender from a first
name (the co-directors, Directors and Head of School are written as functions where the language
forces gender). "2s to 4s" is "children aged 2 to 4" in every locale.

**Caught at the checks (`check:digits`):** it first kept "(2s–4s)" after "da 2 a 4 anni", so the
ages showed twice; the parenthetical was dropped.

**Checks:** `check_figures.py` and `check:sepdrift` clean in all nine; `check:digits` 522 units, 0
to review; `check:runtime` (all nine resolve), `check:live`, `check:dates`, `check:moneytext`,
`check:fr`, `check:fa`, `check:hi`, `check:bidi` and `check:spans` pass; `i18n:leaks` shows no
Hickory Grove School at a Glance unit in any locale. `check_work_integrity.mjs` counts the splice
growth (975 → 1033) as one violation per locale, as every earlier splice did. Real Chrome
(headless), every Glance card open: es, hi, fa, fr, te, it at 1280; fa, ar, bn, ht at 390 — four
cards, the four tiles as written, no English sentence left, no verify text, 0 overflow, the 1995 and
2013 chips in order in RTL.
## Country Day net assets added (`ccdnetassets`) — Phase 2, 2026-12-23

One new unit per locale: the text of Charlotte Country Day's new *Net assets* cell
(stamp `ff103111`), from its Form 990 for the year ending June 30, 2026. The splice kept all
974 shipped units, added this one and dropped none. The title `Net assets` was already shipped
(Cannon, Davidson Day, Charlotte Christian), and the figure `$238,926,943` is a value field the
extractor skips. Each translation joins two shipped phrases in that locale: the Net assets opening
("what the school owns minus what it owes", Cannon's cell) and the Endowment ending "from the
school's federal tax filing (Form 990)" (Providence Day's cell). It does not copy Cannon's "from
the same filing", because Country Day's Endowment cell is from the site, not the 990. `Form 990`
stays as is; the date translates and its digits do not.

### Providence Day and Charlotte Latin net assets added — 2026-12-26

No new unit in any locale. Both schools' new *Net assets* cells reuse the shipped title and the
shipped text "What the school owns minus what it owes, on June 30, 2025, from the same filing."
(stamp `2e2aa161`; Cannon, Davidson Day, Gaston Day). Each cell sits right after its Endowment
cell, which names the filing, so keep that order. The splice kept all 1,258 units, added none and
dropped none; only the `at` paths moved.

### Gaston Day added (`addschoolglancegds`) — Phase 2, 2026-12-23

**Splice:** School at a Glance 1033 kept, 70 added, 0 dropped per locale. The same plan rewrote
Gaston Day's Sports *Facilities* card (the third-party 60 acres removed, the campus map's venues
named), so `sports` was re-spliced too: 9 added, the 6 old facilities units dropped. The renamed
care label "Director of Athletics" was already shipped (other schools' coaching roles) and needed
no translator. Nine translators, one per locale in its own scratch folder; applied centrally by
stamp after a figure and bidi-mark scan.

**Keeps and choices:** every building and field name, Gaston Day School Fund, Together We Build
Tomorrow, Lead the Way, Shanghai Shangde, Cognia, SACS CASI, the association acronyms, the county
names and "North Carolina Department of Education" (as each locale keeps NCDPI) stay English. The
cell value `10M` has one letter, so it is not a worded value and renders `10M` in every locale, as
the school prints it. `Preschool–12` is the first preschool grade span: es Preescolar–12, fr
Maternelle–12, it Scuola dell’infanzia–12, ht Preskolè–12, bn প্রি-স্কুল–12, te/hi ప్రీస్కూల్/प्रीस्कूल–12,
fa پیش‌دبستانی–12, ar ما قبل المدرسة–12. bn, te, fr and it gloss "Gaston Day School Fund" as the
annual fund (the school calls it "formerly the Annual Fund"); es, ht, fa, ar and hi keep it bare
(`i18n:leaks` flags the split; both are correct).

**Caught at review:** es, it, hi and ar first gave the three division leaders feminine titles,
inferred from their first names. A first name does not say a person's gender, so each was recast
as a function: es "dirige / coordina", it "(coordina la Middle School)", hi "…का नेतृत्व … के पास
है", ar English title plus a verbal-noun gloss (رئاسة، تنسيق، عمادة). fr wrote roles as functions from
the start. Watch for this on every school whose staff are named.

**Checks:** build green (`check:live`, `check:runtime` all nine, `check:dates`, `check:moneytext`);
`check_figures.py` (both topics) and `check:sepdrift` clean in all nine; `check:digits` 711 units, 0
to review; `check:fr`, `check:fa`, `check:hi`, `check:bidi`, `check:spans` pass;
`check_work_integrity.mjs` counts only the splice growth (one violation per file, as every earlier
splice). Real Chrome (headless), every card open: es, hi, fa, fr, te, it at 1280; fa, ar, bn, ht at
390 — five cards, tiles `510`, `8:1`, `1967`, `15`, every NOT STATED chip translated, no verify text,
0 overflow.

**Known leak, not fixed here:** Sports venue `name` is a skipped field (proper nouns), so the
generic labels "Fields" and "Pool and other venues" on Gaston Day's Facilities card render English
in every locale, like "Campus" there and Charlotte Latin's "Playing fields" before them.

### Charlotte Prep added (`addschoolglanceprep`) — Phase 2, 2026-12-23

The area's first K–8 school. **Splice:** School at a Glance 1103 kept, 66 added, 0 dropped per
locale. Nine translators, one per locale in its own scratch folder; applied centrally by stamp after
a figure and bidi-mark scan (594 units).

**Keeps and choices:** Charlotte Prep, Charlotte Preparatory School, #OnePrepStrong, Writing Our Next
Chapter, Little Diversified Architectural Consulting, Cognia, the Southern Association of Independent
Schools (SAIS), NAIS, NCAIS, the American Montessori Society, Fast Facts, Sardis Road, Boyce Road,
Uptown Charlotte and every person's name stay English. `PreK–8` stays as published in every locale,
like `TK–12` and `JK–12`. `The Prep Fund` takes the annual-fund gloss in es, ht, fr, it, te, fa and
hi; bn writes `Prep Fund (বার্ষিক তহবিল)` without the article, as its other fund titles do; ar keeps
it bare. People / Program / Potential (the plan's goal names) stay English with a gloss. fr and fa
quote the mission in « », as their shipped quotes do. Every named staff member and trustee is written
as a function (es *ocupa la presidencia*, it *ricopre la presidenza*, fr *assure la présidence*, ar
verbal nouns, hi नाम + role + English title), never a gendered title from a first name: the
`addschoolglancegds` lesson held.

**Caught centrally:** hi wrote the History title "Todd Ballaban becomes Head of School" with a stray
comma ("Todd Ballaban, Head of School बनते हैं"), which read as the appositive title; the comma was
removed.

**Render issue found here, fixed in a follow-up (2026-12-24):** in fa and ar the title
`#OnePrepStrong` drew as `ONEPREPSTRONG#`. `keepLatinPunctuation()` now has a shape D (an LRM before
a `#` that opens a Latin word, render time only), mirrored in `check:bidi`, and `audit:rtlpunct`
measures it. No overlay carries a mark.

**Checks:** build green (`check:live`, `check:runtime` all nine, `check:dates`, `check:moneytext`);
`check_figures.py` and `check:sepdrift` clean in all nine; `check:digits` 594 units, 0 to review;
`check:fr`, `check:fa`, `check:hi`, `check:bidi`, `check:spans` pass; `i18n:leaks` shows only the
documented `117 acres` / `128 acres` keeps; `check_work_integrity.mjs` counts only the splice growth
(one violation per file, as every earlier splice). Real Chrome (headless), every card open: es, hi,
fa, fr, te, it at 1280; fa, ar, bn, ht at 390 — tiles `440`, `8:1`, `614`, `1971`, five cards,
translated NOT STATED chips, no verify text, 0 overflow; `2025–26` draws in order in fa (checked at
2×, LRI…PDI present).

**Soft spots for a native reviewer:** "Countries represented" (hi, te, bn, fa read literal); the
Director of Equity, Belonging, & Engagement title in every locale; "extended day" (kept English with
a gloss in bn, hi, te, fa); "unaudited" (ht *pa odite* leans French); te "graduates" (గ్రాడ్యుయేట్లు)
where పూర్వ విద్యార్థులు may suit a K–8 school.

### Trinity Episcopal added (`addschoolglancetrinity`) — Phase 2, 2026-12-24

Spliced with `i18n_splice_work.mjs`: School at a Glance 1169 kept, **90 added**, 0 dropped per
locale. Two units share a stamp with Trinity's Faith & Spiritual Life file, the mission quote and
the History title "The Honor Code", so each locale's shipped text was copied byte for byte. That
keeps the mission identical across the two areas. One translator per locale wrote a stamp→translation
map for the other 88 units in its own scratch folder. The maps were applied centrally by `of`,
after a scan for every English figure, an empty value or a bidi mark.

**Kept as published:** True North, Trinity Fund, Giving Day, ImaginOn, First Ward, St. Paul’s
Chapel, Ground Zero, SAIS, NAIS, NCAIS, the National Association of Episcopal Schools, the four
endowed funds' names, Form 990, every person's name and the address. `K–8` and the tile figures
stay as written. "staculty", the school's own coined word, stays and is glossed once in the
Faculty note. "Trinity Fund, 2025–26" keeps the fund's name in every locale; ht, te, fr and it add
a gloss, as several locales did for Gaston Day School Fund (`i18n:leaks` flags it, a KEEP). fr, fa
and ar quote in « », their house style.

**Caught centrally before the checks:**
- ht, te, fa and ar glossed Ground Zero with an outside fact ("where the World Trade Center
  stood", "the site of the twin towers"). The glosses were removed, so the line states only what
  the school states.
- fr and it first wrote "du 9/11" / "il 9/11". Both now say "11 septembre (9/11)" / "l’11 settembre
  (9/11)", keeping the figure. `check:digits` lists the extra `11` in es, fr and it, a deliberate
  rewording and a KEEP.

**Caught in the browser:** in fa and ar, the nickname quote in "Father “Smokey” Oats" drew on the
wrong side. Its opening mark sat between Persian or Arabic letters and a Latin word, so it resolved
RTL (fa showed `«Smokey «Oats`). Both now write the whole name in Latin, "Father “Smokey” Oats", so
the marks fall between Latin words and draw in order. A data fix, with no mark added; `audit:rtlpunct`
passes in both.

**Soft spots for a native reviewer:** the race note is new wording in every locale. hi uses
`अश्वेत` for "Black or African American", the word its "of color" cells already use. "lifers" is
rendered or glossed differently in each locale (es "(de toda la vida)", it “studenti a vita”, ar
«أبناء المدرسة منذ البداية»), and no live page defines the term.

## Transportation & Carpool (`transportccd`) — Phase 2, 2026-12-24

New topic `transportation`, Charlotte Country Day only: 133 strings and 17 to 21 chrome keys per
locale (plural forms differ), from a fresh extract, plus three re-worded After School strings (1,079 kept, 3 added, 3
dropped per locale). The clock times, time ranges and route names were filled by rule from the
English, so no digit was typed by hand. Everything else was written against each string's field path.

**Kept as published in every locale:** the stops and campuses (Westminster, Cornwell Center, Little
Church, Cannon Campus, Bissell Campus…), roads, buildings, Extended Day, JK, Business Office (with a
gloss), Uber and Lyft. `Supervised Morning Wait` and `Late Wait Carpool` keep the name with a gloss.
The form's own words “Registration Closed” stay English with a gloss, because that is what a parent
sees on the form. The other school quotes are translated inside their quotation marks.

**Times:** `7:20 am` is `7:20 a.m.` everywhere but ar, which writes `صباحًا` / `مساءً`, as After School
does. **Route names:** `Route #1` keeps its `#`, except in fa and ar (`مسیر 1`, `الخط 1`): there a `#`
between an Arabic-script word and a digit draws on the far side of the number.

**"Carpool"** is the school's drop-off line, not only shared rides. es, it and ht keep the word; bn, te
and hi write it in their own script; fr uses *covoiturage* for the names and *dépose / reprise* for
the act; fa and ar say "by car" (`رفت‌وآمد با خودرو`, `التوصيل بالسيارات`).

**Caught in the browser:** each stop was one bidi unit that opened on a Latin name, so it ran left to
right and Arabic drew `صباحًا` ahead of the stop. `Transportation.tsx` now sets the unit right to left
in fa and ar and isolates the time inside it. No mark is stored. *(Replaced 2026-12-25, plan
`routelines`: the stop grid and route lines keep the name and the time in separate boxes, so that code
is gone. The place pills went the same day, plan `servicemap`: the service-area map and its list
replaced them.)*

**Checks:** `i18n:leaks` lists only fr `CONTACT`, the same word, a KEEP. `check:digits` 2 to review, both
KEEPs: fr writes ninth graders as `9e` and third grade as `3e année`.

**Soft spots for a native reviewer:** "late activity bus" (fr *bus tardif*, it *autobus tardivo*, hi
*देर वाली बस*, te *ఆలస్యపు బస్సు*: it must read as "runs late in the day", not "is delayed"); "pass"
(fr *abonnement* / *carte*, ht *kat bis*, ar *بطاقة*); "Lightning hold"; the fa and ar area names.

## Transportation & Carpool, Cannon (`transportcannon`) — Phase 2, 2026-12-24

93 new strings per locale; Country Day's 133 kept. No chrome key was added.

**Kept as published in every locale:** `hub` (glossed as a group stop where the page explains it),
My Cannon Portal, School Hours, Transportation (the page names), After School Care, Kings Crossing,
Dorton Park, `South Charlotte` in its quote, and Lower / Middle / Upper School. The
Admission Office keeps its name with a gloss. The other school quotes are translated.

**"Drop-in"** is a family that rides now and then, not a place to call in. es, fr, it, ht, fa and ar say
"occasional" (*viaje ocasional*, *trajet occasionnel*, *corsa occasionale*, *detanzantan*, `سفر موردی`,
`رحلة عرضية`), which differs from After School's *acceso libre* for care. bn, te and hi keep `drop-in`, as
After School does, with a gloss at the fare.

**Leaks report, all KEEP:** es `PORTAL` and fr `CONTACT` (the same words); `DROP-IN` in bn, te and hi.

**Soft spots for a native reviewer:** "hub"; ar `دزينة` for the school's "a dozen"; "early-dismissal day".

## Transportation & Carpool, Providence Day (`transportpd`) — Phase 2, 2026-12-25

107 new strings per locale: 100 here, six in Financial Aid and one in After School. The seven outside this
area are revisions of their approved predecessors. No existing translation changed and no chrome key was added.

**Kept as published in every locale:** every pickup area, stop, road and building (Outreach Center, Freedom
Park, Dining Hall, Regal), `country club`, Charger Commons, Blackbaud, Extended Day, Lower School, and
Transportation as the page name. Transitional Kindergarten follows each locale's earlier choice: English in
es, fr, it and ht; translated in bn, te, hi, fa and ar. The school's quoted form words (“Morning Only”,
“unless”, “students of all ages”) are translated inside their quotation marks.

**"Pickup" here is the child boarding the bus**, not a parent collecting a child, so the area rows do not
reuse the carpool card's word: fr *Départ*, bn *ওঠা*, te *ఎక్కడం*, hi *सुबह बस*, fa `سوار شدن`, ar `الصعود`.

**A street address in fa and ar puts the street first.** `5815 Carmel Road` drew as "Carmel Road 5815" after
RTL text, which `audit:rtlpunct` does not look for. Both now say "Carmel Road, number 5815" in words.

**A time inside a Farsi sentence draws the number to the right of `a.m.`**, as on Country Day and Cannon. It
reads in the right order from right to left. Changing it would be a render change for the whole site.

**Checks:** `check:digits` 0 to review; `check:sepdrift` 0; the leaks report lists only it `ONLINE` (the same
word, KEEP). `check_work_integrity.mjs` compares by position, so it reports every plan that rewords English; a
comparison by English text found nothing changed.

**Soft spots for a native reviewer:** "tryouts" (es *pruebas*, ht *esè ekip*, te *జట్టు ఎంపిక*); "central for
… families" about a stop; "Dining Hall exit drive".

## Transportation & Carpool, Charlotte Latin (`transportlatin`) — Phase 2, 2026-12-26

125 new strings per locale (114 here, 11 in After School, which are revisions of their approved predecessors) and
27 chrome keys for the departure board. No existing translation changed.

**Kept as published in every locale:** every stop, street, lot and building, Fly Zone, Hawks’ Club, Talons, Remind,
Parent Portal, Family Directory, the division names, and Transportation as the page name. "Walk-Up Only" is the
school's own term, so it stays in English with "on foot only" in brackets. "CLS Transportation, <email>" is the same
in the Latin-script and Indic locales and takes `،` in fa and ar.

**Seniors and juniors are named by year, never by a grade number the English does not have:** es *último / penúltimo
curso*, fr *dernière / avant-dernière année*, te చివరి / మూడో సంవత్సరం, hi `seniors` / `juniors`. "Sophomores" is
"tenth grade" in words, for the same reason.

**The drawn line on the board is never called by the word for a bus route:** fr *trait* (not *ligne*), it *tratto*
(not *linea*), ar `الوصلة` (not `خط`), te `గీత`.

**The AM and PM codes are whole words in bn, te, hi, fa and ar** (te `మధ్యాహ్నం`, "afternoon", is wider than a 36px column), so the
phone layout ran them over the band. No check saw it: nothing was clipped and the page did not overflow. The five
languages now put the code on its own line above the band (`src/index.css`, after the `dp-*` rules). Look at the
phone layout by eye when a locale is added.

**In fa and ar the two morning addresses for Freedom Park say the street first**, then "number 1332" in words, as for
Providence Day.

**Checks:** `check:digits` 0 to review; `check:sepdrift` 0; `check:live` passes again (Phase 1 left it waiting on the
11 reworded After School strings). The leaks report lists only the rider chip `Lower School, TK–5` and the contact
line, both KEEP.

**Soft spots for a native reviewer:** "enrichment" (es *enriquecimiento*, hi *एनरिचमेंट*, ar *الأنشطة الإثرائية*);
"your rider" as the picker's label; "riders can walk up only".

## Transportation & Carpool, Charlotte Catholic (`transportcatholic`) — Phase 2, 2026-12-27

121 new strings per locale: 118 here and three in Financial Aid, two of which are revisions of their approved
predecessors. No existing translation changed and no chrome key was added. Times and bus names were filled by rule.

**Kept as published in every locale:** every stop, MACS and its full name, Student Center, Deck B, the streets
(Walsh Avenue, Pineville-Matthews Road, Little Avenue), Holy Trinity, Harris YMCA, and the page names
Transportation and Daily Schedule. The two quoted lane descriptions are translated inside their quotation marks.

**A bus number stays as printed** (`8-A`, `A-16`) after the locale's word for bus: es *Autobús*, fr *Bus*, fa
`اتوبوس`, ar `الحافلة`.

**Freshmen and sophomores are "ninth grade" and "tenth grade" in words**, seniors and juniors by year, as for
Charlotte Latin. "Homeroom" takes each locale's rendering from Faith & Spiritual Life.

**Two passes, two words where the locale has them.** The parking pass is es *pase de estacionamiento*, fr *permis de
stationnement*, it *pass*, ar `تصريح`. The bus pass keeps the area's earlier word (fr *carte*, ht *kat*, it *tessera*,
ar `بطاقة`).

**Caught by eye in fa and ar: "8-A" drew as "A-8"**, a different bus. The hyphen is neutral and the digit takes the
Arabic word's direction. "2-D" and "3-D" had drawn as "D-2" and "D-3" in Arts, course, club and summer cards at five other
schools. `keepLatinPunctuation()` now puts a render-time LRM before a number joined by a hyphen to one capital
letter (shape E), `check:bidi` tests it, and `audit:rtlpunct` measures it. No mark is stored.

**Checks:** `check:digits` 0 to review; `check:sepdrift` 0; the leaks report lists only fr `Parking Deck B`, the same
words in French, a KEEP. All 63 bus times match the English in order in every locale.

**Soft spots for a native reviewer:** "learner's permit" (it *foglio rosa*, fa `مجوز کارآموزی رانندگی`); ht *CHWAZI
DAVANS* for the ASSIGNED chip; "mark late"; "half day".

## Transportation & Carpool, Gaston Day (`transportgaston`) — Phase 2, 2026-12-27

91 new strings per locale: 81 here, nine in After School and one Compare note. Seven of the After School strings and the
Compare note revise their approved predecessors. No existing translation changed and no chrome key was added.

**Kept as published in every locale:** every stop and route name, PM Shuttle (glossed as an afternoon shuttle on its cost
cell), Academic Building, Visual and Performing Arts Center, Henry Center, J.B. Davis Drive, Preschool, pre-K, the
page name Cost & Financial Aid and its link “Bus Routes”. The two quoted lines about opening car doors are translated
inside their quotation marks. "Director of Campus Operations" and "Dean of Students" are translated, with the
English beside them.

**A route name with a slash is spaced in bn, te, hi, fa and ar** (`Belmont / Cramerton`). Their wider Latin letters split
"Cramer-ton" in the grid's name column, and no check sees it: nothing is clipped. "The Sanctuary/Lake Wylie" already
breaks at its spaces.

**fa and ar spell out the speed limit's unit** (`10 مایل در ساعت`, `10 أميال في الساعة`), because "10 mph" drew as
"mph 10". The figure and the unit are unchanged. The other seven keep `10 mph`.

**After School keeps its own words:** *acceso libre*, *san randevou*, *accueil ponctuel*, *ingresso libre*, `حضور موردی` and
`الحضور المباشر` for drop-in care.

**Checks:** `check:digits` 0 to review; `check:sepdrift` 0. The only strings left in English are the route names and the PM SHUTTLE
chip, all KEEP. The 22 times on the routes card match the English in order in every locale. `check_work_integrity.mjs`
reports four per locale because it compares by position; a comparison by English text found nothing changed.

**Soft spots for a native reviewer:** the ON TIME chip (es *PUNTUALIDAD*, ht *ALÈ*, ar `في الموعد`); "care sheet" (es *hoja
informativa*, fr *fiche d’accueil*, te *సంరక్షణ పత్రం*); "awning" (te *పందిరి*, hi *छज्जा*, ht *twati*).

## Joined lists in Kreyòl — 2026-12-26

`Intl` has no Kreyòl data, so a bare `new Intl.ListFormat('ht')` joins with the English "and" ("Middle School and
Upper School"). Every list a component joins goes through `listText()` in `src/lib/format.ts`, which writes "ak"
with no comma before it. An "and" inside a school's own category name ("Science, STEM, and Discovery") stays.

## Speak with the school, batch 1 (`voicepass`) — Phase 2, 2026-12-24

383 English strings reworded in Faith & Spiritual Life, Learning Support and the Compare cells that
restate them (398 work-file entries per locale: 196 / 144 / 58). Every one was translated as a
**revision of its approved predecessor**, paired by path and text, never as a fresh translation.

**The rule for the four batches that follow.** Where the English dropped its quote marks and scraps of
school wording, the translation drops them too and speaks naturally. A quote still in the English
stays a quote. Nothing puts back a "the school says" the English removed, or removes one it kept.

**One untouched string changed, bn and te only:** Charlotte Catholic's Learning Support headline used an
older word for "executive function" (bn *নির্বাহী কার্যকারিতা*, te *కార్యనిర్వాహక నైపుణ్యాలు*) above a row label
and body using the loanword. Both now read *এক্সিকিউটিভ ফাংশন* / *ఎగ్జిక్యూటివ్ ఫంక్షన్*, as the shared row label does.

**Corrected centrally, against the English:**
- "Not all of its students are Catholic" read as "none are" in hi and fa; now hi *हर छात्र … नहीं है*, fa *چنین نیست که همهٔ …*.
- fr "participating Catholics" was *pratiquants* ("practicing"); now *participants*.
- it "three units" of a language was *tre anni*; now *tre unità*.
- ar "identified" learning differences was *مشخّصة* ("diagnosed"); now *حُدِّدت*. ar "on the same page" was word for word; now *متوافقة في التوجّه*.

**`check:digits`: 3 to review, all KEEPs already approved:** `.5 credit` in words in fa and ar, `1:1` as *یک‌به‌یک* in fa.
`i18n:leaks` lists nothing from this batch.

**Soft spots for a native reviewer:**
- **"self-advocacy":** es *autodefensa* and ar *الدفاع عن الذات* can read as self-defense. it (*far valere le proprie esigenze*), te and fa
  now use "speaking up for one's own needs" throughout.
- **"accommodations":** it now says *adattamenti* in every reworded line; seven untouched Learning Support lines still say *accomodamenti*.
- **"psychoeducational":** hi, bn and ht each keep two approved forms, split by school.
- bn "make a difference for Christ" (*ইতিবাচক পরিবর্তন*); ht "immersive"; it *conta anche funzioni significative*.

## Speak with the school, batch 2 (`voicepass2`) — Phase 2, 2026-12-24

172 English strings reworded in College Support, High School Placement and the Compare notes that restate them
(155 / 12 / 5 per locale). Same method and rule as batch 1: each is a **revision of its approved predecessor**.
No untouched translation changed.

**Corrected centrally, against the English:**
- it *la GPA* (Davidson Day, Cannon) and *transcript* (Gaston Day) now follow the untouched text on the same cards;
  a stray gloss came out of "research defenses".
- ht "quintile" and "decile" have two approved words each (*senkyèm* / *kentil*, *dizyèm* / *desil*), split by school.
  Five new lines were moved to the word their own page already uses. ht "self-advocates" was *defann tèt yo*
  (can read as self-defense); now *pale pou tèt yo*.
- hi "decile" is likewise split by school (*दशमक* on Charlotte Catholic, *डेसाइल* elsewhere); three new lines now match.
- fa "that policy would say whether…" read as a policy that *used to* say it; now *مشخص می‌کند*.

**`check:digits`: 1 to review, a KEEP already approved:** es `9.º/10.º/11.º/12.º` for the grade list `9/10/11/12`.
`i18n:leaks` lists nothing from this batch.

**Two pairs of figures are deliberate.** `73d87890` and `6cc66a71` each state two figures the school itself publishes.
`deaa1a25` is a dev-only `verify` flag, so its research wording never reaches a parent.

**Soft spots for a native reviewer:**
- **"stand out"** (students): ht *fè yo remake*, te *ప్రత్యేకంగా నిలవడం*, fa *متمایز شدن*, bn *আলাদা করে নজরে আসা*.
- **"caseload"** (students per counselor): ar *عبء الحالات*, bn *কাজের চাপ*, fa *بار کاری*; hi keeps the English word.
- **"shape of the class":** bn *ব্যাচের চেহারা*; fr rewords it as *répartition de la promotion*.
- ht "percentile" is *pousantil* in every new line; some untouched lines and the catalog label still say *pousantaj*.
- bn *quintile* stays in Latin letters; older Charlotte Christian lines may use *কুইন্টাইল*. te *కాలవ్యవధి* for the
  15-year window; older lines may use *గవాక్షం*.
- hi "median" is *मध्यमान*, the approved word everywhere; some readers take it as "mean", so a change would be site-wide.
- fr *établissement pourvoyeur* for "feeder school"; ar *رؤية كتابية للعالم* can also read as "written".

## Speak with the school, batch 3 (`voicepass3`) — Phase 2, 2026-12-24

197 English strings reworded in The Arts, Sports and the Compare and Course Offerings lines that restate them
(151 / 41 / 3 / 2 per locale). Same method and rule as batches 1 and 2: each is a **revision of its approved
predecessor**. No untouched translation changed.

**Corrected centrally, against the English:**
- "The school's athletics site" read as a *track-and-field* site in fr (*site de l'athlétisme*), it (*sito
  dell'atletica*) and ht (*sit atletism*). It is now *site sportif*, *sito sportivo*, *sit atletik*.
- es had dropped "a.m." from a 7:30 a.m. audition time. ar had given a staff title a gender the English does not state.
- te "turned around" (a program) was mistranslated in the approved text; it is now *విజయాల బాట పట్టించారు*.
- bn "arts department" was *চারুকলা*, which reads as visual art only; now *আর্টস বিভাগ*.

**`check:digits`: 0 to review. `i18n:leaks` lists nothing from this batch.** Two staff quotes stay in English, as
before (`ce45e843`, `8bae775e`).

**"Chorus" and "choir" are deliberate English words on Trinity's page.** The school calls the 5th-grade ensemble
chorus and the 6th-grade one choir, and `33805960` / `7e5f2123` explain it, so most languages, which have one word
for both, keep the two in Latin letters. ht and ar put them in brackets after their own word.

**Soft spots for a native reviewer:**
- **"Athletic trainer"** is a medical role with no exact word: es *fisioterapeuta deportivo*, fr *préparateur sportif*,
  ar *مدرّب رياضي*, bn *ক্রীড়া প্রশিক্ষক*, fa *مربی ورزشی* / *بدنسازی درمانی*. All are the forms already approved; most can
  read as "coach". it *sala per le cure agli atleti* for "training room" (`26dda6e5`); fa keeps the approved
  *اتاق تمرین*, a practice room.
- **"Finalist placement"** (not a win): ar *مراكز نهائية*, fa *راه‌یابی به مرحلهٔ نهایی*.
- **"Quieter results since":** ht *pi modès*, te *నెమ్మదించాయి*, bn "fewer successes since", hi *शांत*.
- **"Regional adjudications":** fr *auditions régionales*, es *certámenes regionales*, bn *আঞ্চলিক বিচার*.
- **"Chapels" and "commencement"** (Trinity, K–8): ar *الاجتماعات الروحية*, where an older line says *القدّاسات*;
  te *స్నాతకోత్సవం* may sound too formal for grade 8; hi keeps both English words.
- **"Seventh and 8th grade"** mixes a word and a digit in it, bn and fa, because the English does (`b5a49c63`, `d58cd5e6`).
- es "Best Stage Management" is *Mejor Regiduría Estudiantil* in `6487e679`; other Latin lines say *Regidora*.

## Speak with the school, batch 4 (`voicepass4`) — Phase 2, 2026-12-24

221 English strings reworded in Financial Aid, After School, Summer Programs and the Compare lines that restate them
(105 After School / 96 Financial Aid report / 8 Summer / 7 Compare / 5 Tuition & Aid content blocks per locale). Same
method and rule as batches 1–3: each is a **revision of its approved predecessor**. No untouched translation changed.

**The five content blocks are in `financial-aid-tuition.content`,** built by `i18n_build_content_overlay.mjs`. In the
two long tuition-history blocks (`4a6fd4d4`, `97ac78b4`) only the last sentence changed; the quotes are untouched.

**Corrected centrally:** units left in English in the approved text: it `/week`, `/day`, `/month` and "lo stack
completo", bn `/week` and `/day`, hi and fa `/month` (`ea849f22`, `ab9a5c7b`, `60b3f9b2`). Untouched lines may still carry some.

**Must stay as they are:** `574c468e` (Gaston Day) says funds *may* run out by August. `2e766f31` / `15fafda1`
(Davidson Day) say a 15:1 ratio is *higher*, meaning more students per adult, and both are about a 2020 page.

**`check:digits`: 4 to review, all kept.** "3rd child" is an ordinal word in hi, fa and ar (`5858aa7e`), and "noon" is
*दोपहर 12 बजे* in hi (`1da1f181`). `i18n:leaks` lists nothing from this batch.

**Soft spots for a native reviewer:**
- **"Adaptive experts"** (`121d7494`), a school's own phrase: es *expertos adaptativos*, ht *ekspè ki konn adapte yo*,
  it *esperti capaci di adattarsi*, bn, hi and te "experts who adapt to the situation".
- **"Rolling" deadline** (`574c468e`, `9af695ba`): fr *au fil de l'eau*, hi *निरंतर (rolling)*, it *scadenza continua*.
- **"Not published"** (`bef8b198`, `37eb5440`) stays in English in fr and it, as approved. The it label elsewhere is
  *Non pubblicato*.
- **Award / grant / scholarship:** ar *منحة* covers all three. fa now has *کمک‌هزینهٔ اعطایی* for a grant, while untouched
  labels say *میانگین بورس*. te grant is *గ్రాంట్*, no longer *సహాయం*.
- **Deposits:** it *acconto* and fa *بیعانه* for a camp, *deposito* and *ودیعه* for enrollment; bn *অগ্রিম জমা* and *জামানত*.
- **Care terms:** hi *स्कूल-पूर्व देखभाल* can read as "preschool care". fa extended care is *مراقبت تکمیلی*; one untouched
  Davidson Day question says *مراقبت گسترده*. ar drop-in is *الحضور المباشر*; two Compare notes say *الحضور العارض*.
- **Camp:** te is *శిబిరం* in Compare too, matching Summer Programs. fr Compare keeps *camps*, the cards say *stages*.
- **"First responders"** (`5de62fbb`): fr *premiers intervenants*, ar *المستجيبين الأوائل*.
- hi `b7978482` writes "three million dollars" as *मिलियन*, not lakh. te `77475e79` adds "(rounding)" after *సవరణ*.
- **"Enrichment"** at Gaston Day (`b45428a9`, `fd8f34b3`) is the English word in bn and it, as at the other schools; untouched
  Gaston lines may still say *সমৃদ্ধিমূলক* or *arricchimento*.

## Speak with the school, batch 5 (`voicepass5`) — Phase 2, 2026-12-24

290 English strings reworded in Student Clubs, Admissions, Course Offerings, School at a Glance, Global Exposure,
Transportation and the Compare cells that restate them (92 / 64 / 41 / 20 / 3 / 2 / 68 per locale), plus six lines in
the locale catalogs. Same method and rule as batches 1–4: each is a **revision of its approved predecessor**. No
untouched translation changed. This is the last batch.

**The six catalog lines** are `cardLabels.verdictSynthesized`, `verdictSynthesized_1a1d` (same words as the first),
`staffFromAggregated`, `aggregatorNotUsed`, `compare.clubs.tipQuoted` and `finAid.metersCaption`. No check notices a stale
translation of a changed catalog line, so a later edit to one of them must be carried to all nine by hand.

**Corrected against the English:**
- "By" a date read as "before" it in much of the approved text in es (*antes del*), fr (*avant le*), ht (*anvan*) and ar. The
  new lines use *a más tardar el*, *au plus tard le*, *pa pita pase* and *بحلول*. **Untouched lines still carry the older form.**
- ar "every quarter" had been *every semester* (`7821c989`). bn, hi and te "by graduation" at Trinity, a K–8 school, no
  longer suggests a university degree (`1732644d`). it Covenant Day's two new lines say *Kindergarten*, as its section title
  does; five untouched lines there still say *scuola dell'infanzia*.
- A courtroom artist's gender, which the English does not state, came out of es and ar (`55b2a774`).

**Area words were kept apart on purpose,** so a new line matches its untouched neighbors: it *caparra* and *lettere di
raccomandazione* in the Admissions guides, *deposito* and *referenze* in Compare; ar *دفعة* and *عربون* for a deposit likewise;
bn *জমা* in Charlotte Latin's guide, *ডিপোজিট* in Compare; fr *au fil de l'eau* in the guides, *en continu* in Compare;
te *నీడ-రోజు* for a shadow visit; fa *هیئت آموزشی* in School at a Glance, *هیئت علمی* elsewhere.

**`check:digits`: 2 to review, both kept, both hi:** "Fifth and sixth" is *कक्षा 5 और 6* (`59c76b86`), and "1-on-1" is
*1:1 (आमने-सामने)* (`54a93d8e`). `i18n:leaks` lists nothing from this batch.

**Soft spots for a native reviewer:**
- **"Developmental lens"** (`f7f612de`), Charlotte Christian: every language says "by the students' stage of development".
- **"Sits atop"** a program (`477fa35d`, `cfe389c6`): every language says "is built on" it.
- **"Advocacy trip"** (`7e873291`, `16e81776`): es *viaje de defensa de causas*, fr *voyage de plaidoyer*, ar *رحلة مناصرة*.
- **Montessori "grading"** (`9a8fa006`) means ordering by size: ht says so; es and fr *gradation*, fa *درجه‌بندی*, ar *التدرّج*.
- **"Dismissal"** beside suspension and expulsion (`8cc5ded2`): es *la baja*, it *allontanamento*, bn "being dropped".
- es `be6b8e71` keeps *siglo 20*, not *XX*, because figures are copied as written.
- fr writes *le Kindergarten* in Compare and *la Kindergarten* in the guides, and *maternelle* for Covenant Day, all as approved.
- "Runner-up": fr *deuxième place*, so it does not read as a Blumey *finaliste*.

## Speak with the school, batch 6 (`voicepass6`) — Phase 2, 2026-12-24

320 English strings reworded in College Support, High School Placement, Sports, The Arts and the Compare cells that
restate them (150 / 4 / 60 / 93 / 13 per locale), plus eight lines in `en.json`. These are the milder lines, part 1 of 2.
Same method and rule as batches 1–5: each is a **revision of its approved predecessor**. No untouched translation changed.

**The eight catalog lines** are `nav.footerDisclaimer`, `school.dossierKicker`, `sections.gradeTrusted` and, under
`highSchoolPlacement`, `categoryLinked_one`, `categoryLinked_other`, `notAnAdmitRateText`,
`acceptanceNotMatriculationText` and `noRankingsText`. es, fr and it changed all eight. The other six already said "its page"
in `categoryLinked_*` (ar in all six plural forms), so they changed six. No check notices a stale translation of a changed
catalog line, so a later edit to one of them must be carried to all nine by hand.

**Corrected against the English:**
- "Known" commitments (`6b83a66a`, `9f9d58ef`, `80451926`) means the ones **we know of**, never "famous": es *de los que tenemos
  constancia*, fr *dont nous avons connaissance*, it *di cui abbiamo notizia*, ar *معروف لنا*, fa *خبر داریم*.
- es, fr and it no longer give a Shakespeare finalist's gender, which the English does not state (`10a7d180`).
- it "probation" (`3c94bb83`, `a4e5051b`) is *periodi di prova disciplinare*; it had been *libertà vigilata*, a criminal-law term.
- hi *मध्यमान* is glossed "(median)" where it stands beside *औसत* (`bb9f98b2`, `93e2dcae`, `e772198f`).
- "A placement count" for a gap year (`7af65c38`) is the number of students who take one, in es, bn, hi and ar.
- ar football is *كرة القدم الأمريكية* in `d5f2290d`, `25683454` and `4bd6d212`. **Untouched sports lines still say *كرة القدم*,**
  which reads as soccer.
- fa restored three digits it had spelled out (`6a9debd3`).

**One word per idea, new lines only.** Untouched neighbors may keep an older word: es *orientador* (some Carmel lines still
*consejero*); fa *نمایه* for the School Profile; hi *profile* is feminine; bn *ভর্তি-সুযোগের তালিকা* for an acceptance list; ht
*senkyèm* for a quintile. te writes *profile* in Latin letters everywhere, as its neighbors do, and "counselor" in Latin in
College Support but *కౌన్సెలర్* in most Compare cells.

**`check:digits`: 4 to review, all kept.** fa and fr write the "7 of 16" pair as *7/16*, the form the same line uses elsewhere
(`3bef0931`); ar and hi write "5th/6th and 7th/8th" as *5/6* and *7/8* (`ebfa41dd`). `i18n:leaks` lists nothing from this batch.

**Soft spots for a native reviewer:**
- es `315c16c9` *cantera de honores*; `bda62c30` neutral coaches. ht `bae6a34e` *top-6* beside *top-sis* elsewhere.
- it *adattamenti* and *accomodamenti* are both used for accommodations (`9a5a51b2`, `bd6845cc`).
- fr *orchestre* for a band (`9ee26992`) beside Hickory Grove's *harmonie*. hi and ar write deciles in digits (`5aa9403f`).
- fa *بخش میانی دوره* for "the middle of the class" (`944b9fa7`, `d6883da9`), since *میانه* also means median.
- "Athletic trainers" (`f862e480`, `83997ffd`): fa *مربیان بدنسازی درمانی*; ar *المدرّبون الرياضيون* can read as "coaches".

## Speak with the school, batch 7 (`voicepass7`) — Phase 2, 2026-12-24

457 English strings reworded in Financial Aid, After School, Student Clubs, Learning Support, Faith, Admissions, the smaller areas
and the Compare cells that restate them, incl. three tuition-history blocks. Milder lines, part 2 of 2, and the last batch. Same
method and rule as batches 1–6: each is a **revision of its approved predecessor**. No untouched translation changed.

**Corrected against the English:**
- "Almost two weeks" is thirteen days, so no locale says "two weeks" for the January 2 to January 15 gap: es *casi dos semanas*, fr *près
  de deux semaines*, ar *بأسبوعين إلا قليلًا*. Only Charlotte Latin's aid line (`19f3ebf9`) says "thirteen days".
- "Incidental charge" (`7439f09f`, `57b93a6f`) is an **extra charge billed apart from tuition**, never a "small" one (Extended Day runs to
  $900 a month) and never "accidental": ht *frè anplis*, hi *अतिरिक्त शुल्क*, ar *رسم إضافي منفصل*.
- A date with "by" is "no later than", where some old text had "before": es *a más tardar*, ht *pa pita pase*.
- "Should be four / five" is a guide, not a rule: fr *devrait*, it *dovrebbe* (`ac1c7848`, `3447bc14`).
- ar football is *كرة القدم الأمريكية* in `1ed617aa`. Untouched lines may still say *كرة القدم*, which reads as soccer.
- hi "per rider" (`d8da50ee`) is *बस से आने-जाने वाले हर बच्चे के लिए*; *प्रति सवारी* could mean "per ride".
- "Its reports" (`4d34b572`, Gaston Day) are the ones sent to colleges. Most locales say so; fr and ht leave it to the headline above.
- Units left in English beside a price ("/month", "/wk", "/hr") are translated in the lines this batch touched: es, bn, ht, te, fa, it, hi.
  **Untouched neighbors still have some,** mostly in it, fa, bn and hi.

**One word per idea, new lines only.** it keeps *le grades 1–5* and *enrichment* in After School, *classi* elsewhere, as the approved
cards do. es keeps each section's own *escuela* or *colegio*. "Cost Planner" follows each locale's card title in it and fr. "Honor
society" stays in English in it and te.

**`check:digits`: 8 to review, all kept.** es, fa and fr split "5:00/6:00" into two times; es writes "3, 10 o 12"; es, fr and it gloss 9/11 as
11 September; fr writes freshman to senior as 9e to 12e. `i18n:leaks` lists nothing from this batch.

**Soft spots for a native reviewer:**
- "Learning cottages" (`a328af4b`) is glossed as small temporary classroom buildings; "umbrella" (`b4c497e7`) as what groups the rest.
- it and ht "induction" into an honor society is *ammissione* / *admisyon* (`d0b56eec`, `e842fdaa`, `f6a616a6`), close to school admission.
- fr *accueil élargi* and it *accoglienza prolungata* for wrap-around care (`492bc5cb`, `b8ecabf5`).
- te *జోక్యం* for an intervention (`dcfe6195`, `7a4963ff`) can read as "interference"; North Carolina is spelled two ways.
- bn *প্রায়* in "almost two weeks" can also mean "about". fa "rising" grades are *پایه‌های ورودی* (`8449082f`).

## Arabic: football is not soccer (2026-12-24)

46 lines in Sports, After School, Summer Programs and Compare called American football *كرة القدم*, the everyday word for soccer. The
sport label itself read the same for both. They now say **كرة القدم الأمريكية**, and soccer stays *كرة القدم*. Flag football is *كرة القدم
الأمريكية بالأعلام (flag football)*. This closes the "untouched lines" noted under batches 6 and 7.
- **Cannon's "pro footballer" is a soccer player,** so that headline keeps *كرة قدم*. Read the card before changing the word "football".
- Names stay in English: Mr. Football, NC Football News, Cougar Football.

### The same fix in ht, fa, fr and bn (2026-12-24)

192 more lines, now matching each locale's own site labels (`en.json` "Football" and "Soccer"):

| | American football | soccer |
|---|---|---|
| ht | foutbòl ameriken | foutbòl |
| fa | فوتبال آمریکایی | فوتبال (*فوتبال اروپایی* where both stand side by side) |
| fr | football américain | soccer |
| bn | আমেরিকান ফুটবল | সকার |

- Flag football keeps each locale's own term (*flag football*, *فوتبال پرچمی*, *ফ্ল্যাগ ফুটবল*), and Gaelic football is a third sport.
- English titles a card keeps in English stay as they are: Associate Head Football Coach, Director of Football Ops, Mr. Football.
- **Soft spot for a native reviewer:** fr *soccer* is the North American word. It was already the site label and the majority form.

## Bus Routes & Stops: stop grid and route lines (`routelines`) — Phase 2, 2026-12-25

Chrome only, nine new keys under `transportation.*` in each catalog (more with plural forms). No overlay moved.
Words for route, stop, campus and neighborhood are the ones each locale's Transportation overlay already uses.

- **A drawn line is not a route.** fr *ligne*, it *linea* and ar *خط* already mean the bus route, so the hint calls the
  drawn line fr *un trait*, it *un tratto*, ar *الوصلة*.
- **`stopTally_*` counts routes.** ar has six forms: none is "no route stops", one and two are words (*خط واحد*, *خطان*), as in
  `routes_*`. `_many` in es, fr and it is for millions and never shows. fr uses the singular at 0.
- **fa and ar wrap `{{count}}`, `{{total}}` and `{{stop}}` in U+2068…U+2069,** as `categoryLinked_*` does. A stop name is Latin.
- **Stop names use Barlow in every language.** The wider Latin letters of the bn, te, fa, hi and ar fonts split a picked
  "Westminster" or "Presbyterian" mid-word on a narrow card.
- **The picked stop's name is never translated,** so bn, hi, te and ht put their "at" around the Latin name.
- **Soft spots for a native reviewer:** ar *الوصلة* for the drawn line and *محطة في الحي* for a neighborhood stop; te *గీత*; ht *kare*
  for a table cell.

## Bus Routes & Stops: the Day chart (`daychart`) — Phase 2, 2026-12-25

11 prose strings per locale, all Providence Day's (`routes.pickups`), and 17 to 25 chrome keys under `transportation.*`
(plural forms differ). The 18 strings of the old place rows are gone. No other translation changed.

- **Words are the ones the old rows used:** es *recogida / regreso*, fr *départ / retour*, it *ritiro / ritorno*, bn *ওঠা / নামা*,
  te *ఎక్కడం / దిగడం*, hi *सुबह बस / वापसी*, fa `سوار شدن / پیاده شدن`, ar `الصعود / النزول`. The short ht axis labels say *monte /
  desann* (the child gets on and off).
- **"At school" is while the bus is at school,** not a place on the route.
- **`code.askSchool` is a short "ask the school".** It matches the Ask the School card's title, except in fr, it and ht: that title is
  "questions to ask the school", which reads oddly as a status and ran past its row at 320px.
- **A time that ends in "p.m." closes its own sentence.** The component drops the doubled period, so keep the final period in every `sr`
  string.
- **`tally` says the order as "from the first pickup to the last"** (es, fr, it) or "earliest first" (the others). ar has six forms.
- **`5815 Carmel Road`** stays English, except in fa and ar, which put the street first (see `transportpd` above).
- **Labels must not split at 320px.** The band is about 40px wide there: check es *ESCUELA*, fr *L’ÉCOLE* and te *పాఠశాల* if a label changes.

**Checks:** `check:digits` 0 to review, `check:sepdrift` 0. The leaks report lists only `5815 Carmel Road.`, a KEEP.

**Soft spots for a native reviewer:** ht *kote bis la pase pi bonè an premye*; te *ముందుగా ఎక్కేవి మొదట*; ar `الأبكر صعودًا أولًا`.

## Bus Routes & Stops: the service-area map (`servicemap`) — Phase 2, 2026-12-25

Two new prose strings per locale, both Cannon's (`routes.places.alt`, the map's text alternative, and the Concord note), and 16 to
20 chrome keys under `transportation.legend`, `places` and `map` (plural forms differ). The other `routes.places` strings kept
the translations they had under the old paths.

- **`places.stop` is the same words as `legend.neighborhood`** in every locale. Change both together.
- **A marker is not a stop.** The caption's word for it is never the word for a stop: es *marcador*, fr *repère*, it *segnaposto*,
  ht *mak*, bn *চিহ্ন*, te *గుర్తు*, hi *निशान*, fa `نشانه`, ar `علامة`.
- **Miles stay miles.** es, fr, it and ht write `mi`: in Kreyòl *mil* also means a thousand. ar keeps `ميل` for every number, as
  a unit does on a map. The component isolates the ring label, so `map.miles` holds no mark.
- **`map.north` is one letter:** N, উ, ఉ, उ, `ش`.
- **`map.sourceLine` in fa and ar isolates `{{place}}` and `{{source}}`** (U+2068…U+2069), which are Latin. `{{date}}` comes from
  `longDate()`, which adds its own.
- **"14 named places" is the places the school names.** bn, te and hi say "the names of 14 places", because bn *নাম করা* means
  famous. ht says "14 places the school names". ar has six forms.
- **Place names are never translated,** in the list, on the map or in the text alternative.

**Checks:** `check:digits` 0 to review, `check:sepdrift` 0. The leaks report lists nothing new. In all nine languages no name, ring label or
marker overlaps at 1280px, and the map is not in the page at 390px.

**Soft spots for a native reviewer:** fa *مرکز شهر*, which can also mean downtown; it *segnaposto*; ht *an liy dwat* for straight-line
distance; te *వలయాలు* and hi *घेरे* for the rings.

## The currency symbol goes after the word "million" (`moneywords`, 2026-12-26)

Five locales write the currency symbol last, and an amount written with the word "million" rendered with the symbol in the middle
(`55 US$ millones`). `localizeMagnitudes()` in `src/lib/format.ts` now puts it after the word. **The data does not change:** a work
file still holds `$55 millones`, US-style, and nothing here is ever typed by hand.

| Locale | Word forms known | Joined as | Example |
|---|---|---|---|
| es | millón, millones | `de` | `55 millones de US$` |
| fr | million, millions | `de` | `55 millions de $US` |
| it | milione, milioni | `di` | `55 milioni di USD` |
| bn | মিলিয়ন | a space | `55 মিলিয়ন US$` |
| ar | مليون | a space | `55 مليون US$` |

- **A `+` stays last:** `27,8 millones de US$+`.
- **Two figures sharing one word print one symbol:** `$14.7 o $14.8 millones` → `14,7 o 14,8 millones de US$`.
  When the first is 10 times the second or more it is plain dollars, so `$500 o $1 millón` keeps both.
  Below that it is read as millions, and no ratio gets every case right: `$100 a $55 millones` would lose the symbol on the 100. For
  a plain-dollar first figure, put two or more words between the two (`$100 y hasta $55 millones`).
- **French uses the singular below 2:** `$1.5 million` → `1,5 million de $US`. In the other four languages a leftover English "million"
  gets no joining word.
- **The Bangla genitive moves onto the symbol:** `$3 মিলিয়নের বেশি` → `3 মিলিয়ন US$-এর বেশি`.
- **Arabic isolates the figure and the symbol separately,** with مليون outside both.
- **Another form of the word fails the build.** `check:moneytext` has its own, wider word list ("billion" and "thousand" included). It
  cannot see two figures joined by more than one word (`$14.7 y casi $14.8 millones`), so write those with the word twice. A new form
  goes in `MAGNITUDE` (`format.ts`). A new locale that writes its symbol last needs three rows: `MAGNITUDE`, and `MAGNITUDE_WORDS` and
  `EXPECTED` in `scripts/check_money_text.mjs`.

**Stray English fixed:** "million" left in translated sentences became *millions* (fr, six strings in `college-support` and two in
`financial-aid-report`), *milioni* (it, two) and মিলিয়ন (bn, two). Carmel Christian's `$1.5 millions` became the singular (fr).

**Soft spot for a native reviewer:** the joined forms themselves, above all bn `মিলিয়ন US$-এর`. Each joining word is one
table cell; the Bangla ending `-এর` is in `localizeMagnitudes()` itself.

## SouthLake Christian Academy (`add-southlake-christian`) — Phase 2, 2026-12-27

The 14th school: 1,085 new prose units per locale, three school-specific card titles in the nine catalogs, and four shared Compare row
notes re-translated because they now name SouthLake (`tuition-middle`, `run-ms12`, `aid-awarded`, `aftercare-cost`).

**Kept in English everywhere:** course titles, program names (`After the Academics`, `Academic Development Center`, `Eagle Club`), team
names, college names and the school's document titles (`Athletic Handbook`, `Quick Facts`, `New Family Guide`).

**Decided centrally, after the translators finished:**

- **Course department headings translate** (`Health / PE`, `Arts Appreciation`, `Writing / Math Foundations`). It, ar and te had left some
  of them in English.
- **`$3+ million` is worded, not copied.** The money formatter cannot join `$3+` to a translated "million", so bn is `$3 মিলিয়ন+`, it is
  `più di $3 milioni`, and fr, es and ar say "more than $3 million".
- **"Latest pickup" is a deadline.** In ar it is آخر موعد للاصطحاب. Older Arabic strings use أحدث, which reads as "most recent". They were
  not changed here.
- **A date in the AP results `year` column** (`May 2025`) stayed in English in all nine, because the extractor skips that field. The column
  now holds the bare year, like every other school's.

**Soft spots for a native reviewer:** the mission and vision quotes, "rising" grades, the by-date enrollment-fee wording, sports terms
(faceoff, kills, redshirt), the glosses on valedictorian and salutatorian, "transcript", and in te the rolling-admission wording.

## SouthLake Christian Academy, Learning Support (`lssouthlake`) — Phase 2, 2026-12-28

115 distinct new strings per locale: the new section, its sixteen Compare cells and one Financial Aid line.

**Kept in English everywhere:** the program names (`Academic Development Center`, `Wilson Reading System`, `Language Enrichment`,
`Math Enrichment`, `NILD`, `Search and Teach`, `Eagle Clinic`, `Educational Plan of Action`, `Tutorial Study Hall`) and the grade
division names, as in the six earlier sections.

**Decided centrally, after the translators finished:** "the school's Learning Support page" in the fee row keeps `Learning Support` in
English in bn, ht, te and fr, like the two notes already in that row. Es translates it, as its two notes do.

**Read the same way in all nine:** "NILD follows a set of tests" means the tests come first.

**Soft spots for a native reviewer:** "documented learning disability" beside "learning difference" (fr and it use one phrase for both);
"trained educational coach / therapist"; "readiness skills"; "benchmarks"; "school counseling" beside the center's own "mental health
counseling" (fr `accompagnement des élèves`); "bullying prevention" in te and ht; and "accommodations" (ht `akomodasyon`, it
`adattamenti`), where earlier schools' cards use two words.

## SouthLake Christian Academy, Faith & Spiritual Life (`faithsouthlake`) — Phase 2, 2026-12-28

201 distinct new strings per locale: the new section, its eleven Compare cells, and one reworded line each in Clubs and Arts.

**Kept in English everywhere:** `Crown & Anchor Discipleship Club`, `Student Mission Fellowship`, `Walking With Dads`, `Windy Gap`,
`Deep Roots`, `Chapel Band`, `Learn and Serve Week` (with a gloss) and the grade division names. `Missions Week` follows each locale's shipped
title. The course title `Theology of Religions` stays English except in es, whose Course Offerings card already translates it.

**The statement of faith is translated whole.** "well- pleasing" (with the space) and "God-head" are the school's own text and change
nothing in a translation. Where the articles open with "That…", hi and te keep the word; bn and ht open as plain statements.

**The Westminster documents** are named in the locale's language with the English in brackets in es, fr, it, ht, fa and ar, and in English with one
gloss in the others. Earlier schools' cards keep the English alone; they were not changed.

**Puerto Rico** on the Clubs footnote now has the spelling the Faith card uses in te, hi and ar.

**A trap in the apply step:** filling work files by English text alone also reached Charlotte Country Day's approved "Advisory" course title. It was
put back. Fill only entries that are blank at `HEAD`.

**Soft spots for a native reviewer:** "public head and representative", "substitutionary", "convicts men of sin" and "sanctification" in the statement;
"biblical stewardship"; "Sought in hiring"; "Worship Leader"; and "juniors" (te *మూడో సంవత్సరం*, hi *तीसरे वर्ष*, ht *twazyèm ane Upper School*).

## SouthLake Christian Academy, Transportation & Carpool (`transportsouthlake`) — Phase 2, 2026-12-28

116 distinct new strings per locale. No existing translation changed and no chrome key was added.

**Bus route names stay in English, with the color beside them** in the ten route rows: es `Red Route (roja)`, hi `Red Route (लाल)`. A parent
matches the name to the school's schedule and BusRight. Sentences use the English name; fr and it repeat the color there.

**The White, Gold and Blue dismissal groups are the other way round** (es *Grupo blanco (White)*), because they are grade groups, not buses.

**Kept as published in every locale:** every stop and road, Hampton Hall, `BusRight`, `FACTS`, `After School Care`, and, with a gloss, `Late Wait`,
`No Service Needed` and `Main Entrance`.

**The $90 monthly price** keeps the English's open question: a payment plan, or one month's price. "Deposit" uses the locale's shipped word,
which does not say whether it is returned; Ask the School asks.

**Soft spots for a native reviewer:** the driving directions from Denver and Huntersville; "Late Wait" (it must not read as "is delayed"); the CLOSED
chip (fr *CLOSES*, it *CHIUSE*, agreeing with "registrations"); "Denver pickup", which is the Denver entrance, not the town.

## Carmel Christian courses (`carmelcourses`) — Phase 2, 2027-01-02

166 new units per locale, 136 dropped, all Carmel's. The 3,290 kept units are unchanged in every locale.
`check_work_integrity.mjs` reports one violation per locale here, because a splice changes the string count. That is expected.

- **Kept in English everywhere:** course titles, `Cougar Community Time`, and the level names `Pathways`, `Standard`,
  `Honors` and `Advanced Studies`, which match the tags on the same rows.
- **A course named inside a description keeps its English title** ("after Biology and Chemistry"), so a parent can find the row.
- **`6th Grade Math`, `7th Grade Math` and `8th Grade Math` are translated** because Hickory Grove shares those strings.
  They sit beside English titles such as `Honors 6th/7th Grade Math`. That is the shared-string rule, not a leak.
- **`Advanced · Gr N` follows each locale's own word for the `Advanced` tag:** es, ht, fa and hi translate it; bn, te, fr, it and ar keep it.
- **"Early 20th century"** is `siglo XX`, `XXe siècle` and `XX secolo` in es, fr and it. `check:digits` lists those three.

**Soft spots for a native reviewer:** "old-earth and young-earth views", "trade-offs" (worded as what each choice gains and
loses), "artist statements", "concept art", "main stage shows", "first impressions", and "quarter" (a quarter of the school year).
