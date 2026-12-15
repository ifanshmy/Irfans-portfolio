import Link from "next/link";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      <p className="text-sm font-medium text-accent">404</p>
      <h1 className="mt-3 font-display text-5xl font-bold tracking-[-0.04em] sm:text-7xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-[44ch] font-body text-base text-foreground-muted">
        This page doesn&apos;t exist on {site.name}&apos;s portfolio. Return home or browse the
        selected projects.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3.5">
        <Link href="/" className="btn-primary">
          Return home
        </Link>
        <Link href="/#work" className="btn-secondary">
          Selected work
        </Link>
      </div>
    </main>
  );
}
