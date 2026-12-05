import { NextRequest, NextResponse } from "next/server";
import { requireApiAuth } from "@/lib/auth";
import { isMasteryStatus } from "@/lib/constants";
import db from "@/lib/db";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const denied = requireApiAuth(request);
  if (denied) return denied;

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || !("status" in payload) || !isMasteryStatus(payload.status)) {
    return NextResponse.json({ error: "Invalid mastery status" }, { status: 400 });
  }
  const notes = "notes" in payload ? payload.notes : undefined;
  if (notes !== undefined && notes !== null && typeof notes !== "string") {
    return NextResponse.json({ error: "Notes must be text or null" }, { status: 400 });
  }

  const { slug } = await params;
  const topic = await db.topic.findUnique({ where: { slug }, select: { id: true } });
  if (!topic) {
    return NextResponse.json({ error: "Topic not found" }, { status: 404 });
  }

  const data = { status: payload.status, lastRevisedAt: new Date(), ...(notes !== undefined ? { notes } : {}) };
  const progress = await db.topicProgress.upsert({
    where: { topicId: topic.id },
    create: { topicId: topic.id, ...data },
    update: data,
  });
  return NextResponse.json({ progress });
}
