---
name: moneywords
title: Put the currency symbol after the word "million", not before it, in the five languages that write it last
status: implemented
phases: 1
created: 2026-12-26
branch: fix/moneywords
prs: [664]
---

# Put the currency symbol after "million" in Spanish, Bangla, French, Italian and Arabic

## Goal

Amounts written with the word "million" render with the currency symbol in the middle in five
languages. Providence Day's endowment goal reads `55 US$ millones` in Spanish, and its campaign
total reads `27,8 US$ millones+`. After this change they read `55 millones de US$` and
`27,8 millones de US$+`. Done when no page in those five languages prints the symbol before the
word, a build check fails if one ever does again, and the other five languages are byte-identical.

## Context

**The cause.** `localizeMoneyText()` (`src/lib/format.ts:473`) finds `$55` and rewrites it with
`money()`. Where the locale's symbol trails (es, bn, fr, it, ar, decided by `currencyLeads()`),
that gives `55 US$`, and the word that followed the figure is left after the symbol. The
abbreviated forms are fine: `$3.25M` has its own branch and renders `3,25 M US$`.
Where the symbol leads (en, ht, te, fa, hi), `$55 million` is already right.

**Scale, measured 2026-12-26 with the real `format.ts`** over every `t` in
`src/data/overlays/work/*.json` (20,303 strings per locale): **45 strings in each** of es, bn, fr,
it and ar, 0 in the others. They sit in School at a Glance (most, 19 of them short card
values), College Support, Financial Aid and After School. The locale catalogs hold none.
"Million" is the only magnitude word in the corpus; there is no "billion" or "thousand".

**Shapes in the data** (all handled by the prototype below):

| Shape | Example (`t`) | Today | After |
|---|---|---|---|
| plain | `$55 millones` | `55 US$ millones` | `55 millones de US$` |
| `+` after the word | `$27.8 millones+` | `27,8 US$ millones+` | `27,8 millones de US$+` |
| two figures, one word | `$14.7 o $14.8 millones` | `14,7 US$ o 14,8 US$ millones` | `14,7 o 14,8 millones de US$` |
| Bangla genitive | `$27.8 মিলিয়নের বেশি` | `27.8 US$ মিলিয়নের বেশি` | `27.8 মিলিয়ন US$-এর বেশি` |
| Bangla hyphen form | `$14.8 মিলিয়ন-এর` | `14.8 US$ মিলিয়ন-এর` | `14.8 মিলিয়ন US$-এর` |
| Arabic (RTL) | `$55 مليون` | symbol before the word | `55 مليون US$`, each Latin run isolated |

**Three things that would bite:**

- **Arabic must not be isolated as one run.** `money()` wraps its whole output in LRI…PDI, which
  forces left-to-right. Wrapping `55 مليون US$` whole would reverse it for an Arabic reader.
  Isolate the figure and the symbol separately and leave the Arabic word outside. The `+` goes
  inside the symbol's isolate.
- **Bangla য় is stored decomposed** (U+09AF U+09BC) in all 53 places, never as U+09DF. Match both.
- **`scripts/check_rtl_bidi.mjs:156` mirrors `localizeMoneyText()` by hand** (it says so). It must
  get the same change, or `check:bidi` tests old logic. `check_currency_shape.mjs` mirrors only
  `currencyLeads()` and does not change.

**Why no check saw it.** `check:moneytext` (`scripts/check_money_text.mjs`) runs the real
`format.ts` over the whole corpus, in the build, but its three rules (`comma`, `cents`, `period`)
ask what rendering removed or doubled, never where the symbol landed. `audit:moneyrender` looks
for a raw leading `$`, and here there is none. `localizeMoneyText` has about 27 consumers; its
signature does not change.

**A small data defect found on the way.** Some translations left the English word "million" in
place, so French reads `3,76 million` where it needs `millions`:

- fr `college-support`: `6cc66a71` (two figures), `fbb32210`, `8d2b516b`, `46cccc46`, `0d27892f`, `41e79cf9`
- fr, it and bn `financial-aid-report`: `e641f30b`, `2933e34c`

