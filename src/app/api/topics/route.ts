import type { Prisma } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { requireApiAuth } from "@/lib/auth";
import { isExamBoardCode, isMasteryStatus, isTopicModule, isTopicYear } from "@/lib/constants";
import db from "@/lib/db";
import { topicRelations, withTopicProgress } from "@/lib/topics";

const progressKeys = {
  NOT_STARTED: "notStarted",
  STRUGGLING: "struggling",
  CONFIDENT: "confident",
  MASTERED: "mastered",
} as const;

export async function GET(request: NextRequest) {
  const denied = requireApiAuth(request);
  if (denied) return denied;

  const params = request.nextUrl.searchParams;
  const board = params.get("board");
  const topicModule = params.get("module");
  const year = params.get("year");
  const status = params.get("status");
  const flagged = params.get("flagged");
  const query = params.get("q")?.trim().toLowerCase();

  if (
    (board !== null && !isExamBoardCode(board)) ||
    (topicModule !== null && !isTopicModule(topicModule)) ||
    (year !== null && !isTopicYear(year)) ||
    (status !== null && !isMasteryStatus(status)) ||
    (flagged !== null && flagged !== "true" && flagged !== "false")
  ) {
    return NextResponse.json({ error: "Invalid topic filter" }, { status: 400 });
  }

  const where: Prisma.TopicWhereInput = {
    examBoard: board ? { code: board } : undefined,
    module: topicModule ?? undefined,
    year: year ?? undefined,
    questions: flagged === "true"
      ? { some: { isFlagged: true } }
      : flagged === "false" ? { none: { isFlagged: true } } : undefined,
  };
  const rows = await db.topic.findMany({
    where,
    omit: { notesMarkdown: true },
    include: topicRelations,
    // AS sorts after A2 lexically, so descending puts AS before A2.
    orderBy: [{ year: "desc" }, { examBoard: { code: "asc" } }, { module: "asc" }, { orderIndex: "asc" }, { slug: "asc" }],
  });

  const topics = rows.map(withTopicProgress).filter((topic) => (
    (!status || topic.progress.status === status) &&
    (!query || topic.title.toLowerCase().includes(query) || topic.slug.toLowerCase().includes(query))
  ));
  const stats = { total: topics.length, notStarted: 0, struggling: 0, confident: 0, mastered: 0 };
  for (const topic of topics) {
    stats[progressKeys[topic.progress.status]]++;
  }

  return NextResponse.json({ topics, stats });
}
