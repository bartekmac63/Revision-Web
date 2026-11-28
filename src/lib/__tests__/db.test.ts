import { describe, it, expect, afterAll } from "vitest";
import { execSync } from "child_process";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { createPrismaClient } from "@/lib/db";
import type { PrismaClient } from "@prisma/client";

let tmpDir: string;
let prisma: PrismaClient;

// Push the schema to a fresh temp SQLite file before the tests run.
// We do this synchronously via execSync so it completes before any test.
const setup = (() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "revision-web-test-"));
  const dbPath = path.join(tmpDir, "test.db");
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

describe("ExamBoard round-trip", () => {
  it("creates and retrieves AQA and EDEXCEL exam boards", async () => {
    const aqa = await prisma.examBoard.create({
      data: { code: "AQA", name: "AQA A-Level Maths (7357)" },
    });
    const edexcel = await prisma.examBoard.create({
      data: { code: "EDEXCEL", name: "Edexcel A-Level Maths (9MA0)" },
    });

    expect(aqa.code).toBe("AQA");
    expect(aqa.name).toBe("AQA A-Level Maths (7357)");
    expect(edexcel.code).toBe("EDEXCEL");
    expect(edexcel.name).toBe("Edexcel A-Level Maths (9MA0)");
  });
});

describe("Topic round-trip with relation", () => {
  it("creates Topics linked to their ExamBoards and queries back with include", async () => {
    const aqa = await prisma.examBoard.findUniqueOrThrow({ where: { code: "AQA" } });
    const edexcel = await prisma.examBoard.findUniqueOrThrow({ where: { code: "EDEXCEL" } });

    await prisma.topic.createMany({
      data: [
        {
          examBoardId: aqa.id,
          module: "PURE",
          year: "AS",
          orderIndex: 1,
          slug: "aqa-as-differentiation",
          title: "Differentiation",
          difficulty: "FOUNDATION",
        },
        {
          examBoardId: edexcel.id,
          module: "STATS",
          year: "AS",
          orderIndex: 1,
          slug: "edexcel-as-probability",
          title: "Probability",
          difficulty: "INTERMEDIATE",
        },
      ],
    });

    const aqaWithTopics = await prisma.examBoard.findUniqueOrThrow({
      where: { code: "AQA" },
      include: { topics: true },
    });
    const edexcelWithTopics = await prisma.examBoard.findUniqueOrThrow({
      where: { code: "EDEXCEL" },
      include: { topics: true },
    });

    expect(aqaWithTopics.topics).toHaveLength(1);
    expect(aqaWithTopics.topics[0].slug).toBe("aqa-as-differentiation");
    expect(edexcelWithTopics.topics).toHaveLength(1);
    expect(edexcelWithTopics.topics[0].slug).toBe("edexcel-as-probability");
  });
});

describe("Topic slug uniqueness", () => {
  it("rejects duplicate slugs", async () => {
    const aqa = await prisma.examBoard.findUniqueOrThrow({ where: { code: "AQA" } });
    await expect(
      prisma.topic.create({
        data: {
          examBoardId: aqa.id,
          module: "PURE",
          year: "AS",
          orderIndex: 2,
          slug: "aqa-as-differentiation", // duplicate
          title: "Differentiation (dup)",
          difficulty: "CHALLENGE",
        },
      }),
    ).rejects.toThrow();
  });
});
