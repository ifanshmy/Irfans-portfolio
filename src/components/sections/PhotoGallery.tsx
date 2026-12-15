"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { photoFrames, type PhotoFrameItem } from "@/content/site";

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
          src={frame.src}
          alt={frame.alt}
          loading="lazy"
          className="photo-frame-inner h-full w-full object-cover"
        />
      ) : (
        <div
          aria-label={frame.alt}
          role="img"
          className="photo-frame-inner relative flex h-full w-full items-center justify-center"
          style={{ background: toneBackgrounds[frame.tone] }}
        >
          {/* Minimalist viewfinder aperture geometry */}
          <div className="pointer-events-none relative flex h-24 w-24 items-center justify-center rounded-full border border-dark-foreground/15 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-110">
            <div className="h-10 w-10 rounded-full border border-accent-bright/45" />
            <span className="absolute h-px w-5 bg-dark-foreground/25" />
            <span className="absolute h-5 w-px bg-dark-foreground/25" />
          </div>
        </div>
      )}

      {/* Subtle corner glass pill visible on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-4 rounded-full bg-dark-surface/75 px-3 py-1 text-xs font-medium text-dark-foreground opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
      >
        {frame.tag}
      </span>
    </div>
  );
}

export function PhotoGallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-parallax-col='slow']",
          { y: 24 },
          {
            y: -24,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          "[data-parallax-col='fast']",
          { y: 44 },
          {
            y: -44,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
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

  const [f1, f2, f3, f4, f5] = photoFrames;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className="bg-dark-surface py-24 text-dark-foreground sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col justify-between gap-6 pb-16 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-accent-bright">Through the Lens</p>
            <h2
              id="gallery-heading"
              className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.035em] text-dark-foreground"
            >
              Frames &amp; visual studies
            </h2>
          </div>

          <p className="max-w-[40ch] font-body text-base leading-relaxed text-dark-muted">
            A curated gallery prepared for photography, travel moments, and hardware builds.
          </p>
        </div>

        {/* Two-column editorial staggered frame layout with smooth scroll parallax */}
        <div className="grid gap-6 md:grid-cols-12 md:gap-8">
          <div data-parallax-col="slow" className="flex flex-col gap-6 md:col-span-5 md:gap-8">
            <PhotoFrameCard frame={f1} />
            <PhotoFrameCard frame={f3} />
          </div>

          <div
            data-parallax-col="fast"
            className="flex flex-col gap-6 md:col-span-7 md:mt-14 md:gap-8"
          >
            <PhotoFrameCard frame={f2} />
            <PhotoFrameCard frame={f4} />
          </div>
        </div>

        {/* Full-width editorial panorama frame */}
        <div className="mt-8 md:mt-12">
          <PhotoFrameCard frame={f5} />
        </div>
      </div>
    </section>
  );
}
