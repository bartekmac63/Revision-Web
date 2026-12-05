"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, BookOpen, ChevronRight, LibraryBig, Search } from "lucide-react";
import { MASTERY_STATUSES, TOPIC_MODULES, TOPIC_YEARS } from "@/lib/constants";
import { redirectToLoginOnUnauthorized } from "@/lib/redirect";
import { boardLabels, groupBoardTopics, masteryLabels, moduleLabels, type TopicList, type TopicSummary } from "@/lib/topic-display";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:focus-visible:outline-indigo-300";
const control = `min-h-11 min-w-0 rounded-xl border border-slate-200 bg-white px-3 text-base text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:text-sm ${focus}`;
const statusColors = {
  NOT_STARTED: "bg-slate-100 text-slate-700",
  STRUGGLING: "bg-amber-100 text-amber-900",
  CONFIDENT: "bg-sky-100 text-sky-900",
  MASTERED: "bg-emerald-100 text-emerald-900",
};
const statsLabels = {
  notStarted: "Not started",
  struggling: "Struggling",
  confident: "Confident",
  mastered: "Mastered",
} as const;

export function TopicDashboard() {
  return <Suspense fallback={<p role="status" className="p-8">Loading library…</p>}><Library /></Suspense>;
}

function Library() {
  const params = useSearchParams();
  const board = params.get("board") ?? "";
  const moduleCode = params.get("module") ?? "";
  const year = params.get("year") ?? "";
  const status = params.get("status") ?? "";
  const search = params.get("q") ?? "";
  const flagged = params.get("flagged") === "true";
  function setFilter(key: string, value: string) {
    const url = new URL(window.location.href);
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
    window.history.replaceState(null, "", url);
  }
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState<{ query: string; revision: number; data: TopicList | null }>();
  const [saving, setSaving] = useState<string>();
  const [saveError, setSaveError] = useState("");

  const filters = new URLSearchParams();
  if (board && board !== "all") filters.set("board", board);
  if (moduleCode) filters.set("module", moduleCode);
  if (year) filters.set("year", year);
  if (status) filters.set("status", status);
  if (search.trim()) filters.set("q", search.trim());
  if (flagged) filters.set("flagged", "true");
  const query = filters.toString();
  const matchingResult = result?.query === query ? result : undefined;
  const current = matchingResult?.revision === revision ? matchingResult : undefined;
  const data = matchingResult?.data;

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(`/api/topics?${query}`, { signal: controller.signal });
        if (controller.signal.aborted || redirectToLoginOnUnauthorized(response)) return;
        if (!response.ok) throw new Error("Topic request failed");
        const data = (await response.json()) as TopicList;
        if (!controller.signal.aborted) setResult({ query, revision, data });
      } catch {
        if (!controller.signal.aborted) setResult({ query, revision, data: null });
      }
    }, 180);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query, revision]);

  async function cycleMastery(topic: TopicSummary) {
    if (saving !== undefined || !current) return;

    const index = MASTERY_STATUSES.indexOf(topic.progress.status);
    const nextStatus = MASTERY_STATUSES[(index + 1) % MASTERY_STATUSES.length];
    setSaving(topic.slug);
    setSaveError("");
    try {
      const response = await fetch(`/api/topics/${encodeURIComponent(topic.slug)}/progress`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (redirectToLoginOnUnauthorized(response)) return;
      if (!response.ok) throw new Error("Progress request failed");
      setRevision((value) => value + 1);
    } catch {
      setSaveError(`Could not save progress for ${topic.title}. Try again.`);
    } finally {
      setSaving(undefined);
    }
  }

  const availableBoards = [...new Set(data?.topics.map((topic) => topic.examBoard.code))].sort();
  const groups = groupBoardTopics(data?.topics ?? []);

  return (
    <main className="min-h-screen flex-1 bg-[#f5f5f7] text-slate-950 dark:bg-[#101115] dark:text-slate-50">
      <header className="border-b border-black/10 bg-white dark:border-white/10 dark:bg-slate-950">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-2 sm:px-8">
          <Link href="/" className={`flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold ${focus}`}>
            <BookOpen className="size-5" aria-hidden="true" /> Maths Revision
          </Link>
          <Link href="/vault" className={`flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-indigo-800 dark:text-indigo-300 ${focus}`}>
            <LibraryBig className="size-4" aria-hidden="true" /> Textbooks
          </Link>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        {board && <Link href="/" className={`mb-2 inline-flex min-h-11 items-center gap-1 rounded text-sm font-medium text-indigo-800 dark:text-indigo-300 ${focus}`}><ArrowLeft className="size-4" aria-hidden="true" /> Exam boards</Link>}
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">{board && board !== "all" ? `${boardLabels[board] ?? board} A-Level Maths` : "A-Level Maths"}</h1>
        {!board ? (
          <section aria-labelledby="board-heading" className="mt-10">
            <h2 id="board-heading" className="mb-4 text-xl font-semibold tracking-tight">Choose your exam board</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {availableBoards.map((code) => (
                <Link key={code} href={`/?board=${encodeURIComponent(code)}`} className={`group flex items-center justify-between gap-3 rounded-2xl border border-black/10 bg-white p-6 shadow-sm hover:border-indigo-400 dark:border-white/10 dark:bg-slate-900 dark:hover:border-indigo-400 ${focus}`}>
                  <span className="text-2xl font-semibold tracking-tight">{boardLabels[code] ?? code}</span>
                  <ChevronRight className="size-5 text-indigo-700 dark:text-indigo-300" aria-hidden="true" />
                </Link>
              ))}
            </div>
            {data && !availableBoards.length && <p className="mt-4">No exam boards have topics yet.</p>}
            {availableBoards.length > 0 && <Link href="/?board=all" className={`mt-3 inline-flex min-h-11 items-center rounded text-sm font-medium text-indigo-800 hover:underline dark:text-indigo-300 ${focus}`}>Browse all topics</Link>}
          </section>
        ) : (
          <>
            <section aria-label="Filter topics" className="mt-8 grid gap-2 sm:grid-cols-3">
              <label className="relative sm:col-span-3">
                <span className="sr-only">Search topics</span><Search className="pointer-events-none absolute left-4 top-3.5 size-4 text-slate-500" aria-hidden="true" />
                <input type="search" placeholder="Search topics" key={board} defaultValue={search} onChange={(event) => setFilter("q", event.target.value)} className={`${control} w-full pl-10`} />
              </label>
              <select aria-label="Curriculum year" value={year} onChange={(event) => setFilter("year", event.target.value)} className={control}>
                <option value="">All years</option>{TOPIC_YEARS.map((code) => <option key={code} value={code}>{code === "AS" ? "Year 1 · AS" : "Year 2 · A2"}</option>)}
              </select>
              <select aria-label="Module" value={moduleCode} onChange={(event) => setFilter("module", event.target.value)} className={control}>
                <option value="">All modules</option>{TOPIC_MODULES.map((code) => <option key={code} value={code}>{moduleLabels[code]}</option>)}
              </select>
              <select aria-label="Mastery" value={status} onChange={(event) => setFilter("status", event.target.value)} className={control}>
                <option value="">All mastery levels</option>{MASTERY_STATUSES.map((code) => <option key={code} value={code}>{masteryLabels[code]}</option>)}
              </select>
              <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={flagged} onChange={(event) => setFilter("flagged", event.target.checked ? "true" : "")} className="size-4 accent-indigo-700" /> Flagged mistakes</label>
            </section>
            {data && <details className="mb-2 text-sm text-slate-600 dark:text-slate-300"><summary className={`w-fit cursor-pointer rounded py-3 ${focus}`}>Mastery for {data.stats.total} matching topics</summary><dl className="flex flex-wrap gap-x-6 gap-y-2 pb-4">{Object.entries(statsLabels).map(([stat, label]) => <div key={stat} className="flex gap-2"><dt>{label}</dt><dd className="font-semibold">{data.stats[stat as keyof typeof statsLabels]}</dd></div>)}</dl></details>}
            {saveError && <p role="alert" className="mt-4 text-red-700 dark:text-red-300">{saveError}</p>}
            {data && !groups.length && <p role="status" className="py-6">No topics match these filters.</p>}
            {groups.map(({ code, topics }) => (
              <section key={code} aria-labelledby={`group-${code}`} className="mt-7">
                <h2 id={`group-${code}`} className="mb-3 text-2xl font-semibold tracking-tight">{moduleLabels[code]}</h2>
                <ul className="divide-y divide-black/10 rounded-2xl border border-black/10 bg-white shadow-sm dark:divide-white/10 dark:border-white/10 dark:bg-slate-900">
                  {topics.map((topic) => (
                    <li key={topic.slug} className="flex items-center gap-3 px-3 sm:px-5">
                      <Link href={`/topics/${encodeURIComponent(topic.slug)}`} className={`min-w-0 flex-1 rounded py-4 hover:text-indigo-800 dark:hover:text-indigo-300 ${focus}`}>
                        <span className="block text-base font-semibold">{topic.title}</span>
                        <span className="mt-0.5 block text-sm text-slate-600 dark:text-slate-300">{board === "all" && `${boardLabels[topic.examBoard.code] ?? topic.examBoard.code} · `}{topic.year === "AS" ? "Year 1 · AS" : "Year 2 · A2"}</span>
                      </Link>
                      <button type="button" aria-disabled={saving !== undefined || !current} onClick={() => void cycleMastery(topic)} aria-label={`${topic.title} mastery: ${masteryLabels[topic.progress.status]}. Change mastery`} className={`min-h-11 shrink-0 rounded-full text-xs font-medium ${focus}`}>
                        <span className={`rounded-full px-2.5 py-1.5 ${statusColors[topic.progress.status]}`}>{saving === topic.slug ? "Saving…" : masteryLabels[topic.progress.status]}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </>
        )}
        {!current && !data && <p role="status" className="py-6 text-sm">Loading topics…</p>}
        {current?.data === null && <p role="alert" className="py-6 text-sm">Could not load topics. <button type="button" onClick={() => setRevision((value) => value + 1)} className={`min-h-11 rounded px-1 font-semibold underline ${focus}`}>Retry</button></p>}
      </div>
    </main>
  );
}
