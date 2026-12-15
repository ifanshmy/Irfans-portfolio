import Link from "next/link";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background bg-cad-grid px-6 text-center text-foreground">
      <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent">
        404 // Coordinate Not Found
      </p>
      <h1 className="mt-4 font-display text-6xl font-extrabold tracking-[-0.04em] sm:text-8xl">
        Lost<span className="text-accent">.</span>
      </h1>
      <p className="mt-5 max-w-[46ch] text-base text-foreground-muted">
        That route does not exist in {site.name}&apos;s portfolio. Head back to the main index or
        inspect the shipped projects.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="bg-accent px-6 py-3 font-mono text-xs font-semibold tracking-[0.14em] uppercase text-background transition-colors hover:bg-accent-bright"
        >
          Return Home
        </Link>
        <Link
          href="/#work"
          className="border border-border-strong px-6 py-3 font-mono text-xs tracking-[0.14em] uppercase text-foreground-soft transition-colors hover:border-accent hover:text-accent"
        >
          Selected Work
        </Link>
      </div>
    </main>
  );
}
