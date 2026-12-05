import { TOPIC_MODULES, type MasteryStatus } from "@/lib/constants";

export const masteryLabels: Record<MasteryStatus, string> = {
  NOT_STARTED: "Not started",
  STRUGGLING: "Struggling",
  CONFIDENT: "Confident",
  MASTERED: "Mastered",
};

export const moduleLabels: Record<string, string> = {
  PURE: "Pure",
  STATS: "Statistics",
  MECHANICS: "Mechanics",
  FURTHER: "Further maths",
};

export const boardLabels: Record<string, string> = {
  AQA: "AQA",
  EDEXCEL: "Edexcel",
  OCR_A: "OCR A",
  OCR_MEI: "OCR MEI",
};

export type TopicSummary = {
  slug: string;
  title: string;
  year: string;
  module: string;
  difficulty: string;
  examBoard: { code: string; name: string };
  progress: { status: MasteryStatus; notes: string | null; lastRevisedAt: string | null };
};

export type TopicList = {
  topics: TopicSummary[];
  stats: {
    total: number;
    notStarted: number;
    struggling: number;
    confident: number;
    mastered: number;
  };
};

export function groupBoardTopics<T extends { module: string }>(topics: readonly T[]) {
  return TOPIC_MODULES.map((code) => ({
    code,
    topics: topics.filter((topic) => topic.module === code),
  })).filter((group) => group.topics.length > 0);
}
