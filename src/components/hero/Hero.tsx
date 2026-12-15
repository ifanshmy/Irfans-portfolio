"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { HeroCanvas } from "./HeroCanvas";
import { InteractiveName } from "@/components/motion/InteractiveName";

export function Hero() {
  const reduce = useReducedMotion();

  const enter = (delay: number) => ({
    initial: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      aria-label="Introduction"
      data-enter
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-background pt-28 pb-12 sm:pt-32"
    >
      {/* Subtle ambient warmth behind the sculptural 3D form */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_46%,rgba(150,97,59,0.09),transparent_54%)]"
      />

      {/* Minimalist sculptural 3D centerpiece */}
      <div className="pointer-events-none absolute inset-0 opacity-45 md:opacity-95">
        <HeroCanvas />
      </div>

      {/* Soft left gradient so typography stays effortlessly readable on smaller screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/90 via-background/65 to-transparent lg:via-background/35"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between px-6 sm:px-10 lg:px-12">
        <div className="my-auto max-w-2xl py-10 lg:py-16">
          <motion.p
            {...enter(0.04)}
            className="mb-5 text-sm font-medium tracking-[-0.01em] text-accent"
          >
            {site.role} · {site.location}
          </motion.p>

          <motion.h1
            {...enter(0.1)}
            className="font-display text-[clamp(3.25rem,7.8vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.045em] text-foreground"
          >
            <InteractiveName name={site.name} />
          </motion.h1>

          <motion.p
            {...enter(0.18)}
            className="mt-7 max-w-[52ch] font-body text-lg leading-relaxed text-foreground-soft sm:text-xl"
          >
            {site.positioning}
          </motion.p>

          <motion.div
            {...enter(0.26)}
            className="mt-10 flex flex-wrap items-center gap-3.5"
          >
            <Link href="/#work" className="btn-primary">
              View selected work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/#contact" className="btn-secondary">
              Get in touch
            </Link>
          </motion.div>
        </div>

        {/* Quiet Editorial Bottom Strip */}
        <motion.div
          {...enter(0.34)}
          className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6 text-sm text-foreground-muted"
        >
          <span className="inline-flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {site.availability}
          </span>

          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline font-medium text-foreground-soft hover:text-foreground"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
