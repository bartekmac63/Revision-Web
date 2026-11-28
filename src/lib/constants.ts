// Shared enum constants for SQLite String-backed fields.
// SQLite has no native enum type; Prisma stores these as String.
// Always validate user/AI input against these tuples before writing to DB.

export const EXAM_BOARD_CODES = ["AQA", "EDEXCEL", "OCR_A", "OCR_MEI"] as const;
export type ExamBoardCode = (typeof EXAM_BOARD_CODES)[number];

export const TOPIC_MODULES = ["PURE", "STATS", "MECHANICS", "FURTHER"] as const;
export type TopicModule = (typeof TOPIC_MODULES)[number];

export const TOPIC_YEARS = ["AS", "A2"] as const;
export type TopicYear = (typeof TOPIC_YEARS)[number];

export const TOPIC_DIFFICULTIES = ["FOUNDATION", "INTERMEDIATE", "CHALLENGE"] as const;
export type TopicDifficulty = (typeof TOPIC_DIFFICULTIES)[number];

export const MASTERY_STATUSES = ["NOT_STARTED", "STRUGGLING", "CONFIDENT", "MASTERED"] as const;
export type MasteryStatus = (typeof MASTERY_STATUSES)[number];

export const RESOURCE_TYPES = [
  "VIDEO",
  "NOTES_PDF",
  "EXAM_QUESTIONS_PDF",
  "MARK_SCHEME_PDF",
  "SOLUTION_BANK",
  "PAST_PAPER",
] as const;
export type ResourceType = (typeof RESOURCE_TYPES)[number];

export const RESOURCE_SOURCES = ["PMT", "MathsGenie", "ALevelMathsRevision", "Local"] as const;
export type ResourceSource = (typeof RESOURCE_SOURCES)[number];

export const QUESTION_SOURCES = ["BANK", "AI_GEMINI"] as const;
export type QuestionSource = (typeof QUESTION_SOURCES)[number];

/** Minimum and maximum values for Question.difficulty (1 = easiest, 5 = hardest). */
export const QUESTION_DIFFICULTY_MIN = 1;
export const QUESTION_DIFFICULTY_MAX = 5;

// ---------------------------------------------------------------------------
// Generic runtime validators
// ---------------------------------------------------------------------------

/**
 * Returns true if `value` is a member of the readonly `tuple`.
 * Use as a type guard: `if (isOneOf(EXAM_BOARD_CODES, x)) { ... }`
 */
export function isOneOf<T extends readonly string[]>(
  tuple: T,
  value: unknown,
): value is T[number] {
  return typeof value === "string" && (tuple as readonly string[]).includes(value);
}

export const isExamBoardCode = (v: unknown): v is ExamBoardCode => isOneOf(EXAM_BOARD_CODES, v);
export const isTopicModule = (v: unknown): v is TopicModule => isOneOf(TOPIC_MODULES, v);
export const isTopicYear = (v: unknown): v is TopicYear => isOneOf(TOPIC_YEARS, v);
export const isTopicDifficulty = (v: unknown): v is TopicDifficulty => isOneOf(TOPIC_DIFFICULTIES, v);
export const isMasteryStatus = (v: unknown): v is MasteryStatus => isOneOf(MASTERY_STATUSES, v);
export const isResourceType = (v: unknown): v is ResourceType => isOneOf(RESOURCE_TYPES, v);
export const isResourceSource = (v: unknown): v is ResourceSource => isOneOf(RESOURCE_SOURCES, v);
export const isQuestionSource = (v: unknown): v is QuestionSource => isOneOf(QUESTION_SOURCES, v);

/**
 * Returns true if `value` is an integer in [QUESTION_DIFFICULTY_MIN, QUESTION_DIFFICULTY_MAX].
 */
export function isQuestionDifficulty(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= QUESTION_DIFFICULTY_MIN &&
    value <= QUESTION_DIFFICULTY_MAX
  );
}
