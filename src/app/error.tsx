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
      <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent">Runtime Fault</p>
      <h1 className="mt-4 font-display text-5xl font-extrabold tracking-[-0.04em]">
        Something broke<span className="text-accent">.</span>
      </h1>
      <p className="mt-4 max-w-[44ch] text-sm text-foreground-muted">
        Try reloading this view, or email{" "}
        <a href={`mailto:${site.email}`} className="text-accent underline">
          {site.email}
        </a>
        .
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 bg-accent px-6 py-3 font-mono text-xs font-semibold tracking-[0.14em] uppercase text-background hover:bg-accent-bright cursor-pointer"
      >
        Try Again
      </button>
    </main>
  );
}
