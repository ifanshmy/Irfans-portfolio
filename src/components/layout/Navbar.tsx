"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/content/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  const isHomeHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          isHomeHero
            ? "bg-transparent text-dark-foreground"
            : "border-b border-border-subtle/90 bg-background/88 text-foreground backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-[1280px] items-center justify-between px-6 sm:px-10 lg:px-12">
          {/* Pure typographic wordmark — no logo icon */}
          <Link
            href="/"
            className={`font-display text-base font-semibold tracking-[-0.025em] transition-colors duration-150 ${
              isHomeHero
                ? "text-dark-foreground hover:text-accent-bright"
                : "text-foreground hover:text-accent"
            }`}
          >
            {site.name}
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`link-underline text-sm font-medium transition-colors duration-150 ${
                  isHomeHero
                    ? "text-dark-foreground/75 hover:text-dark-foreground"
                    : "text-foreground-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors md:hidden cursor-pointer ${
              isHomeHero
                ? "border-dark-foreground/25 bg-dark-surface/60 text-dark-foreground hover:border-dark-foreground"
                : "border-border-strong bg-background text-foreground hover:border-foreground"
            }`}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.22 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-dark-surface p-6 text-dark-foreground sm:p-10"
          >
            <div className="flex items-center justify-between border-b border-dark-border pb-5">
              <span className="font-display text-base font-semibold tracking-[-0.02em] text-dark-foreground">
                {site.name}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-dark-border text-dark-foreground hover:border-accent-bright cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="my-auto flex flex-col gap-5 py-8">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-4xl font-semibold tracking-[-0.035em] text-dark-foreground transition-colors hover:text-accent-bright"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-dark-border pt-5 text-sm text-dark-muted">
              <a href={`mailto:${site.email}`} className="hover:text-dark-foreground">
                {site.email}
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-dark-foreground"
              >
                GitHub
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
