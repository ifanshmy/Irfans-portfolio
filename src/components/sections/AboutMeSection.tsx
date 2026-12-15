"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Download } from "lucide-react";
import { aboutMe, assetPath, site } from "@/content/site";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function AboutMeSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-about-portrait]",
          { scale: 1.08, y: 24 },
          {
            scale: 1,
            y: -18,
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
          "[data-about-subframe]",
          { y: 36 },
          {
            y: -20,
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

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="bg-background py-24 text-foreground sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Real Resume Portrait + Companion Photo Frames */}
          <div className="lg:col-span-5">
            <div className="photo-frame relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border-subtle bg-surface">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-about-portrait
                src={assetPath(site.portrait)}
                alt={site.fullName}
                className="photo-frame-inner h-full w-full object-cover object-top"
              />
            </div>

            {/* Two companion photo frames ready for workshop / competition photos */}
            <div data-about-subframe className="mt-5 grid grid-cols-2 gap-4">
              {aboutMe.secondaryFrames.map((frame) => (
                <div
                  key={frame.id}
                  role="img"
                  aria-label={frame.alt}
                  className="photo-frame group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border-subtle bg-surface"
                >
                  <div
                    className="photo-frame-inner flex h-full w-full items-center justify-center"
                    style={{
                      background:
                        frame.tone === "warm"
                          ? "radial-gradient(circle at 30% 25%, rgba(150,97,59,0.22), #eae6de 75%)"
                          : "radial-gradient(circle at 70% 70%, rgba(43,46,53,0.14), #eeece6 75%)",
                    }}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/15 transition-transform duration-500 group-hover:scale-110">
                      <div className="h-5 w-5 rounded-full border border-accent/50" />
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-background/85 px-2.5 py-0.5 text-[11px] font-medium text-foreground-soft backdrop-blur-xs"
                  >
                    {frame.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Resume-grounded Bio, Key Figures, Skills & CV Download */}
          <div className="lg:col-span-7 lg:pl-4">
            <Reveal>
              <p className="text-sm font-medium text-accent">{aboutMe.eyebrow}</p>
            </Reveal>

            <h2
              id="about-heading"
              className="mt-3 font-display text-[clamp(2.1rem,4.2vw,3.45rem)] font-bold leading-[1.03] tracking-[-0.038em] text-foreground"
            >
              <SplitText text={aboutMe.heading} by="words" accentSuffix="." />
            </h2>

            <div className="mt-7 space-y-4 font-body text-base leading-relaxed text-foreground-soft sm:text-[1.05rem]">
              {aboutMe.paragraphs.map((p, idx) => (
                <Reveal key={idx} delay={0.05 * idx}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>

            {/* Academic & Internship Snapshot */}
            <dl className="mt-9 grid grid-cols-2 gap-6 border-y border-border-subtle py-6 sm:grid-cols-4">
              {aboutMe.highlights.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-medium text-foreground-muted">{item.label}</dt>
                  <dd className="mt-1.5 font-display text-lg font-bold tracking-[-0.025em] text-foreground">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Core Technical Toolkit */}
            <div className="mt-7">
              <p className="text-xs font-semibold tracking-[0.04em] uppercase text-foreground-muted">
                Core Toolkit
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {aboutMe.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border-subtle bg-surface-elevated px-3.5 py-1.5 text-xs font-medium text-foreground-soft"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Resume Download CTA */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={assetPath(site.cv)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume (PDF)
              </a>
              <a href="#contact" className="btn-secondary">
                Connect with me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
