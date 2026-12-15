"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { HeroCanvas } from "./HeroCanvas";
import type { HeroModelMode } from "./HeroScene";
import { InteractiveName } from "@/components/motion/InteractiveName";
import { spring } from "@/components/motion/presets";

const MODES: { id: HeroModelMode; label: string }[] = [
  { id: "assembled", label: "Orbit" },
  { id: "exploded", label: "Explode" },
  { id: "wireframe", label: "Wireframe" },
];

export function Hero() {
  const [mode, setMode] = useState<HeroModelMode>("assembled");
  const [sceneReady, setSceneReady] = useState(false);
  const reduce = useReducedMotion();

  const handleReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setSceneReady(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  const enter = (delay: number) => ({
    initial: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { ...spring.reveal, delay },
  });

  return (
    <section
      aria-label="Introduction"
      data-enter
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-dark-surface pt-28 pb-10 text-dark-foreground sm:pt-32 sm:pb-12"
    >
      {/* Restored 3D Orbital Planet + GLSL Contour Shader */}
      <HeroCanvas mode={mode} onReady={handleReady} />

      {/* Subtle directional legibility veil so left typography stays crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-dark-surface/92 via-dark-surface/62 to-dark-surface/15 lg:via-dark-surface/40 lg:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-dark-surface to-transparent"
      />

      {/* Honest prewarm veil */}
      <AnimatePresence>
        {!sceneReady && !reduce && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={spring.veil}
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-dark-surface"
          >
            <div className="flex flex-col items-center gap-3 text-xs font-medium tracking-[0.16em] uppercase text-dark-muted">
              <span>{site.name}</span>
              <span className="h-px w-28 overflow-hidden bg-dark-border">
                <motion.span
                  className="block h-full bg-accent-bright"
                  initial={{ scaleX: 0.15, originX: 0 }}
                  animate={{ scaleX: 0.85 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between px-6 sm:px-10 lg:px-12">
        <div className="my-auto max-w-xl py-10 lg:py-16">
          <motion.p
            {...enter(0.05)}
            className="mb-5 text-sm font-medium tracking-[-0.01em] text-accent-bright"
          >
            {site.role} · {site.location}
          </motion.p>

          <motion.h1
            {...enter(0.12)}
            className="font-display text-[clamp(3.25rem,7.8vw,6.4rem)] font-bold leading-[0.94] tracking-[-0.045em] text-dark-foreground"
          >
            <InteractiveName
              name={site.name}
              baseColor="var(--dark-foreground)"
              accentColor="var(--accent-bright)"
              accentSuffix="."
            />
          </motion.h1>

          <motion.p
            {...enter(0.22)}
            className="mt-7 max-w-[48ch] font-body text-lg leading-relaxed text-dark-foreground/80 sm:text-xl"
          >
            {site.positioning}
          </motion.p>

          <motion.div
            {...enter(0.3)}
            className="mt-10 flex flex-wrap items-center gap-3.5"
          >
            <Link
              href="/#work"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-dark-foreground px-6 py-3.5 text-sm font-medium text-dark-surface transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-bright hover:text-dark-surface active:scale-[0.985]"
            >
              View selected work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-dark-foreground/25 px-6 py-3.5 text-sm font-medium text-dark-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-dark-foreground/60 hover:bg-dark-foreground/10 active:scale-[0.985]"
            >
              Get in touch
            </Link>
          </motion.div>
        </div>

        {/* Quiet Bottom Bar: Availability + Minimalist 3D Mode Switcher */}
        <motion.div
          {...enter(0.38)}
          className="flex flex-wrap items-center justify-between gap-4 border-t border-dark-border/80 pt-6"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-dark-muted">
            <span className="inline-flex items-center gap-2.5 text-dark-foreground/85">
              <span className="h-2 w-2 rounded-full bg-accent-bright" aria-hidden="true" />
              {site.availability}
            </span>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline hidden font-medium text-dark-muted hover:text-dark-foreground sm:inline-flex"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Minimalist pill switcher for the 3D planet */}
          <div
            role="group"
            aria-label="3D planet view mode"
            className="inline-flex items-center gap-1 rounded-full border border-dark-border bg-dark-card/75 p-1 backdrop-blur-md"
          >
            {MODES.map((m) => {
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  aria-pressed={active}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                    active
                      ? "bg-accent-bright text-dark-surface"
                      : "text-dark-muted hover:text-dark-foreground"
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
