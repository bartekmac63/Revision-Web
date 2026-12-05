import { NextRequest, NextResponse } from "next/server";
import { requireApiAuth } from "@/lib/auth";
import db from "@/lib/db";
import { groupBoardTopics } from "@/lib/topic-display";
import { topicRelations, withTopicProgress } from "@/lib/topics";

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const denied = requireApiAuth(request);
  if (denied) return denied;

  const { slug } = await params;
  const topic = await db.topic.findUnique({
    where: { slug },
    omit: { notesMarkdown: true },
    include: {
      ...topicRelations,
      resources: { where: { type: { not: "NOTES_PDF" } }, orderBy: [{ type: "asc" }, { title: "asc" }, { id: "asc" }] },
      chapters: {
        include: { textbook: true },
        orderBy: [{ textbook: { title: "asc" } }, { chapterNumber: "asc" }, { id: "asc" }],
      },
    },
  });

  if (!topic) {
    return NextResponse.json({ error: "Topic not found" }, { status: 404 });
  }

  const boardTopics = await db.topic.findMany({
    where: { examBoardId: topic.examBoardId },
    orderBy: [{ year: "desc" }, { orderIndex: "asc" }, { slug: "asc" }],
    select: { slug: true, title: true, module: true },
  });
  const sequence = groupBoardTopics(boardTopics).flatMap((group) => group.topics);
  const index = sequence.findIndex((entry) => entry.slug === slug);
  const next = index >= 0 ? sequence[index + 1] : undefined;
  const nextTopic = next ? { slug: next.slug, title: next.title } : null;

  return NextResponse.json({ topic: withTopicProgress(topic), nextTopic });
}
