import { describe, it, expect } from "vitest";
import {
  EXAM_BOARD_CODES,
  TOPIC_MODULES,
  TOPIC_YEARS,
  TOPIC_DIFFICULTIES,
  MASTERY_STATUSES,
  RESOURCE_TYPES,
  RESOURCE_SOURCES,
  QUESTION_SOURCES,
  QUESTION_DIFFICULTY_MIN,
  QUESTION_DIFFICULTY_MAX,
  isOneOf,
  isExamBoardCode,
  isTopicModule,
  isTopicYear,
  isTopicDifficulty,
  isMasteryStatus,
  isResourceType,
  isResourceSource,
  isQuestionSource,
  isQuestionDifficulty,
} from "@/lib/constants";

describe("EXAM_BOARD_CODES", () => {
  it("contains AQA and EDEXCEL", () => {
    expect(EXAM_BOARD_CODES).toContain("AQA");
    expect(EXAM_BOARD_CODES).toContain("EDEXCEL");
  });
  it("contains OCR_A and OCR_MEI", () => {
    expect(EXAM_BOARD_CODES).toContain("OCR_A");
    expect(EXAM_BOARD_CODES).toContain("OCR_MEI");
  });
  it("has exactly 4 entries", () => {
    expect(EXAM_BOARD_CODES).toHaveLength(4);
  });
});

describe("TOPIC_MODULES", () => {
  it("contains all expected modules", () => {
    expect(TOPIC_MODULES).toEqual(["PURE", "STATS", "MECHANICS", "FURTHER"]);
  });
});

describe("TOPIC_YEARS", () => {
  it("contains AS and A2 only", () => {
    expect(TOPIC_YEARS).toEqual(["AS", "A2"]);
  });
});

describe("TOPIC_DIFFICULTIES", () => {
  it("contains all three levels", () => {
    expect(TOPIC_DIFFICULTIES).toEqual(["FOUNDATION", "INTERMEDIATE", "CHALLENGE"]);
  });
});

describe("MASTERY_STATUSES", () => {
  it("contains the full progression", () => {
    expect(MASTERY_STATUSES).toEqual(["NOT_STARTED", "STRUGGLING", "CONFIDENT", "MASTERED"]);
  });
});

describe("RESOURCE_TYPES", () => {
  it("has 6 entries", () => {
    expect(RESOURCE_TYPES).toHaveLength(6);
  });
  it("includes VIDEO and PAST_PAPER", () => {
    expect(RESOURCE_TYPES).toContain("VIDEO");
    expect(RESOURCE_TYPES).toContain("PAST_PAPER");
  });
});

describe("RESOURCE_SOURCES", () => {
  it("includes PMT, MathsGenie, ALevelMathsRevision, Local", () => {
    expect(RESOURCE_SOURCES).toEqual(["PMT", "MathsGenie", "ALevelMathsRevision", "Local"]);
  });
});

describe("QUESTION_SOURCES", () => {
  it("contains BANK and AI_GEMINI", () => {
    expect(QUESTION_SOURCES).toEqual(["BANK", "AI_GEMINI"]);
  });
});

describe("isOneOf", () => {
  it("accepts valid values", () => {
    expect(isOneOf(EXAM_BOARD_CODES, "AQA")).toBe(true);
    expect(isOneOf(EXAM_BOARD_CODES, "EDEXCEL")).toBe(true);
  });
  it("rejects invalid strings", () => {
    expect(isOneOf(EXAM_BOARD_CODES, "WJEC")).toBe(false);
    expect(isOneOf(EXAM_BOARD_CODES, "aqa")).toBe(false); // case-sensitive
    expect(isOneOf(EXAM_BOARD_CODES, "")).toBe(false);
  });
  it("rejects non-string types", () => {
    expect(isOneOf(EXAM_BOARD_CODES, null)).toBe(false);
    expect(isOneOf(EXAM_BOARD_CODES, undefined)).toBe(false);
    expect(isOneOf(EXAM_BOARD_CODES, 42)).toBe(false);
  });
});

describe("typed board validators", () => {
  it("isExamBoardCode", () => {
    expect(isExamBoardCode("AQA")).toBe(true);
    expect(isExamBoardCode("EDEXCEL")).toBe(true);
    expect(isExamBoardCode("bad")).toBe(false);
  });
  it("isTopicModule", () => {
    expect(isTopicModule("PURE")).toBe(true);
    expect(isTopicModule("pure")).toBe(false);
  });
  it("isTopicYear", () => {
    expect(isTopicYear("AS")).toBe(true);
    expect(isTopicYear("A1")).toBe(false);
  });
  it("isTopicDifficulty", () => {
    expect(isTopicDifficulty("FOUNDATION")).toBe(true);
    expect(isTopicDifficulty("EASY")).toBe(false);
  });
  it("isMasteryStatus", () => {
    expect(isMasteryStatus("MASTERED")).toBe(true);
    expect(isMasteryStatus("DONE")).toBe(false);
  });
  it("isResourceType", () => {
    expect(isResourceType("VIDEO")).toBe(true);
    expect(isResourceType("PODCAST")).toBe(false);
  });
  it("isResourceSource", () => {
    expect(isResourceSource("PMT")).toBe(true);
    expect(isResourceSource("Khan")).toBe(false);
  });
  it("isQuestionSource", () => {
    expect(isQuestionSource("BANK")).toBe(true);
    expect(isQuestionSource("MANUAL")).toBe(false);
  });
});

describe("isQuestionDifficulty", () => {
  it("accepts integers 1-5", () => {
    for (let i = QUESTION_DIFFICULTY_MIN; i <= QUESTION_DIFFICULTY_MAX; i++) {
      expect(isQuestionDifficulty(i)).toBe(true);
    }
  });
  it("rejects 0 and 6", () => {
    expect(isQuestionDifficulty(0)).toBe(false);
    expect(isQuestionDifficulty(6)).toBe(false);
  });
  it("rejects floats", () => {
    expect(isQuestionDifficulty(2.5)).toBe(false);
  });
  it("rejects NaN, strings, null", () => {
    expect(isQuestionDifficulty(NaN)).toBe(false);
    expect(isQuestionDifficulty("3")).toBe(false);
    expect(isQuestionDifficulty(null)).toBe(false);
  });
});
