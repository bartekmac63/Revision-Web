"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { redirectToLoginOnUnauthorized } from "@/lib/redirect";
import type { TextbookEntry } from "@/lib/textbook-library";

const control = "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 disabled:bg-slate-100 disabled:text-slate-500";

function PdfPane({ textbook, label }: { textbook: TextbookEntry; label: string }) {
  return (
    <section aria-label={label} className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-4 py-3">
        <h2 className="min-w-0 break-all text-sm font-semibold">{textbook.name}</h2>
        <a
          href={textbook.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${textbook.name} in a new tab`}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-indigo-800 hover:underline"
        >
          Open PDF
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
      <iframe
        src={textbook.href}
        title={`${label}: ${textbook.name}`}
        className="block h-[65svh] min-h-80 w-full border-0 bg-slate-100"
      />
    </section>
  );
}

export function SplitPdfViewer() {
  const [textbooks, setTextbooks] = useState<TextbookEntry[] | null>();
  const [request, setRequest] = useState(0);
  const [firstId, setFirstId] = useState("");
  const [secondId, setSecondId] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function loadTextbooks() {
      try {
        const response = await fetch("/api/textbooks", { signal: controller.signal });
        if (controller.signal.aborted || redirectToLoginOnUnauthorized(response)) return;
        if (!response.ok) throw new Error("Textbook request failed");
        const data = (await response.json()) as { textbooks: TextbookEntry[] };
        if (!controller.signal.aborted) setTextbooks(data.textbooks);
      } catch {
        if (!controller.signal.aborted) setTextbooks(null);
      }
    }
    void loadTextbooks();
    return () => controller.abort();
  }, [request]);

  if (textbooks === undefined) {
    return <p role="status" className="mt-6 text-sm text-slate-600">Loading textbooks…</p>;
  }
  if (textbooks === null) {
    return (
      <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-white px-5 py-5 text-sm text-red-800">
        Could not read the textbook folder.{" "}
        <button
          type="button"
          className="font-semibold underline"
          onClick={() => {
            setTextbooks(undefined);
            setRequest((value) => value + 1);
          }}
        >
          Retry
        </button>
      </div>
    );
  }
  if (textbooks.length === 0) {
    return (
      <p role="status" className="mt-6 rounded-xl border border-slate-200 bg-white px-5 py-8 text-sm text-slate-600">
        No PDFs found. Add a PDF to your textbook folder, then reload this page.
      </p>
    );
  }

  const first = textbooks.find((textbook) => textbook.id === firstId);
  const second = textbooks.find((textbook) => textbook.id === secondId);

  return (
    <>
      <div className="mt-6 grid gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-2 sm:p-5">
        <label className="block min-w-0 text-sm font-semibold">
          Textbook
          <select value={firstId} onChange={(event) => setFirstId(event.target.value)} className={`mt-1.5 ${control}`}>
            <option value="">Choose a PDF</option>
            {textbooks.map((textbook) => <option key={textbook.id} value={textbook.id}>{textbook.id}</option>)}
          </select>
        </label>
        <label className="block min-w-0 text-sm font-semibold">
          Compare with
          <select
            value={secondId}
            disabled={!first}
            onChange={(event) => setSecondId(event.target.value)}
            className={`mt-1.5 ${control}`}
          >
            <option value="">No second PDF</option>
            {textbooks.map((textbook) => <option key={textbook.id} value={textbook.id}>{textbook.id}</option>)}
          </select>
        </label>
      </div>

      {first ? (
        <div className={`mt-4 grid gap-4 ${second ? "lg:grid-cols-2" : ""}`}>
          <PdfPane textbook={first} label="Textbook viewer" />
          {second && <PdfPane textbook={second} label="Comparison viewer" />}
        </div>
      ) : (
        <div className="mt-4 grid min-h-48 place-content-center justify-items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-600">
          <BookOpen className="size-6 text-indigo-700" aria-hidden="true" />
          <p>Choose a PDF to open it here.</p>
        </div>
      )}
    </>
  );
}