## Decisions

- **Single phase.** English output is byte-identical and no English string, key or stamp changes, so
  there is no English wording to review.
- **Fix the formatter, never the figures.** The data keeps `$55 millones`, US-style, as the
  standard requires.
- **The symbol goes after the word, joined the way each language does it:** es `millones de US$`,
  fr `millions de $US`, it `milioni di USD`, bn `মিলিয়ন US$`, ar `مليون US$` (the Arabic form is
  exactly what `Intl` prints). The joining word sits in a small per-locale table beside `UNIT_SUFFIX`,
  the file's existing pattern for this. `Intl`'s own compact form is not used: it prints
  `55 M US$` and, in Bangla, changes the unit to crore.
- **Symbol and placement still come from `Intl`** through `currencySymbol()` and `currencyLeads()`.
- **The `+` stays last** (`27,8 millones de US$+`), as `$13M+` already renders `13 M US$+`.
- **`$14.7 o $14.8 millones` drops the first symbol.** `14,7 US$ o 14,8 millones` would read as
  fourteen dollars.
- **An English "million" in a translated page gets no joining word** (`55 million US$`). That is the
  fallback for a string with no translation yet.
- **Fix the stray "million" words too.** Same amounts, and the fix makes them visible.
- **An unknown form fails the build; it is not guessed.** Only the forms in the corpus are matched.

## Approvals needed

None. No card, layout or English text changes. Deploying stays a separate request.

## Out of scope

- `$3.25M`-style figures, full figures, and the leading-symbol locales.
- Any word other than "million" (none exists; the new check reports the first one).
- `src/data/overlays/financial-aid-tuition.content.*.json`, which no school page renders.

## Steps

Single-phase — changes no English text.

1. **Branch** `fix/moneywords` from an up-to-date `main`; commit this plan and its INDEX row.

2. **Write the check first, and watch it fail.** In `scripts/check_money_text.mjs` add a fourth
   rule, `magnitude`: in a locale whose symbol trails (ask `Intl` for the part order; do not list
   locales), no output may have the currency symbol followed by a magnitude word, ignoring spaces,
   U+00A0 and bidi marks.
   - Give the check its **own** word list, wider than the formatter's: million, billion and thousand
     in es, bn, fr, it, ar and English. It must not import the formatter's table.
   - A trailing-symbol locale with no word list is a finding, so a new language cannot skip it.
   - Also flag the two-figure shape: symbol, short joining word, figure, magnitude word.
   - Add fixed cases per trailing locale for every row of the table in Context, each with its
     **exact expected output**.
   - Extend `add()`, the per-locale summary line, the total and the header comment to the new kind.
   - Run it against today's `format.ts`: it must fail with findings in exactly es, bn, fr, it, ar.

3. **Fix `src/lib/format.ts`.** Add a `MAGNITUDE` table and `localizeMagnitudes()` above
   `localizeMoneyText()`, and call it first, before the existing figure pass. This prototype passed
   over the whole corpus:

   ```ts
   const MAGNITUDE: Record<string, { word: string; join: string; pair: string }> = {
     es: { word: 'mill[oó]n(?:es)?', join: ' de', pair: '[aoy]' },
     fr: { word: 'millions?', join: ' de', pair: 'ou|à|et' },
     it: { word: 'milion[ei]', join: ' di', pair: '[aoe]' },
     bn: { word: 'মিলি(?:\u09DF|\u09AF\u09BC)ন', join: '', pair: 'বা|থেকে|ও' },
     ar: { word: 'مليون', join: '', pair: 'أو|إلى' },
   }
   const FIG = '\\d+(?:,\\d{3})*(?:\\.\\d+)?'

   function localizeMagnitudes(text: string): string {
     const m = MAGNITUDE[lang().split('-')[0]]
     if (!m || currencyLeads()) return text
     const fig = (d: string) =>
       number(Number(d.replace(/,/g, '')), d.includes('.') ? d.split('.')[1].length : undefined)
     const re = new RegExp(
       `(≈)?(?:\\$(${FIG})( (?:${m.pair}) ))?\\$(${FIG})([ \\u00A0])(${m.word}|million)(ের)?(?![\\p{L}\\p{M}])(\\+)?`, 'gu')
     return text.replace(re, (_w, near = '', d1, pair, d2, gap, word, gen, plus = '') => {
       const first = d1 ? `${bidiIsolate(near + fig(d1))}${pair}` : ''
       const second = bidiIsolate(`${d1 ? '' : near}${fig(d2)}`)
       const join = word === 'million' ? '' : m.join
       return `${first}${second}${gap}${word}${join}\u00A0${bidiIsolate(`${currencySymbol()}${plus}`)}${gen ? '-এর' : ''}`
     })
   }
   ```

   - In production write it with typed callback parameters, and build each locale's `RegExp` once
     (this runs on every rendered string), not on every call.
   - French `million` is both its own singular and the English word. The code above gives it no
     joining word. After step 4 no French figure uses the singular, so leave that as is.
   - Extend the doc comment on `localizeMoneyText()`: what the pass does, why Arabic is isolated in
     two parts, and that a new trailing-symbol locale needs a row.

