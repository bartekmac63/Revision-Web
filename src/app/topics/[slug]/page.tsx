import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { isExamBoardCode } from "@/lib/constants";
import { boardLabels } from "@/lib/topic-display";
import { TopicStudy } from "@/components/TopicStudy";
import { TopicPdfLibrary } from "@/components/TopicPdfLibrary";
import "katex/dist/katex.min.css";

async function TopicContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const board = slug.split("-")[0].toUpperCase();
  return (
    <>
      <Link href={isExamBoardCode(board) ? `/?board=${board}` : "/"} className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-indigo-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 dark:text-indigo-200">
        <ArrowLeft className="size-4" aria-hidden="true" />
        {isExamBoardCode(board) ? `${boardLabels[board]} topics` : "Revision topics"}
      </Link>
      <TopicStudy key={slug} slug={slug}>
        <TopicPdfLibrary slug={slug} />
      </TopicStudy>
    </>
  );
}

export default function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <main className="min-h-screen flex-1 bg-[#f5f5f7] font-sans text-slate-950 [color-scheme:light] dark:bg-[#101115] dark:text-slate-50 dark:[color-scheme:dark]">
      <div className="mx-auto max-w-6xl px-4 pt-4 pb-12 sm:px-8 sm:pt-7 sm:pb-20">
        <Suspense fallback={<p role="status" className="mt-6 text-sm text-slate-600 dark:text-slate-300">Loading topic…</p>}>
          <TopicContent params={params} />
        </Suspense>
      </div>
    </main>
  );
}
