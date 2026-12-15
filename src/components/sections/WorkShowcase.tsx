"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/site";
import { ProjectSchematic } from "@/components/work/ProjectSchematic";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";

export function WorkShowcase() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="bg-background py-24 text-foreground sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-border-subtle pb-12 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="text-sm font-medium text-accent">Selected Work</p>
            </Reveal>
            <h2
              id="work-heading"
              className="mt-3 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.038em] text-foreground"
            >
              <SplitText text="Engineering & software builds" by="words" accentSuffix="." />
            </h2>
          </div>

          <Reveal delay={0.1}>
            <p className="max-w-[40ch] font-body text-base leading-relaxed text-foreground-muted">
              Projects shipped from GitHub — each with a full case study and interactive 3D
              inspection model.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col gap-20 lg:gap-28">
          {projects.map((project, idx) => {
            const isEven = idx % 2 === 1;
            const dimmed = hoveredSlug !== null && hoveredSlug !== project.slug;

            return (
              <article
                key={project.slug}
                onMouseEnter={() => setHoveredSlug(project.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                className={`grid gap-8 transition-opacity duration-300 lg:grid-cols-12 lg:items-center lg:gap-12 ${
                  dimmed ? "opacity-35" : "opacity-100"
                }`}
              >
                <div className={`lg:col-span-7 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                  <Parallax travel={22}>
                    <Link
                      href={`/work/${project.slug}`}
                      className="photo-frame group block rounded-2xl focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      <ProjectSchematic kind={project.modelKind} title={project.title} />
                    </Link>
                  </Parallax>
                </div>

                <div className={`lg:col-span-5 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                  <Reveal>
                    <div className="flex items-center gap-3 text-xs font-medium text-foreground-muted">
                      <span className="text-accent">{project.index}</span>
                      <span>·</span>
                      <span>{project.category}</span>
                      <span>·</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
                      <Link
                        href={`/work/${project.slug}`}
                        className="transition-colors duration-150 hover:text-accent"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-accent">{project.subtitle}</p>

                    <p className="mt-4 font-body text-base leading-relaxed text-foreground-muted">
                      {project.summary}
                    </p>

                    <dl className="mt-7 grid grid-cols-3 gap-4 border-y border-border-subtle py-4">
                      {project.metrics.map((m) => (
                        <div key={m.label}>
                          <dt className="text-xs text-foreground-muted">{m.label}</dt>
                          <dd className="mt-1 font-display text-xl font-bold tracking-[-0.03em] text-foreground">
                            {m.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-6 flex flex-wrap items-center gap-6">
                      <Link
                        href={`/work/${project.slug}`}
                        className="link-underline shrink-0 whitespace-nowrap text-sm font-semibold text-foreground hover:text-accent"
                      >
                        Read case study
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline text-sm font-medium text-foreground-muted hover:text-foreground"
                      >
                        GitHub
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline text-sm font-medium text-foreground-muted hover:text-foreground"
                        >
                          Live site
                        </a>
                      )}
                    </div>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
