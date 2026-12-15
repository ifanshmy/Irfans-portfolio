"use client";

import { site } from "@/content/site";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      <p className="text-sm font-medium text-accent">Error</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em] sm:text-5xl">
        Something went wrong
      </h1>
      <p className="mt-4 max-w-[42ch] font-body text-sm text-foreground-muted">
        Try reloading this view, or reach out directly at{" "}
        <a href={`mailto:${site.email}`} className="text-accent underline">
          {site.email}
        </a>
        .
      </p>
      <button type="button" onClick={reset} className="btn-primary mt-8 cursor-pointer">
        Try again
      </button>
    </main>
  );
}
