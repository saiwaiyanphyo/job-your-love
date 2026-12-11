"use client";

import { useEffect } from "react";
import Link from "next/link";

// Catches errors thrown while rendering a dashboard page or running one of
// its actions (e.g. "Tracker not found."), instead of Next.js's crash page.
export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="px-4 py-5 md:px-8 md:py-7">
      <div className="mx-auto max-w-md rounded-xl border border-line bg-white p-6 text-center">
        <h1 className="text-lg font-semibold text-ink">Something went wrong</h1>
        <p className="mt-2 text-sm text-ink2">
          We couldn&apos;t load this page. Your data is safe. Try again, or go
          back to the dashboard.
        </p>
        <div className="mt-5 flex justify-center gap-2">
          <button
            type="button"
            onClick={reset}
            className="rounded-lg bg-ink px-4 py-2 text-[13px] font-medium text-white transition hover:opacity-90"
          >
            Try again
          </button>
          <Link
            href="/dashboard"
            className="rounded-lg border border-line px-4 py-2 text-[13px] font-medium text-ink transition hover:bg-page"
          >
            Back to dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
