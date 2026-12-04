import { describe, it, expect, afterAll } from "vitest";
import { execSync } from "child_process";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { createPrismaClient } from "@/lib/db";
import type { PrismaClient } from "@prisma/client";
import {
  isExamBoardCode,
  isTopicModule,
  isTopicYear,
  isTopicDifficulty,
  isQuestionDifficulty,
} from "@/lib/constants";
import {
  EXAM_BOARDS_SEED,
  TOPICS_SEED,
  QUESTIONS_SEED,
} from "../../../prisma/curriculum-data";
import { seedDatabase } from "../../../prisma/seed-lib";

let tmpDir: string;
let prisma: PrismaClient;

const setup = (() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "revision-web-seed-test-"));
  const dbPath = path.join(tmpDir, "seed-test.db");
  const dbUrl = `file:${dbPath}`;

  execSync("npx prisma db push --skip-generate", {
    env: { ...process.env, DATABASE_URL: dbUrl },
    stdio: "pipe",
  });

  prisma = createPrismaClient(dbUrl);
  return { prisma };
})();

afterAll(async () => {
  await setup.prisma.$disconnect();
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

describe("curriculum-data invariants", () => {
  it("defines AQA and EDEXCEL boards", () => {
    const codes = EXAM_BOARDS_SEED.map((b) => b.code);
    expect(codes).toContain("AQA");
    expect(codes).toContain("EDEXCEL");
    for (const board of EXAM_BOARDS_SEED) {
      expect(isExamBoardCode(board.code)).toBe(true);
    }
  });

  it("preserves the 6 baseline slugs", () => {
    const slugs = new Set(TOPICS_SEED.map((t) => t.slug));
    for (const expected of [
      "aqa-as-differentiation",
      "aqa-as-probability",
      "aqa-as-kinematics",
      "edexcel-as-differentiation",
      "edexcel-as-probability",
      "edexcel-as-kinematics",
    ]) {
      expect(slugs.has(expected)).toBe(true);
    }
  });

  it("has unique board-prefixed slugs, valid enums, and unique orderIndex per group", () => {
    const seenSlugs = new Set<string>();
    const seenOrderKeys = new Set<string>();

    for (const topic of TOPICS_SEED) {
      expect(isExamBoardCode(topic.boardCode)).toBe(true);
      expect(isTopicModule(topic.module)).toBe(true);
      expect(isTopicYear(topic.year)).toBe(true);
      expect(isTopicDifficulty(topic.difficulty)).toBe(true);
      expect(topic.slug.startsWith(`${topic.boardCode.toLowerCase()}-`)).toBe(true);
      expect(topic.notesMarkdown.trim().length).toBeGreaterThan(20);

      expect(seenSlugs.has(topic.slug)).toBe(false);
      seenSlugs.add(topic.slug);

      const orderKey = `${topic.boardCode}:${topic.module}:${topic.year}:${topic.orderIndex}`;
      expect(seenOrderKeys.has(orderKey)).toBe(false);
      seenOrderKeys.add(orderKey);
    }
  });

  it("covers AS and A2 for PURE, STATS, and MECHANICS across both AQA and EDEXCEL", () => {
    for (const board of ["AQA", "EDEXCEL"] as const) {
      for (const mod of ["PURE", "STATS", "MECHANICS"] as const) {
        for (const year of ["AS", "A2"] as const) {
          const matches = TOPICS_SEED.filter(
            (t) => t.boardCode === board && t.module === mod && t.year === year,
          );
          expect(matches.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("validates all starter BANK questions reference valid topic slugs and mark schemes", () => {
    const slugs = new Set(TOPICS_SEED.map((t) => t.slug));
    expect(QUESTIONS_SEED.length).toBeGreaterThanOrEqual(12);

    for (const q of QUESTIONS_SEED) {
      expect(slugs.has(q.topicSlug)).toBe(true);
      expect(isQuestionDifficulty(q.difficulty)).toBe(true);
      expect(q.marks).toBeGreaterThan(0);
      expect(q.promptLatex.trim().length).toBeGreaterThan(0);
      expect(q.markSchemeLatex).toMatch(/\b[MAB]\d\b/);
      expect(Array.isArray(q.hints)).toBe(true);
    }
  });
});

describe("seedDatabase idempotency", () => {
  it("seeds cleanly and stays idempotent on repeat runs without overwriting progress or flags", async () => {
    const first = await seedDatabase(prisma);
    expect(first.boards).toBe(EXAM_BOARDS_SEED.length);
    expect(first.topics).toBe(TOPICS_SEED.length);
    expect(first.questionsCreated).toBe(QUESTIONS_SEED.length);

    const topicCount1 = await prisma.topic.count();
    const questionCount1 = await prisma.question.count();
    expect(topicCount1).toBe(TOPICS_SEED.length);
    expect(questionCount1).toBe(QUESTIONS_SEED.length);

    // Simulate user progress and flagged mistake
    const sampleTopic = await prisma.topic.findUniqueOrThrow({
      where: { slug: "aqa-as-differentiation" },
    });
    await prisma.topicProgress.create({
      data: {
        topicId: sampleTopic.id,
        status: "CONFIDENT",
        notes: "Practiced chain rule",
        lastRevisedAt: new Date("2026-12-01T10:00:00Z"),
      },
    });
    const firstQuestion = await prisma.question.findFirstOrThrow({
      where: { topicId: sampleTopic.id },
    });
    await prisma.question.update({
      where: { id: firstQuestion.id },
      data: { isFlagged: true },
    });

    // Run seed a second time
    const second = await seedDatabase(prisma);
    expect(second.questionsCreated).toBe(0);

    expect(await prisma.topic.count()).toBe(topicCount1);
    expect(await prisma.question.count()).toBe(questionCount1);

    const preservedProgress = await prisma.topicProgress.findUniqueOrThrow({
      where: { topicId: sampleTopic.id },
    });
    expect(preservedProgress.status).toBe("CONFIDENT");
    expect(preservedProgress.notes).toBe("Practiced chain rule");

    const preservedQuestion = await prisma.question.findUniqueOrThrow({
      where: { id: firstQuestion.id },
    });
    expect(preservedQuestion.isFlagged).toBe(true);
  });
});
