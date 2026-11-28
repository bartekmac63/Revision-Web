import { PrismaClient } from "@prisma/client";
import {
  EXAM_BOARD_CODES,
  TOPIC_MODULES,
  TOPIC_YEARS,
  TOPIC_DIFFICULTIES,
  isExamBoardCode,
  isTopicModule,
  isTopicYear,
  isTopicDifficulty,
} from "../src/lib/constants";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // --- ExamBoards (upsert for idempotency) ---
  const aqaBoard = await prisma.examBoard.upsert({
    where: { code: "AQA" },
    update: { name: "AQA A-Level Maths (7357)" },
    create: { code: "AQA", name: "AQA A-Level Maths (7357)" },
  });

  const edexcelBoard = await prisma.examBoard.upsert({
    where: { code: "EDEXCEL" },
    update: { name: "Edexcel A-Level Maths (9MA0)" },
    create: { code: "EDEXCEL", name: "Edexcel A-Level Maths (9MA0)" },
  });

  // Validate constants (belt-and-suspenders)
  if (!isExamBoardCode("AQA") || !isExamBoardCode("EDEXCEL")) {
    throw new Error("Seed constant validation failed: board codes");
  }

  // --- AQA Topics ---
  const aqaTopics: Array<{
    examBoardId: number;
    module: string;
    year: string;
    orderIndex: number;
    slug: string;
    title: string;
    difficulty: string;
  }> = [
    {
      examBoardId: aqaBoard.id,
      module: "PURE",
      year: "AS",
      orderIndex: 1,
      slug: "aqa-as-differentiation",
      title: "Differentiation",
      difficulty: "FOUNDATION",
    },
    {
      examBoardId: aqaBoard.id,
      module: "STATS",
      year: "AS",
      orderIndex: 1,
      slug: "aqa-as-probability",
      title: "Probability",
      difficulty: "FOUNDATION",
    },
    {
      examBoardId: aqaBoard.id,
      module: "MECHANICS",
      year: "AS",
      orderIndex: 1,
      slug: "aqa-as-kinematics",
      title: "Kinematics",
      difficulty: "FOUNDATION",
    },
  ];

  for (const topic of aqaTopics) {
    if (!isTopicModule(topic.module)) throw new Error(`Invalid module: ${topic.module}`);
    if (!isTopicYear(topic.year)) throw new Error(`Invalid year: ${topic.year}`);
    if (!isTopicDifficulty(topic.difficulty)) throw new Error(`Invalid difficulty: ${topic.difficulty}`);

    await prisma.topic.upsert({
      where: { slug: topic.slug },
      update: { title: topic.title, orderIndex: topic.orderIndex },
      create: topic,
    });
  }

  // --- Edexcel Topics ---
  const edexcelTopics: Array<{
    examBoardId: number;
    module: string;
    year: string;
    orderIndex: number;
    slug: string;
    title: string;
    difficulty: string;
  }> = [
    {
      examBoardId: edexcelBoard.id,
      module: "PURE",
      year: "AS",
      orderIndex: 1,
      slug: "edexcel-as-differentiation",
      title: "Differentiation",
      difficulty: "FOUNDATION",
    },
    {
      examBoardId: edexcelBoard.id,
      module: "STATS",
      year: "AS",
      orderIndex: 1,
      slug: "edexcel-as-probability",
      title: "Probability",
      difficulty: "FOUNDATION",
    },
    {
      examBoardId: edexcelBoard.id,
      module: "MECHANICS",
      year: "AS",
      orderIndex: 1,
      slug: "edexcel-as-kinematics",
      title: "Kinematics",
      difficulty: "FOUNDATION",
    },
  ];

  for (const topic of edexcelTopics) {
    if (!isTopicModule(topic.module)) throw new Error(`Invalid module: ${topic.module}`);
    if (!isTopicYear(topic.year)) throw new Error(`Invalid year: ${topic.year}`);
    if (!isTopicDifficulty(topic.difficulty)) throw new Error(`Invalid difficulty: ${topic.difficulty}`);

    await prisma.topic.upsert({
      where: { slug: topic.slug },
      update: { title: topic.title, orderIndex: topic.orderIndex },
      create: topic,
    });
  }

  console.log(
    `Seed complete: ${aqaTopics.length} AQA topics, ${edexcelTopics.length} Edexcel topics.`,
  );

  // Suppress unused-variable warnings for the const arrays
  void EXAM_BOARD_CODES;
  void TOPIC_MODULES;
  void TOPIC_YEARS;
  void TOPIC_DIFFICULTIES;
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => {
    void prisma.$disconnect();
  });
