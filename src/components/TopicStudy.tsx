"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Files, PencilLine, Layers, ListChecks } from "lucide-react";
import { PracticeBrowser } from "@/components/PracticeBrowser";
import { redirectToLoginOnUnauthorized } from "@/lib/redirect";
import { boardLabels, masteryLabels, moduleLabels, type TopicSummary } from "@/lib/topic-display";

type Topic = TopicSummary & {
  resources: {
    id: number;
    title: string;
    type: string;
    externalUrl: string | null;
    localFilePath: string | null;
    sourceName: string;
  }[];
  chapters: {
    id: number;
    title: string;
    startPage: number;
    textbook: { title: string; filePath: string };
  }[];
};

const steps = [
  { id: "pdfs", label: "Original PDFs", icon: Files, action: "View original PDFs" },
  { id: "starter", label: "Starter", icon: PencilLine, action: "Start practice" },
  { id: "practice", label: "Harder practice", icon: Layers, action: "Try harder practice" },
  { id: "answers", label: "Check answers", icon: ListChecks, action: "Check answers" },
] as const;

type Stage = typeof steps[number]["id"];
type TopicPayload = { topic: Topic; nextTopic: Pick<TopicSummary, "slug" | "title"> | null };
type TopicResult = TopicPayload | { error: string; retryable: boolean };

function externalLink(value: string | null) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

function fileLink(namespace: "textbooks" | "resources", relativePath: string) {
  const segments = relativePath.split("/");
  if (segments.some((segment) => !segment || segment === "." || segment === "..")) return null;
  return `/api/files/${namespace}/${segments.map(encodeURIComponent).join("/")}`;
}

