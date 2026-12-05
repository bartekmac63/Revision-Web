import { ArrowUpRight, Files } from "lucide-react";
import { getTopicPdfSources } from "@/lib/topic-pdf-catalogue";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:focus-visible:outline-indigo-300";

export function TopicPdfLibrary({ slug }: { slug: string }) {
  const sources = getTopicPdfSources(slug);
  const packCount = sources.reduce((total, source) => total + source.packs.length, 0);

  return (
    <section aria-labelledby="pdf-library-heading">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="pdf-library-heading" className="text-3xl font-semibold tracking-tight">Original PDFs</h2>
        {packCount > 0 && (
          <span className="text-sm text-slate-600 tabular-nums dark:text-slate-300">
            {packCount} {packCount === 1 ? "resource" : "resources"}
          </span>
        )}
      </div>
      {packCount === 0 && (
        <p className="mb-5 text-slate-600 dark:text-slate-300">No question PDFs are listed for this topic yet.</p>
      )}
      <div className="space-y-5">
        {sources.map((source) => (
          <section key={source.id} aria-labelledby={`source-${source.id}`} className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <header className="flex flex-wrap items-center justify-between gap-x-3 rounded-t-2xl bg-slate-100/70 px-4 py-2 sm:px-6 dark:bg-slate-800/70">
              <h3 id={`source-${source.id}`} className="flex min-w-0 items-center gap-3 py-2 text-lg font-semibold tracking-tight">
                <Files aria-hidden="true" className="size-5 shrink-0 text-indigo-700 dark:text-indigo-300" />
                <span className="[overflow-wrap:anywhere]">{source.name}</span>
              </h3>
              <a href={source.href} aria-label={source.id === "a-level-maths-revision" ? `View mark schemes on ${source.name}` : `Visit ${source.name} website`} className={`inline-flex min-h-11 items-center gap-1 rounded text-sm font-medium text-slate-600 hover:text-indigo-800 hover:underline dark:text-slate-300 dark:hover:text-indigo-200 ${focus}`}>
                {source.id === "a-level-maths-revision" ? "View publisher mark schemes" : "Source website"} <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </header>
            {source.packs.length > 0 ? (
              <ul className="divide-y divide-slate-200 px-4 sm:px-6 dark:divide-slate-700">
                {source.packs.map((pack) => {
                  const answerLabel = pack.answerLabel ?? (source.id === "maths-genie" ? "Solutions" : "Mark scheme");
                  return (
                    <li key={pack.questionUrl} className="flex flex-col items-start justify-between gap-x-6 gap-y-2 py-4 sm:flex-row sm:items-center">
                      <span className="min-w-0 leading-snug font-medium [overflow-wrap:anywhere]">{pack.title}</span>
                      <div className="flex shrink-0 flex-wrap gap-2">
                        <a href={pack.questionUrl} aria-label={`${pack.answersInQuestionPdf ? "Questions and answers" : "Questions"} PDF for ${pack.title} from ${source.name}`} className={`inline-flex min-h-11 items-center justify-center gap-1 rounded-lg bg-indigo-50 px-3 text-sm font-semibold text-indigo-800 hover:bg-indigo-100 active:bg-indigo-200 dark:bg-indigo-950 dark:text-indigo-200 dark:hover:bg-indigo-900 ${focus}`}>
                          {pack.answersInQuestionPdf ? "Questions & answers" : "Questions"} <ArrowUpRight aria-hidden="true" className="size-4" />
                        </a>
                        {pack.markSchemeUrl && (
                          <a href={pack.markSchemeUrl} aria-label={`${answerLabel} PDF for ${pack.title} from ${source.name}`} className={`inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 px-3 text-sm font-medium hover:bg-slate-50 active:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800 ${focus}`}>
                            {answerLabel}
                          </a>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="px-4 py-4 text-sm text-slate-600 sm:px-6 dark:text-slate-300">No topic PDF listed from this source.</p>
            )}
          </section>
        ))}
      </div>
    </section>
  );
}