4. **Fix the stray "million" words** in the work files, finding each unit by its `of` stamp, never by
   position: fr → `millions`; it → `milioni`; bn → `মিলিয়ন` (decomposed য়), with `e641f30b` as
   `$27.8 মিলিয়ন-এরও বেশি`, keeping the hyphen. Change nothing else in the strings. Rebuild with
   `node scripts/i18n_build_overlay.mjs --topic <topic> --lang <code>` for `college-support` fr and
   `financial-aid-report` fr, it and bn.

5. **Mirror the change in `scripts/check_rtl_bidi.mjs`** (`localizeMoneyText` at ~L156), and add
   Arabic cases for the plain, `+` and two-figure shapes. Assert the figure and the symbol are each
   isolated and that `مليون` sits outside any isolate. Add a Farsi case showing no change.

6. **Record it.** Add a dated entry to `src/data/overlays/NOTES.md` (the rule, the table's five rows,
   the stray words fixed). In `CLAUDE.md`, add one sentence to the `check:moneytext` paragraph
   (~L1206): it also fails when a trailing-symbol locale prints the symbol before a magnitude word,
   and a new such locale needs a `MAGNITUDE` row.

7. **Verify, open the PR, merge, pull `main`**, and set the INDEX row to Implemented. Do not deploy.

## Files touched

| File | Change |
|---|---|
| `src/lib/format.ts` | `MAGNITUDE` table, `localizeMagnitudes()`, one call, comments |
| `scripts/check_money_text.mjs` | `magnitude` rule and fixed cases |
| `scripts/check_rtl_bidi.mjs` | mirrored pass, Arabic and Farsi cases |
| `src/data/overlays/work/college-support.fr.json`, `financial-aid-report.{fr,it,bn}.json` | stray "million" |
| `src/data/overlays/college-support.fr.json`, `financial-aid-report.{fr,it,bn}.json` | rebuilt |
| `src/data/overlays/NOTES.md`, `CLAUDE.md` | the rule |
| `.claude/plans/INDEX.md`, this plan | status, PR, notes |

## Verification

- [ ] **Before/after comparison** (a scratch script): load the old `format.ts` (`git show main:src/lib/format.ts`)
      and the new one beside a stub `i18n.ts`, as `check_money_text.mjs` does, and render every `t`
      and every English `text`. Expect **0 changed** in en, ht, te, fa and hi, and **45 strings
      changed** in each of es, bn, fr, it and ar. Use the same data on both sides. Read all 45 in one
      language and skim the rest. For fa and ar, stub `document.documentElement.getAttribute` to
      return `rtl`.
- [ ] `npm run check:moneytext` passes. Then the negative test:
      `node scripts/check_money_text.mjs --format <old format.ts>` fails, and only on `magnitude`.
