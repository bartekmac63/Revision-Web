import { describe, it, expect, afterAll, vi } from "vitest";
import { execSync } from "child_process";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { NextRequest } from "next/server";
import type { PrismaClient } from "@prisma/client";
import { createPrismaClient } from "@/lib/db";
import { seedDatabase } from "../../../prisma/seed-lib";

let tmpDir: string;
let testPrisma: PrismaClient;

const setup = (() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "revision-web-topics-api-"));
  const dbPath = path.join(tmpDir, "topics-test.db");
  const dbUrl = `file:${dbPath}`;

  execSync("npx prisma db push --skip-generate", {
    env: { ...process.env, DATABASE_URL: dbUrl },
    stdio: "pipe",
  });

  testPrisma = createPrismaClient(dbUrl);
  return { testPrisma };
})();

vi.mock("@/lib/db", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/db")>();
  return {
    ...actual,
    get default() {
      return testPrisma;
    },
  };
});

// Import route handlers after db mock is registered
import { GET as getTopics } from "@/app/api/topics/route";
import { GET as getTopicBySlug } from "@/app/api/topics/[slug]/route";
import { PATCH as patchTopicProgress } from "@/app/api/topics/[slug]/progress/route";

afterAll(async () => {
  await setup.testPrisma.$disconnect();
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

describe("Topics API integration", () => {
  it("seeds test DB and rejects unauthenticated requests when SITE_PASSWORD is set", async () => {
    await seedDatabase(testPrisma);

    const prev = process.env.SITE_PASSWORD;
    process.env.SITE_PASSWORD = "topics-secret";
    try {
      const res1 = await getTopics(new NextRequest("http://localhost:3000/api/topics"));
      expect(res1.status).toBe(401);

      const res2 = await getTopicBySlug(
        new NextRequest("http://localhost:3000/api/topics/aqa-as-differentiation"),
        { params: Promise.resolve({ slug: "aqa-as-differentiation" }) },
      );
      expect(res2.status).toBe(401);

      const res3 = await patchTopicProgress(
        new NextRequest("http://localhost:3000/api/topics/aqa-as-differentiation/progress", {
          method: "PATCH",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ status: "CONFIDENT" }),
        }),
        { params: Promise.resolve({ slug: "aqa-as-differentiation" }) },
      );
      expect(res3.status).toBe(401);
    } finally {
      if (prev === undefined) delete process.env.SITE_PASSWORD;
      else process.env.SITE_PASSWORD = prev;
    }
  });

  it("filters topics by board, module, year, case-insensitive q, and orders AS before A2", async () => {
    const res = await getTopics(
      new NextRequest("http://localhost:3000/api/topics?board=AQA&module=PURE"),
    );
    expect(res.status).toBe(200);
    const body = (await res.json()) as {
      topics: Array<{
        slug: string;
        year: string;
        examBoard: { code: string };
        progress: { status: string };
      }>;
      stats: { total: number; notStarted: number };
    };
    expect(body.topics.length).toBeGreaterThan(2);
    expect(body.topics.every((t) => t.examBoard.code === "AQA")).toBe(true);
    expect(body.topics.every((t) => t.progress.status === "NOT_STARTED")).toBe(true);
    expect(body.stats.total).toBe(body.topics.length);
    expect(body.stats.notStarted).toBe(body.topics.length);

    // AS topics must appear before A2 topics
    const firstA2Idx = body.topics.findIndex((t) => t.year === "A2");
    const lastASIdx = body.topics.map((t) => t.year).lastIndexOf("AS");
    expect(firstA2Idx).toBeGreaterThan(-1);
    expect(lastASIdx).toBeLessThan(firstA2Idx);

    // Case-insensitive search
    const searchRes = await getTopics(
      new NextRequest("http://localhost:3000/api/topics?board=AQA&q=diffERENtiation"),
    );
    expect(searchRes.status).toBe(200);
    const searchBody = (await searchRes.json()) as { topics: Array<{ slug: string }> };
    expect(searchBody.topics.some((t) => t.slug === "aqa-as-differentiation")).toBe(true);
  });

  it("rejects invalid filter enums with 400", async () => {
    const res = await getTopics(
      new NextRequest("http://localhost:3000/api/topics?module=PHYSICS"),
    );
    expect(res.status).toBe(400);
  });

  it("fetches single topic by slug and returns 404 for unknown slug", async () => {
    const okRes = await getTopicBySlug(
      new NextRequest("http://localhost:3000/api/topics/aqa-as-differentiation"),
      { params: Promise.resolve({ slug: "aqa-as-differentiation" }) },
    );
    expect(okRes.status).toBe(200);
    const okBody = (await okRes.json()) as {
      topic: { slug: string; notesMarkdown: string; progress: { status: string } };
    };
    expect(okBody.topic.slug).toBe("aqa-as-differentiation");
    expect(okBody.topic.notesMarkdown.length).toBeGreaterThan(20);
    expect(okBody.topic.progress.status).toBe("NOT_STARTED");

    const missingRes = await getTopicBySlug(
      new NextRequest("http://localhost:3000/api/topics/does-not-exist"),
      { params: Promise.resolve({ slug: "does-not-exist" }) },
    );
    expect(missingRes.status).toBe(404);
  });

  it("updates mastery progress and filters by status and flagged mistakes", async () => {
    // Bad payload -> 400
    const badRes = await patchTopicProgress(
      new NextRequest("http://localhost:3000/api/topics/aqa-as-differentiation/progress", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ status: "EXPERT" }),
      }),
      { params: Promise.resolve({ slug: "aqa-as-differentiation" }) },
    );
    expect(badRes.status).toBe(400);

    // Valid update -> 200 and persists
    const patchRes = await patchTopicProgress(
      new NextRequest("http://localhost:3000/api/topics/aqa-as-differentiation/progress", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ status: "STRUGGLING", notes: "Review product rule" }),
      }),
      { params: Promise.resolve({ slug: "aqa-as-differentiation" }) },
    );
    expect(patchRes.status).toBe(200);
    const patchBody = (await patchRes.json()) as {
      progress: { status: string; notes: string; lastRevisedAt: string | null };
    };
    expect(patchBody.progress.status).toBe("STRUGGLING");
    expect(patchBody.progress.notes).toBe("Review product rule");
    expect(patchBody.progress.lastRevisedAt).not.toBeNull();

    // Filter status=STRUGGLING returns the updated topic
    const strugglingRes = await getTopics(
      new NextRequest("http://localhost:3000/api/topics?status=STRUGGLING"),
    );
    const strugglingBody = (await strugglingRes.json()) as {
      topics: Array<{ slug: string }>;
    };
    expect(strugglingBody.topics.map((t) => t.slug)).toEqual(["aqa-as-differentiation"]);

    // Filter status=NOT_STARTED includes null-progress topics and excludes STRUGGLING
    const notStartedRes = await getTopics(
      new NextRequest("http://localhost:3000/api/topics?board=AQA&status=NOT_STARTED"),
    );
    const notStartedBody = (await notStartedRes.json()) as {
      topics: Array<{ slug: string }>;
    };
    expect(notStartedBody.topics.map((t) => t.slug)).not.toContain("aqa-as-differentiation");
    expect(notStartedBody.topics.length).toBeGreaterThan(5);

    // Flag a question and verify ?flagged=true filter
    const topic = await testPrisma.topic.findUniqueOrThrow({
      where: { slug: "aqa-as-probability" },
    });
    const q = await testPrisma.question.findFirstOrThrow({
      where: { topicId: topic.id },
    });
    await testPrisma.question.update({ where: { id: q.id }, data: { isFlagged: true } });

    const flaggedRes = await getTopics(
      new NextRequest("http://localhost:3000/api/topics?flagged=true"),
    );
    const flaggedBody = (await flaggedRes.json()) as { topics: Array<{ slug: string }> };
    expect(flaggedBody.topics.map((t) => t.slug)).toEqual(["aqa-as-probability"]);
  });
});
