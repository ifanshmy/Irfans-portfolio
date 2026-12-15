"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { projects } from "@/content/site";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { ProjectSchematic } from "@/components/work/ProjectSchematic";

export function WorkShowcase() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative border-t border-border-subtle bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-border-subtle pb-10 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent">
                02 // Selected Engineering Work
              </p>
            </Reveal>
            <h2
              id="work-heading"
              className="mt-4 font-display text-[clamp(2.2rem,4.6vw,4rem)] font-bold leading-[0.96] tracking-[-0.035em] text-foreground"
            >
              <SplitText text="Shipped from GitHub" by="words" accentSuffix="." />
            </h2>
          </div>

          <Reveal delay={0.1}>
            <p className="max-w-[40ch] text-sm leading-relaxed text-foreground-muted">
              Each project opens a full engineering case study with architecture decisions,
              specifications, and an interactive 3D inspection model.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col gap-24 lg:gap-32">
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
                {/* Visual Schematic Plate */}
                <div className={`lg:col-span-7 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                  <Parallax travel={26}>
                    <Link
                      href={`/work/${project.slug}`}
                      className="group block focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      <div className="transition-transform duration-500 ease-[var(--ease-plate)] group-hover:scale-[1.015]">
                        <ProjectSchematic
                          kind={project.modelKind}
                          index={project.index}
                          title={project.title}
                        />
                      </div>
                    </Link>
                  </Parallax>
                </div>

                {/* Editorial Spec Column */}
                <div className={`lg:col-span-5 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                  <Reveal>
                    <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase text-foreground-muted">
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

                    <p className="mt-4 text-base leading-relaxed text-foreground-soft">
                      {project.summary}
                    </p>

                    {/* Headline Metrics */}
                    <dl className="mt-7 grid grid-cols-3 gap-4 border-y border-border-subtle py-4">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <dt className="font-mono text-[10px] tracking-[0.14em] uppercase text-foreground-muted">
                            {metric.label}
                          </dt>
                          <dd className="mt-1 font-display text-xl font-bold tracking-[-0.03em] text-foreground">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    {/* Tags */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-border-subtle bg-surface px-2.5 py-1 font-mono text-[11px] text-foreground-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-7 flex flex-wrap items-center gap-5">
                      <Link
                        href={`/work/${project.slug}`}
                        className="group inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] uppercase text-accent transition-colors hover:text-accent-bright"
                      >
                        Read Case Study
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] uppercase text-foreground-muted transition-colors hover:text-foreground"
                      >
                        <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                        Source
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs tracking-[0.12em] uppercase text-foreground-muted transition-colors hover:text-foreground"
                        >
                          Live Demo ↗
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
