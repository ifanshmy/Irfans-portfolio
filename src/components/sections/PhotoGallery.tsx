"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { assetPath, photoFrames, type PhotoFrameItem } from "@/content/site";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const toneBackgrounds: Record<PhotoFrameItem["tone"], string> = {
  warm: "radial-gradient(circle at 30% 25%, rgba(176,116,73,0.28), rgba(26,28,33,0.96) 68%)",
  stone: "radial-gradient(circle at 72% 30%, rgba(185,179,168,0.22), rgba(24,26,31,0.98) 70%)",
  slate: "radial-gradient(circle at 65% 70%, rgba(120,132,148,0.22), rgba(22,24,29,0.98) 70%)",
  sand: "radial-gradient(circle at 28% 68%, rgba(196,156,118,0.22), rgba(26,28,33,0.98) 70%)",
};

function PhotoFrameCard({
  frame,
  className = "",
}: {
  frame: PhotoFrameItem;
  className?: string;
}) {
  const aspectClass =
    frame.aspect === "portrait"
      ? "aspect-[4/5]"
      : frame.aspect === "wide"
        ? "aspect-[21/9]"
        : "aspect-[16/11]";

  return (
    <div
      className={`photo-frame group relative overflow-hidden rounded-2xl border border-dark-border bg-dark-card ${aspectClass} ${className}`}
    >
      {frame.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={assetPath(frame.src)}
          alt={frame.alt}
          loading="lazy"
          className="photo-frame-inner h-full w-full object-cover object-top"
        />
      ) : (
        <div
          aria-label={frame.alt}
          role="img"
          className="photo-frame-inner relative flex h-full w-full items-center justify-center"
          style={{ background: toneBackgrounds[frame.tone] }}
        >
          <div className="pointer-events-none relative flex h-20 w-20 items-center justify-center rounded-full border border-dark-foreground/15 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-110">
            <div className="h-9 w-9 rounded-full border border-accent-bright/45" />
            <span className="absolute h-px w-4 bg-dark-foreground/25" />
            <span className="absolute h-4 w-px bg-dark-foreground/25" />
          </div>
        </div>
      )}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-4 rounded-full bg-dark-surface/80 px-3 py-1 text-xs font-medium text-dark-foreground opacity-90 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
      >
        {frame.tag}
      </span>
    </div>
  );
}

export function PhotoGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const railWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        // Scroll-craft horizontal rail pan driven by vertical mouse wheel
        gsap.fromTo(
          "[data-scroll-rail]",
          { xPercent: 4 },
          {
            xPercent: -24,
            ease: "none",
            scrollTrigger: {
              trigger: railWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );

        // Staggered editorial column parallax underneath
        gsap.fromTo(
          "[data-parallax-col='slow']",
          { y: 20 },
          {
            y: -20,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-editorial-grid]",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          "[data-parallax-col='fast']",
          { y: 40 },
          {
            y: -40,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-editorial-grid]",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  const railFrames = photoFrames.slice(0, 4);
  const [f5, f6, f7, f8] = photoFrames.slice(4, 8);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className="overflow-x-clip bg-dark-surface py-24 text-dark-foreground sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col justify-between gap-6 pb-14 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="text-sm font-medium text-accent-bright">Through the Lens</p>
            </Reveal>
            <h2
              id="gallery-heading"
              className="mt-3 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.038em] text-dark-foreground"
            >
              <SplitText
                text="Frames & visual studies"
                by="words"
                accentSuffix="."
                accentClassName="text-accent-bright"
              />
            </h2>
          </div>

          <Reveal delay={0.1}>
            <p className="max-w-[40ch] font-body text-base leading-relaxed text-dark-muted">
              A scroll-driven filmstrip and editorial gallery ready for photography, international
              competitions, and hardware builds.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Scroll-Craft Horizontal Filmstrip Rail (pans horizontally as you scroll vertically) */}
      <div ref={railWrapRef} className="overflow-hidden py-4">
        <div
          data-scroll-rail
          className="mx-auto flex w-max gap-5 px-6 sm:gap-6 sm:px-10 lg:px-12"
        >
          {railFrames.map((frame) => (
            <div key={frame.id} className="w-[270px] shrink-0 sm:w-[340px] lg:w-[390px]">
              <PhotoFrameCard frame={{ ...frame, aspect: "landscape" }} />
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Staggered Gallery Below */}
      <div
        data-editorial-grid
        className="mx-auto mt-14 max-w-[1280px] px-6 sm:px-10 lg:px-12"
      >
        <div className="grid gap-6 md:grid-cols-12 md:gap-8">
          <div data-parallax-col="slow" className="flex flex-col gap-6 md:col-span-5 md:gap-8">
            <PhotoFrameCard frame={f6} />
          </div>

          <div
            data-parallax-col="fast"
            className="flex flex-col gap-6 md:col-span-7 md:mt-10 md:gap-8"
          >
            <PhotoFrameCard frame={f5} />
            <PhotoFrameCard frame={f7} />
          </div>
        </div>

        <div className="mt-8 md:mt-12">
          <PhotoFrameCard frame={f8} />
        </div>
      </div>
    </section>
  );
}
