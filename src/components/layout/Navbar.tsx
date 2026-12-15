"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks, site } from "@/content/site";
import { spring } from "@/components/motion/presets";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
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
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? "border-b border-border-subtle/80 bg-background/85 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 text-sm font-bold tracking-[-0.02em] text-foreground"
          >
            <span className="flex h-8 w-8 items-center justify-center border border-accent/60 bg-surface font-mono text-xs font-semibold text-accent transition-colors duration-150 group-hover:bg-accent group-hover:text-background">
              {site.monogram}
            </span>
            <span className="tracking-[0.04em] uppercase">{site.name}</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-mono text-xs tracking-[0.14em] uppercase text-foreground-muted transition-colors duration-150 hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-border-strong px-3.5 py-1.5 font-mono text-xs tracking-[0.12em] uppercase text-foreground-soft transition-colors duration-150 hover:border-accent hover:text-accent"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center border border-border-strong bg-surface text-foreground transition-colors duration-150 hover:border-accent hover:text-accent md:hidden cursor-pointer"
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
            transition={reduce ? { duration: 0.01 } : spring.veil}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-background p-6 sm:p-10"
          >
            <div className="flex items-center justify-between border-b border-border-subtle pb-5">
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-accent">
                {site.name} {"//"} Menu
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center border border-border-strong bg-surface text-foreground hover:border-accent hover:text-accent cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="my-auto flex flex-col gap-5 py-8">
              {navLinks.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline gap-4 font-display text-4xl font-bold tracking-[-0.03em] text-foreground transition-colors hover:text-accent"
                >
                  <span className="font-mono text-xs text-accent">0{idx + 1}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5 font-mono text-xs tracking-[0.12em] uppercase text-foreground-muted">
              <a href={`mailto:${site.email}`} className="hover:text-accent">
                {site.email}
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                GitHub ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