export function TopicStudy({ slug, children }: { slug: string; children: ReactNode }) {
  const params = useSearchParams();
  const stage = steps.find((step) => step.id === params.get("step"))?.id ?? "pdfs";
  const level = params.get("level") ?? "all";
  function href(step: Stage) {
    const query = new URLSearchParams({ step });
    if (level !== "all" && (step === "practice" || step === "answers")) query.set("level", level);
    return `/topics/${encodeURIComponent(slug)}?${query}#study`;
  }
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState<{ key: string; data: TopicResult }>();
  const key = `${slug}:${revision}`;
  const data = result?.key === key ? result.data : undefined;

  useEffect(() => {
    const controller = new AbortController();
    async function loadTopic() {
      try {
        const response = await fetch(`/api/topics/${encodeURIComponent(slug)}`, {
          signal: controller.signal,
        });
        if (controller.signal.aborted || redirectToLoginOnUnauthorized(response)) return;
        if (response.status === 404) {
          if (!controller.signal.aborted) {
            setResult({ key, data: { error: "Topic not found.", retryable: false } });
          }
          return;
        }
        if (!response.ok) throw new Error("Topic request failed");
        const data = (await response.json()) as TopicPayload;
        if (!controller.signal.aborted) setResult({ key, data });
      } catch {
        if (!controller.signal.aborted) {
          setResult({ key, data: { error: "Could not load this topic.", retryable: true } });
        }
      }
    }
    void loadTopic();
    return () => controller.abort();
  }, [key, slug]);

  if (!data) return <p role="status" className="mt-6 text-sm text-slate-600 dark:text-slate-300">Loading topic…</p>;
  if ("error" in data) return (
    <div role="alert" className="mt-6 flex flex-wrap items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
      {data.error}
      {data.retryable && (
        <button
          type="button"
          onClick={() => setRevision((value) => value + 1)}
          className="min-h-11 min-w-11 rounded px-2 font-semibold text-indigo-800 underline focus-visible:outline-2 focus-visible:outline-offset-2 dark:text-indigo-200"
        >
          Retry
        </button>
      )}
    </div>
  );

  const { topic } = data;
  const resources = topic.resources.flatMap((resource) => {
    const local = resource.localFilePath?.startsWith("resources/")
      ? fileLink("resources", resource.localFilePath.slice("resources/".length))
      : null;
    const href = local ?? externalLink(resource.externalUrl);
    return href ? [{ id: `resource-${resource.id}`, title: resource.title, description: resource.sourceName, href }] : [];
  });
  const chapters = topic.chapters.flatMap((chapter) => {
    const href = fileLink("textbooks", chapter.textbook.filePath);
    return href ? [{
      id: `chapter-${chapter.id}`,
      title: chapter.title,
      description: `${chapter.textbook.title} · Page ${chapter.startPage}`,
      href: `${href}#page=${chapter.startPage}`,
    }] : [];
  });
  const studyLinks = [...resources, ...chapters];
  const boardName = boardLabels[topic.examBoard.code] ?? topic.examBoard.code;
  const nextStep = steps[steps.findIndex((step) => step.id === stage) + 1];
  const nextHref = nextStep ? href(nextStep.id) : data.nextTopic
    ? `/topics/${encodeURIComponent(data.nextTopic.slug)}`
    : `/?board=${encodeURIComponent(topic.examBoard.code)}`;
  const nextLabel = nextStep?.action ?? (data.nextTopic
    ? `Next topic · ${data.nextTopic.title}`
    : `Back to ${boardName} topics`);

  return (
    <>
      <header className="mt-5 mb-7 border-b border-slate-200 pb-7 sm:mt-9 sm:mb-9 sm:pb-9 dark:border-slate-700">
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
          {boardName} · {moduleLabels[topic.module] ?? topic.module} · {topic.year}
        </p>
        <h1 className="mt-2 max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{topic.title}</h1>
        <p className="mt-4 inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
          <span className="size-2 rounded-full border border-current" aria-hidden="true" />
          <span className="sr-only">Mastery </span>{masteryLabels[topic.progress.status]}
        </p>
      </header>
      <div id="study" className="grid scroll-mt-4 gap-6 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-10">
        <nav aria-label="Study steps" className="grid h-fit grid-cols-2 gap-1 rounded-2xl border border-slate-200 bg-slate-100 p-1.5 sm:grid-cols-4 lg:sticky lg:top-5 lg:grid-cols-1 dark:border-slate-700 dark:bg-slate-800">
          {steps.map(({ id, label, icon: Icon }) => (
            <Link
              key={id}
              href={href(id)}
              aria-current={stage === id ? "step" : undefined}
              className={`flex min-h-12 items-center justify-center gap-2 rounded-xl px-2 py-2 text-center lg:justify-start lg:gap-3 lg:px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 ${stage === id
                ? "bg-white text-indigo-800 shadow-sm dark:bg-slate-700 dark:text-indigo-200"
                : "text-slate-600 hover:bg-white/70 dark:text-slate-300 dark:hover:bg-slate-700/60"}`}
            >
              <Icon aria-hidden="true" className="size-4 shrink-0" /> {label}
            </Link>
          ))}
        </nav>
        <div className="min-w-0">
          {stage === "pdfs" ? children : <PracticeBrowser slug={topic.slug} stage={stage} level={level} />}
          {stage === "pdfs" && studyLinks.length > 0 && (
            <section aria-labelledby="resources-title" className="mt-6 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 sm:p-7">
              <h2 id="resources-title" className="text-xl font-semibold">More study resources</h2>
              <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-700">
                {studyLinks.map(({ id, title, description, href }) => (
                  <li key={id}>
                    <a href={href} className="group flex min-h-11 flex-col justify-center rounded py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2">
                      <span className="font-semibold text-indigo-800 group-hover:underline dark:text-indigo-200">{title}</span>
                      <span className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">{description}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <footer className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5 dark:border-slate-700">
            <Link href={nextHref} className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-indigo-700 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 dark:bg-indigo-300 dark:text-slate-950 dark:hover:bg-indigo-200">
              {nextLabel}<ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </footer>
        </div>
      </div>
    </>
  );
}
