// The app's loader for the Start Here wizard's facts. Kept apart from startFacts.ts
// because these four registries use `import.meta.glob` and cannot load in Node.

import { collegeSupportProgram } from '../data/collegeSupport.ts'
import { schoolGlanceProgram } from '../data/schoolGlance.ts'
import { sportsProgram } from '../data/sportsProgram.ts'
import { transportationProgram } from '../data/transportation.ts'
import { schools } from './manifest.ts'
import { buildFacts, type WizardFacts } from './startFacts.ts'
import { sourceFor } from './startSources.ts'

let facts: WizardFacts | undefined

/** Every roster school's facts. Built on first use and kept: the data never changes at runtime. */
export function wizardFacts(): WizardFacts {
  facts ??= buildFacts(
    schools.map((s) =>
      sourceFor(s, {
        glance: (slug) => schoolGlanceProgram(slug),
        offered: (slug) => sportsProgram(slug)?.offered,
        transportation: (slug) => transportationProgram(slug),
        college: (slug) => collegeSupportProgram(slug),
      }),
    ),
  )
  return facts
}
