import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { NextRequest } from "next/server";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/topics/[slug]/questions/route";
import { createSessionToken, SESSION_COOKIE_NAME } from "@/lib/auth";
import { createPrismaClient } from "@/lib/db";

const directory = mkdtempSync(path.join(tmpdir(), "revision-web-questions-api-"));
const databaseUrl = `file:${path.join(directory, "test.db")}`;
const prisma = createPrismaClient(databaseUrl);

vi.mock("@/lib/db", async (importOriginal) => ({
  ...await importOriginal<typeof import("@/lib/db")>(),
  get default() {
    return prisma;
  },
}));

const slug = "aqa-as-proof";

beforeAll(async () => {
  execFileSync("npx", ["prisma", "db", "push", "--skip-generate"], {
    env: { ...process.env, DATABASE_URL: databaseUrl },
    shell: process.platform === "win32",
    stdio: "pipe",
  });
  const board = await prisma.examBoard.create({ data: { code: "AQA", name: "AQA" } });
  const topicData = {
    examBoardId: board.id,
    module: "PURE",
    year: "AS",
    orderIndex: 1,
    difficulty: "FOUNDATION",
  };
  const topic = await prisma.topic.create({ data: { ...topicData, slug, title: "Proof" } });
  const otherTopic = await prisma.topic.create({
    data: { ...topicData, slug: "aqa-as-empty", title: "Other topic" },
  });
  const bank = {
    source: "BANK",
    topicId: topic.id,
    marks: 3,
    promptLatex: "Solve $x+2=6$.",
    markSchemeLatex: "1. Subtract $2$ (**M1**).\n2. $x=4$ (**A1**).",
  };
  await prisma.question.createMany({
    data: [
      { ...bank, difficulty: 3 },
      { ...bank, difficulty: 2, hintsJson: '["Subtract 2 first."]' },
      { ...bank, difficulty: 2, hintsJson: "{broken" },
      { ...bank, difficulty: 1, source: "AI_GEMINI" },
      { ...bank, difficulty: 1, topicId: otherTopic.id, source: "AI_GEMINI" },
    ],
  });
});

beforeEach(() => {
  vi.stubEnv("SITE_PASSWORD", undefined);
});
afterEach(() => {
  vi.unstubAllEnvs();
});
afterAll(async () => {
  await prisma.$disconnect();
  rmSync(directory, { recursive: true, force: true });
});

function listQuestions(search = "", topicSlug = slug, headers?: HeadersInit) {
  return GET(new NextRequest(`http://localhost/api/topics/${topicSlug}/questions${search}`, { headers }), {
    params: Promise.resolve({ slug: topicSlug }),
  });
}

describe("bank questions API", () => {
  it("requires a valid session and keeps question data private", async () => {
    vi.stubEnv("SITE_PASSWORD", "question-test-password");
    expect((await listQuestions("?difficulty=invalid")).status).toBe(401);
    const response = await listQuestions("", slug, {
      cookie: `${SESSION_COOKIE_NAME}=${createSessionToken()}`,
    });
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("private, no-store");
  });

  it("returns BANK questions in difficulty and ID order and parses stored hints", async () => {
    const response = await listQuestions();
    expect(response.status).toBe(200);
    const { questions } = await response.json();
    expect(questions.map(({ difficulty }: { difficulty: number }) => difficulty)).toEqual([2, 2, 3]);
    expect(questions[0].id).toBeLessThan(questions[1].id);
    expect(questions[0]).toMatchObject({
      promptLatex: "Solve $x+2=6$.",
      marks: 3,
      markSchemeLatex: expect.stringContaining("M1"),
      hints: ["Subtract 2 first."],
    });
    expect(questions[1].hints).toEqual([]);
    expect(questions[0]).not.toHaveProperty("hintsJson");
  });

  it("filters by level, distinguishes empty topics from missing topics", async () => {
    const filtered = await listQuestions("?difficulty=3");
    const { questions } = await filtered.json();
    expect(questions).toHaveLength(1);
    expect(questions[0].difficulty).toBe(3);
    expect(await (await listQuestions("?difficulty=5")).json()).toEqual({ questions: [] });
    expect(await (await listQuestions("", "aqa-as-empty")).json()).toEqual({ questions: [] });
    expect((await listQuestions("", "unknown-topic")).status).toBe(404);
  });

  it.each(["", "0", "6", "2.5", "1e0", "01", "1&difficulty=2"])(
    "rejects an invalid difficulty parameter %j",
    async (difficulty) => {
      expect((await listQuestions(`?difficulty=${difficulty}`)).status).toBe(400);
    },
  );
});
