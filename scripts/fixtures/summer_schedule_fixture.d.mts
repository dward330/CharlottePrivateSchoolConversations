// Types for the one part of summer_schedule_fixture.mjs that TypeScript code
// imports: the dev-only harness (src/dev/SummerBuilderHarness.tsx) reads the
// invented programs. The unit tests are plain JS and need no types.
import type { SummerProgram } from '../../src/data/summerPrograms.ts'

export declare const AGE_PROGRAM: SummerProgram
export declare const PD_PROGRAM: SummerProgram
export declare const JK_PROGRAM: SummerProgram
export declare const TIER_PROGRAM: SummerProgram
