import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SplitPdfViewer } from "@/components/SplitPdfViewer";

export const metadata: Metadata = { title: "Textbook vault | A-Level Maths Revision Hub" };

export default function VaultPage() {
  return (
    <main className="min-h-screen flex-1 bg-slate-50 text-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-800 hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Revision topics
        </Link>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">Textbook vault</h1>
        <SplitPdfViewer />
      </div>
    </main>
  );
}
