// The Start Here wizard's questions, topics and limits (plan `startherewizard`,
// design page "Start Here Wizard"). Ids and numbers only: every word a parent reads
// is a `wizard.*` key in src/locales/, and every school fact comes from
// src/lib/startFacts.ts. No school is named here, so a new school needs no change
// to this file.
//
// Loads under plain Node for `npm run check:wizard`.

/** The five groups of questions. Each has its own color (`.wz-c-<id>` in index.css). */
export const CATEGORIES = ['basics', 'class', 'beyond', 'daily', 'rank'] as const
export type CategoryId = (typeof CATEGORIES)[number]

export type Mode = 'quick' | 'thorough'

/** What a rating question measures. Each has a scorer in src/lib/startMatch.ts. */
export const TOPICS = [
  'classes', 'courses', 'college', 'ncPublic', 'advanced', 'stem', 'pipeline', 'sportsChoice', 'arts', 'clubs',
  'travel', 'support', 'aftercare', 'summer', 'bus', 'aid',
] as const
export type TopicId = (typeof TOPICS)[number]

/** The research area each topic opens on Compare, or null when Compare has no rows for it. */
export const TOPIC_COMPARE: Record<TopicId, string | null> = {
  classes: null,
  courses: 'course-offerings',
  college: 'college-support',
  ncPublic: 'college-support',
  advanced: 'course-offerings',
  stem: 'student-clubs',
  pipeline: 'sports',
  sportsChoice: 'sports',
  arts: 'the-arts',
  clubs: 'student-clubs',
  travel: 'international-travel',
  support: 'learning-support',
  aftercare: 'after-school',
  summer: 'summer-programs',
  bus: null,
  aid: 'financial-aid-tuition',
}

export type QuestionId = TopicId | 'grade' | 'faith' | 'budget' | 'area' | 'size' | 'rank'

/**
 * The two answer scales for rating questions. `weight` is how much the topic
 * counts; `bars` is how many of the three meter bars are filled.
 */
export const SCALES = {
  importance: [
    { value: 'very', weight: 3, bars: 3 },
    { value: 'some', weight: 1, bars: 2 },
    { value: 'not', weight: 0, bars: 0 },
  ],
  need: [
    { value: 'yes', weight: 3, bars: 3 },
    { value: 'maybe', weight: 1, bars: 2 },
    { value: 'no', weight: 0, bars: 0 },
  ],
} as const
export type ScaleId = keyof typeof SCALES

/** A must-have leaves schools out. The other choices only move schools up. */
export type ChoiceQuestion = {
  id: 'grade' | 'faith' | 'budget' | 'area' | 'size'
  cat: CategoryId
  /** Asked in Quick as well as Thorough. */
  quick: boolean
  kind: 'choice'
  must: boolean
  values: readonly string[]
  /** Answers a shared link may still hold, which no tile offers. They keep working. */
  old?: readonly string[]
}
export type RatingQuestion = { id: TopicId; cat: CategoryId; quick: boolean; kind: 'rating'; scale: ScaleId }
export type RankQuestion = { id: 'rank'; cat: CategoryId; quick: boolean; kind: 'rank' }
export type Question = ChoiceQuestion | RatingQuestion | RankQuestion

/** The 22 questions, in order. Thorough asks all of them; Quick asks the 11 marked `quick`. */
export const QUESTIONS: readonly Question[] = [
  { id: 'grade', cat: 'basics', quick: true, kind: 'choice', must: true, values: ['tk', 'k', 'g1to5', 'middle', 'upper'], old: ['lower'] },
  { id: 'faith', cat: 'basics', quick: true, kind: 'choice', must: true, values: ['faith', 'secular', 'any'] },
  { id: 'budget', cat: 'basics', quick: true, kind: 'choice', must: true, values: ['20000', '25000', '30000', 'any'] },
  { id: 'area', cat: 'basics', quick: true, kind: 'choice', must: false, values: ['south', 'central', 'north', 'west', 'any'] },
  { id: 'size', cat: 'basics', quick: false, kind: 'choice', must: false, values: ['small', 'medium', 'mediumUp', 'large', 'any'] },
  { id: 'classes', cat: 'class', quick: true, kind: 'rating', scale: 'importance' },
  { id: 'courses', cat: 'class', quick: true, kind: 'rating', scale: 'importance' },
  { id: 'college', cat: 'class', quick: true, kind: 'rating', scale: 'importance' },
  { id: 'ncPublic', cat: 'class', quick: false, kind: 'rating', scale: 'importance' },
  { id: 'advanced', cat: 'class', quick: false, kind: 'rating', scale: 'importance' },
  { id: 'stem', cat: 'class', quick: false, kind: 'rating', scale: 'importance' },
  { id: 'pipeline', cat: 'beyond', quick: true, kind: 'rating', scale: 'importance' },
  { id: 'sportsChoice', cat: 'beyond', quick: false, kind: 'rating', scale: 'importance' },
  { id: 'arts', cat: 'beyond', quick: true, kind: 'rating', scale: 'importance' },
  { id: 'clubs', cat: 'beyond', quick: true, kind: 'rating', scale: 'importance' },
  { id: 'travel', cat: 'beyond', quick: false, kind: 'rating', scale: 'importance' },
  { id: 'support', cat: 'daily', quick: false, kind: 'rating', scale: 'importance' },
  { id: 'aftercare', cat: 'daily', quick: false, kind: 'rating', scale: 'need' },
  { id: 'summer', cat: 'daily', quick: false, kind: 'rating', scale: 'need' },
  { id: 'bus', cat: 'daily', quick: false, kind: 'rating', scale: 'need' },
  { id: 'aid', cat: 'daily', quick: false, kind: 'rating', scale: 'need' },
  { id: 'rank', cat: 'rank', quick: true, kind: 'rank' },
]

/** The answer the ordering step records when a parent confirms their order. */
export const RANK_DONE = 'done'

export function questionsFor(mode: Mode): readonly Question[] {
  return mode === 'thorough' ? QUESTIONS : QUESTIONS.filter((q) => q.quick)
}

/** Every answer a question offers, as it is written in the URL. Never its `old` ones. */
export function valuesOf(q: Question): readonly string[] {
  if (q.kind === 'choice') return q.values
  if (q.kind === 'rating') return SCALES[q.scale].map((s) => s.value)
  return [RANK_DONE]
}

/** Medium runs from `mediumFrom` to `mediumTo` students, both included. "Medium or larger"
 *  has no upper limit. */
export const SIZE_LIMITS = { mediumFrom: 600, mediumTo: 1200 }

/** How many schools a list shows before "Show more", and the most its Compare button opens. */
export const TOP_ROWS = 5
export const MAX_LISTS = 7
/** How many rated topics get a list of their own. NC public universities gets one whenever it
 *  is rated, even outside these. */
export const MAX_TOPIC_LISTS = 3
