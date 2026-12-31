"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary caught:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center text-foreground">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Error</p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
        Something unexpected happened.
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted">
        Please retry loading this page. If the issue persists, refresh the browser or return to the
        homepage.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-foreground px-5 py-2.5 text-sm font-semibold text-background hover:opacity-90"
      >
        <RotateCcw className="h-4 w-4" />
        Try Again
      </button>
    </div>
  );
}
