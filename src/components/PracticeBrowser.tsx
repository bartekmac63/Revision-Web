"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";
import ReactMarkdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";
import { QUESTION_DIFFICULTY_MAX, QUESTION_DIFFICULTY_MIN } from "@/lib/constants";
import { redirectToLoginOnUnauthorized } from "@/lib/redirect";
import { getStarterPractice } from "@/lib/starter-practice";

type ExamQuestion = {
  id: number;
  difficulty: number;
  marks: number;
  promptLatex: string;
  markSchemeLatex: string;
  hints: string[];
};

const levels = Array.from(
  { length: QUESTION_DIFFICULTY_MAX - QUESTION_DIFFICULTY_MIN + 1 },
  (_, index) => QUESTION_DIFFICULTY_MIN + index,
);
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 dark:focus-visible:outline-indigo-300";

function MathText({ children }: { children: string }) {
  return (
    <div className="min-w-0 overflow-x-auto text-base leading-relaxed [overflow-wrap:anywhere] [&_p+p]:mt-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6 [&_li+li]:mt-1.5">
      <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
        {children}
      </ReactMarkdown>
    </div>
  );
}

function Disclosure({ label, question, children }: { label: string; question: number; children: ReactNode }) {
  return (
    <details className="group border-t border-slate-200 dark:border-slate-700">
      <summary
        aria-label={`${label} for question ${question}`}
        className={`flex min-h-11 cursor-pointer list-none items-center gap-2 px-4 py-2.5 text-sm font-semibold text-indigo-800 hover:bg-indigo-50 dark:text-indigo-200 dark:hover:bg-slate-800 sm:px-6 [&::-webkit-details-marker]:hidden ${focus}`}
      >
        <ChevronRight className="size-4 shrink-0 group-open:rotate-90" aria-hidden="true" />
        {label}
      </summary>
      <div className="min-w-0 px-4 pb-4 pl-10 text-slate-700 dark:text-slate-200 sm:px-6 sm:pl-12">
        {children}
      </div>
    </details>
  );
}

function PracticeCard({ number, prompt, method, exam, children }: {
  number: number;
  prompt: string;
  method?: string;
  exam?: { difficulty: number; marks: number };
  children: ReactNode;
}) {
  return (
    <li className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <div className="space-y-3 p-4 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          {method ? (
            <h3 className="border-l-2 border-indigo-500 pl-3 font-semibold dark:border-indigo-300">
              {number}. {method}
            </h3>
          ) : <h3 className="font-semibold">Question {number}</h3>}
          {exam && (
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Level {exam.difficulty} · {exam.marks} {exam.marks === 1 ? "mark" : "marks"}
            </p>
          )}
        </div>
        <MathText>{prompt}</MathText>
      </div>
      {children}
    </li>
  );
}

type PracticeProps = { slug: string; stage: "starter" | "practice" | "answers"; level: string };

export function PracticeBrowser({ slug, stage, level }: PracticeProps) {
  const router = useRouter();
  const difficulty = levels.some((option) => String(option) === level) ? level : "all";
  const showExam = stage !== "starter";
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState<{ key: string; questions: ExamQuestion[] | null }>();
  const key = `${slug}:${difficulty}:${revision}`;
  const questions = result?.key === key ? result.questions : undefined;

  useEffect(() => {
    if (!showExam) return;

    const controller = new AbortController();
    const query = difficulty === "all" ? "" : `?difficulty=${encodeURIComponent(difficulty)}`;
    async function loadQuestions() {
      try {
        const response = await fetch(`/api/topics/${encodeURIComponent(slug)}/questions${query}`, {
          signal: controller.signal,
        });
        if (controller.signal.aborted || redirectToLoginOnUnauthorized(response)) return;
        if (!response.ok) throw new Error("Question request failed");
        const data = (await response.json()) as { questions: ExamQuestion[] };
        if (!controller.signal.aborted) setResult({ key, questions: data.questions });
      } catch {
        if (!controller.signal.aborted) setResult({ key, questions: null });
      }
    }
    void loadQuestions();
    return () => controller.abort();
  }, [difficulty, key, slug, showExam]);

  const starter = stage === "practice" ? [] : getStarterPractice(slug);
  const review = stage === "answers";

  return (
    <section aria-labelledby="practice-title" className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 id="practice-title" className="text-3xl font-semibold tracking-tight">
          {review ? "Check answers" : stage === "starter" ? "Starter" : "Harder practice"}
        </h2>
        {showExam && (
          <label className="flex items-center gap-2 text-sm font-medium">
            Exam difficulty
            <select
              value={difficulty}
              onChange={(event) => router.replace(`/topics/${encodeURIComponent(slug)}?step=${stage}&level=${event.target.value}#study`, { scroll: false })}
              className={`min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-base font-normal dark:border-slate-600 dark:bg-slate-900 ${focus}`}
            >
              <option value="all">All levels</option>
              {levels.map((value) => <option key={value} value={value}>Level {value}</option>)}
            </select>
          </label>
        )}
      </div>
      {stage !== "practice" && (
        <div className="space-y-3">
          {review && <h3 className="text-xl font-semibold">Starter answers</h3>}
          {!starter.length && <p className="text-slate-600 dark:text-slate-300">No starter questions are available for this topic yet.</p>}
          <ol className="space-y-3">
            {starter.map((question, index) => (
              <PracticeCard key={index} number={index + 1} method={question.method} prompt={question.prompt}>
                {review ? (
                  <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 sm:px-6 dark:border-slate-700 dark:bg-slate-800">
                    <MathText>{question.answer}</MathText>
                  </div>
                ) : (
                  <Disclosure label="Show answer" question={index + 1}><MathText>{question.answer}</MathText></Disclosure>
                )}
              </PracticeCard>
            ))}
          </ol>
        </div>
      )}
      {showExam && (
        <div className="space-y-3">
          {review && <h3 className="text-xl font-semibold">Harder practice mark schemes</h3>}
          {questions === undefined && <p role="status">Loading exam questions…</p>}
          {questions === null && (
            <div role="alert" className="flex items-center gap-2 text-sm">
              Could not load exam questions.
              <button onClick={() => setRevision((value) => value + 1)} className={`min-h-11 rounded px-3 font-semibold underline ${focus}`}>Retry</button>
            </div>
          )}
          {questions?.length === 0 && (
            <p role="status" className="text-slate-600 dark:text-slate-300">
              {difficulty === "all" ? "No exam questions are available for this topic yet." : "No questions at this level. Choose All levels to see the available questions."}
            </p>
          )}
          <ol key={`${stage}-${difficulty}`} className="space-y-3">
            {questions?.map((question, index) => (
              <PracticeCard key={question.id} number={index + 1} exam={question} prompt={question.promptLatex}>
                {review ? (
                  <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 sm:px-6 dark:border-slate-700 dark:bg-slate-800">
                    <MathText>{question.markSchemeLatex}</MathText>
                  </div>
                ) : (
                  <>
                    {question.hints.length > 0 && (
                      <Disclosure label={question.hints.length === 1 ? "Show hint" : "Show hints"} question={index + 1}>
                        <ul className="list-disc space-y-1 pl-5">
                          {question.hints.map((hint, hintIndex) => <li key={hintIndex}><MathText>{hint}</MathText></li>)}
                        </ul>
                      </Disclosure>
                    )}
                    <Disclosure label="Show mark scheme" question={index + 1}><MathText>{question.markSchemeLatex}</MathText></Disclosure>
                  </>
                )}
              </PracticeCard>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
