import { Suspense } from "react";
import type { Metadata } from "next";
import { Lock } from "lucide-react";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Sign in | A-Level Maths Revision Hub",
  description: "Sign in to access your private A-Level Maths Revision Hub.",
};

function LoginFormFallback() {
  return (
    <div className="space-y-4 animate-pulse" aria-hidden="true">
      <div className="h-4 w-24 rounded bg-neutral-200 dark:bg-neutral-800" />
      <div className="h-10 w-full rounded-lg bg-neutral-200 dark:bg-neutral-800" />
      <div className="h-10 w-full rounded-lg bg-neutral-200 dark:bg-neutral-800" />
    </div>
  );
}

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-1 items-center justify-center bg-neutral-50 px-4 py-12 dark:bg-neutral-950">
      <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
              A-Level Maths Revision Hub
            </h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Private workspace — enter your site password to continue.
            </p>
          </div>
        </div>

        <Suspense fallback={<LoginFormFallback />}>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