- [ ] `npm run check:bidi`, `check:currency`, `check:money`, `check:fr` pass
- [ ] `npm run check:sepdrift -- --lang <fr|it|bn>`: 0 drifted; `npm run check:digits`: nothing to review
- [ ] `npm run build` green
- [ ] Browser audits (`npx vite preview`). `format.ts` is render code, so they switch to the full sweep
      by themselves: `audit:moneyrender`, `audit:mobile`, `audit:rtlpunct`. Skip `audit:daterender`: no date changes.
      Write each to its own log file, and run them side by side.
- [ ] Browser spot check at 1280 and 390, in es, fr, it, bn and ar. The new strings are longer, so
      check that short card values wrap cleanly:
      - `/school/providence-day/#school-at-a-glance/the-schools-finances` (plain and `+`)
      - `/school/charlotte-catholic/#school-at-a-glance/the-schools-finances` ("Approaching $5 million")
      - Charlotte Country Day's College Support cards (the two-figure sentence)
      - Trinity Episcopal and Providence Day, Financial Aid & Tuition (the fixed words)
      In Arabic, take a screenshot: the figure is on the right, then `مليون`, then `US$` with its `$`
      on the right of `US`. The text alone cannot show this.

## Risks

| Risk | Mitigation |
|---|---|
| A later translation uses a form the pattern does not match (`millón`, a new Bangla ending) | The check's wider word list fails the build |
| The formatter and `check_rtl_bidi.mjs` drift apart | Step 5 changes both in one PR; `check:moneytext` runs the real code |
| Nobody here reads these languages to confirm the joining words | They are the ordinary forms; each is one table cell, easy to change if a speaker objects |

## Open questions

- Does the user prefer another form, such as `US$55 millones`, common in Latin American papers?
  **Default:** the forms above, which keep the symbol last everywhere on the page.

## Implementation notes

- **`check_rtl_bidi.mjs` runs the live code, not a mirror.** Step 5 asked for a hand copy. It reads `MAGNITUDE`,
  `magnitudePattern()` and `localizeMagnitudes()` out of `format.ts` instead, as it already did for
  `keepLatinPunctuation()`, so there is no second copy to drift.
- **Two figures share one symbol only when the first is under 1,000 and less than 10 times the second.** The prototype dropped the first
  symbol always, which would have turned `$250,000 o $1 millón` into 250,000 millions.
- **`audit:mobile` was also run in es, fr, it, bn and ar** at 320px. Its default is English, where nothing changed.
- **French singular (outside the original scope, picked by the developer at review):** Carmel Christian's `$1.5 millions` is now
  `$1.5 million`, and French "million" takes "de". The plan had assumed no French figure uses the singular.


### Adversarial review 2026-12-26

| Pass | Found | Confirmed | Rejected | Fixed | Declined |
|---|---|---|---|---|---|
| 1 | 7 | 7 | 0 | 7 | 0 |
| 2 | 3 | 3 | 0 | 3 | 0 |
| 3 | 2 | 2 | 0 | 2 | 0 |
| 4 | 0 | – | – | – | – |

No must-fix in any pass. Nothing is open, and nothing is fixed but not re-reviewed.

- **1.1** (should-fix) French singular below 2 on Carmel Christian's tile, and "de" missing from it: fixed.
- **1.2–1.4** `NOTES.md` and `CLAUDE.md` wording (French row, where the Bangla ending lives, the three rows a new locale needs): fixed.
- **1.5** `$500 o $1 millón` lost its first symbol: fixed.
- **1.6** The check missed bold marks and "millones de dólares": fixed; the check now tests itself on both.
- **1.7** Departures from the plan not recorded: fixed (above).
- **2.1** Falling ranges (`$15 a $12 millones`) read as plain dollars after 1.5: fixed with the 10-times rule.
- **2.2** The two-figure check could not see Bangla joining words: fixed.
- **2.3, 3.2** Two comments in `format.ts` named one row of three: fixed.
- **3.1** The 10-times rule cannot separate every case (`$100 a $55 millones`): stated in `NOTES.md`. No such text exists.
