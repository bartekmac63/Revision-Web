import type { TopicProgress } from "@prisma/client";
import { isMasteryStatus, type MasteryStatus } from "@/lib/constants";

export const topicRelations = { examBoard: true, progress: true } as const;

export function withTopicProgress<T extends { id: number; progress: TopicProgress | null }>(topic: T) {
  const progress = topic.progress ?? {
    topicId: topic.id,
    status: "NOT_STARTED",
    lastRevisedAt: null,
    notes: null,
  };
  const status: MasteryStatus = isMasteryStatus(progress.status)
    ? progress.status
    : "NOT_STARTED";

  return { ...topic, progress: { ...progress, status } };
}
