"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Compass, Layers, MapPin, SlidersHorizontal } from "lucide-react";
import { site } from "@/content/site";
import { HeroCanvas } from "./HeroCanvas";
import type { HeroModelMode } from "./HeroScene";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { spring } from "@/components/motion/presets";
import { ChamferButton } from "@/components/ui/ChamferButton";
import { CornerBrackets } from "@/components/ui/CornerBrackets";

const MODES: { id: HeroModelMode; label: string; code: string }[] = [
  { id: "assembled", label: "Assembled", code: "01" },
  { id: "exploded", label: "Exploded", code: "02" },
  { id: "wireframe", label: "Wireframe", code: "03" },
];

export function Hero() {
  const [mode, setMode] = useState<HeroModelMode>("assembled");
  const [sceneReady, setSceneReady] = useState(false);
  const reduce = useReducedMotion();

  const handleReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  // Safety timeout so the loader veil always lifts even on slow/software WebGL
  useEffect(() => {
    const timer = window.setTimeout(() => setSceneReady(true), 1400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      aria-label="Introduction"
      className="relative min-h-[100svh] w-full overflow-hidden bg-background pt-24 pb-12 sm:pt-28 lg:pt-32 flex flex-col justify-between"
    >
      {/* Interactive Three.js WebGL backdrop + procedural 3D gyroscope */}
      <HeroCanvas mode={mode} onReady={handleReady} />

      {/* Subtle directional legibility veil so left-column copy stays crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/92 via-background/72 to-background/45 lg:via-background/48 lg:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent"
      />

      {/* Honest prewarm loader veil */}
      <AnimatePresence>
        {!sceneReady && !reduce && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={spring.veil}
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-background"
          >
            <div className="flex flex-col items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-foreground-muted">
              <span className="text-accent">{site.monogram} {"//"} 3D CAD KERNEL</span>
              <span className="h-px w-32 bg-border-subtle overflow-hidden">
                <motion.span
                  className="block h-full bg-accent"
                  initial={{ scaleX: 0.15, originX: 0 }}
                  animate={{ scaleX: 0.85 }}
                  transition={{ duration: 0.9, ease: [0.2, 0, 0, 1] }}
                />
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-6 sm:px-10 lg:px-14">
        {/* Top Meta Strip */}
        <Reveal delay={0.05} className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle/80 pb-5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.14em] uppercase text-foreground-muted">
            <span className="inline-flex items-center gap-2 text-foreground-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {site.role}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
              {site.location}
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <Compass className="h-3 w-3 text-accent" aria-hidden="true" />
              {site.coordinates}
            </span>
          </div>

          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] tracking-[0.14em] uppercase text-foreground-muted transition-colors duration-150 hover:text-accent"
          >
            github.com/ifanshmy
          </a>
        </Reveal>

        {/* Centre Display Masthead */}
        <div className="my-auto py-10 lg:py-16">
          <div className="max-w-2xl">
            <Reveal delay={0.1}>
              <p className="mb-4 font-mono text-xs tracking-[0.2em] uppercase text-accent">
                UKM Mechanical &amp; Manufacturing · Software Systems
              </p>
            </Reveal>

            <h1 className="font-display text-[clamp(3.15rem,7.2vw,6.25rem)] font-extrabold leading-[0.94] tracking-[-0.04em] text-foreground">
              <SplitText text={site.name} by="words" delay={0.12} accentSuffix="." />
            </h1>

            <Reveal delay={0.28}>
              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-foreground-soft sm:text-lg">
                {site.positioning}
              </p>
            </Reveal>

            {/* Primary CTAs — visible without scrolling */}
            <Reveal delay={0.38} className="mt-9 flex flex-wrap items-center gap-4">
              <ChamferButton href="/#work" variant="primary">
                Selected Work
              </ChamferButton>
              <ChamferButton href="/#contact" variant="ghost">
                Start a Conversation
              </ChamferButton>
            </Reveal>
          </div>
        </div>

        {/* Bottom HUD Row: Info Panel + Interactive 3D CAD Mode Controls */}
        <div className="grid gap-4 pt-4 md:grid-cols-12 md:items-end">
          {/* Bracket-cornered status plate */}
          <Reveal delay={0.45} className="relative bg-surface/75 p-4 backdrop-blur-sm md:col-span-6 lg:col-span-5">
            <CornerBrackets className="text-accent/70" size={9} />
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-accent">
                  Current Focus
                </p>
                <p className="mt-1.5 text-sm leading-snug text-foreground-soft">
                  {site.availability}
                </p>
              </div>
              <Layers className="h-4 w-4 shrink-0 text-foreground-muted" aria-hidden="true" />
            </div>
          </Reveal>

          {/* Interactive 3D Assembly Controller */}
          <Reveal delay={0.5} className="md:col-span-6 lg:col-span-5 lg:col-start-8">
            <div className="relative bg-surface/80 p-3.5 backdrop-blur-sm">
              <CornerBrackets className="text-border-strong" size={9} />
              <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase text-foreground-muted">
                <span className="inline-flex items-center gap-1.5">
                  <SlidersHorizontal className="h-3 w-3 text-accent" aria-hidden="true" />
                  3D Assembly Inspector
                </span>
                <span>Move pointer to tilt</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="3D model view mode">
                {MODES.map((m) => {
                  const active = mode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMode(m.id)}
                      aria-pressed={active}
                      className={`px-2.5 py-2 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors duration-150 cursor-pointer ${
                        active
                          ? "bg-accent text-background font-semibold"
                          : "bg-surface-elevated/80 text-foreground-muted hover:text-foreground"
                      }`}
                    >
                      <span className="mr-1.5 opacity-60">{m.code}</span>
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
