import type { PrismaClient } from "@prisma/client";
import { EXAM_BOARDS_SEED, QUESTIONS_SEED, TOPICS_SEED } from "./curriculum-data";

export async function seedDatabase(prisma: PrismaClient) {
  return prisma.$transaction(async (transaction) => {
    const boardIds = new Map<string, number>();
    for (const board of EXAM_BOARDS_SEED) {
      const { id } = await transaction.examBoard.upsert({
        where: { code: board.code },
        update: { name: board.name },
        create: board,
        select: { id: true },
      });
      boardIds.set(board.code, id);
    }

    const topicIds = new Map<string, number>();
    for (const { boardCode, slug, ...topic } of TOPICS_SEED) {
      const examBoardId = boardIds.get(boardCode);
      if (examBoardId === undefined) {
        throw new Error(`Unseeded exam board: ${boardCode}`);
      }
      const data = { ...topic, examBoardId };
      const { id } = await transaction.topic.upsert({
        where: { slug },
        update: data,
        create: { slug, ...data },
        select: { id: true },
      });
      topicIds.set(slug, id);
    }

    let questionsCreated = 0;
    for (const { topicSlug, promptLatex, hints, ...question } of QUESTIONS_SEED) {
      const topicId = topicIds.get(topicSlug);
      if (topicId === undefined) {
        throw new Error(`Unseeded question topic: ${topicSlug}`);
      }

      // Keep the question ID stable for saved worksheets and preserve its flag.
      const identity = { topicId, source: "BANK", promptLatex };
      const existing = await transaction.question.findFirst({
        where: identity,
        orderBy: { id: "asc" },
        select: { id: true },
      });
      const data = { ...question, hintsJson: JSON.stringify(hints) };
      if (existing) {
        await transaction.question.update({ where: { id: existing.id }, data });
      } else {
        await transaction.question.create({ data: { ...identity, ...data } });
        questionsCreated++;
      }
    }

    return { boards: boardIds.size, topics: topicIds.size, questionsCreated };
  });
}
