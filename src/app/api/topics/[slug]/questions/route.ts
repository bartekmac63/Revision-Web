import { type NextRequest, NextResponse } from "next/server";
import { requireApiAuth } from "@/lib/auth";
import { isQuestionDifficulty } from "@/lib/constants";
import db from "@/lib/db";

const headers = { "Cache-Control": "private, no-store" };

function parseHints(input: string): string[] {
  try {
    const hints: unknown = JSON.parse(input);
    return Array.isArray(hints)
      ? hints.filter((hint): hint is string => typeof hint === "string" && hint.trim() !== "")
      : [];
  } catch {
    return [];
  }
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const denied = requireApiAuth(request);
  if (denied) {
    denied.headers.set("Cache-Control", headers["Cache-Control"]);
    return denied;
  }

  const difficulties = request.nextUrl.searchParams.getAll("difficulty");
  const [rawDifficulty] = difficulties;
  const difficulty = rawDifficulty === undefined ? undefined : Number(rawDifficulty);
  if (
    difficulties.length > 1 ||
    (rawDifficulty !== undefined && (!isQuestionDifficulty(difficulty) || String(difficulty) !== rawDifficulty))
  ) {
    return NextResponse.json(
      { error: "Difficulty must be an integer from 1 to 5" },
      { status: 400, headers },
    );
  }

  const { slug } = await params;
  const topic = await db.topic.findUnique({
    where: { slug },
    select: {
      questions: {
        where: { source: "BANK", difficulty },
        orderBy: [{ difficulty: "asc" }, { id: "asc" }],
        select: {
          id: true,
          difficulty: true,
          marks: true,
          promptLatex: true,
          markSchemeLatex: true,
          hintsJson: true,
        },
      },
    },
  });
  if (!topic) return NextResponse.json({ error: "Topic not found" }, { status: 404, headers });

  const questions = topic.questions.map(({ hintsJson, ...question }) => ({
    ...question,
    hints: parseHints(hintsJson),
  }));
  return NextResponse.json({ questions }, { headers });
}
