import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/site";
import { ProjectSchematic } from "@/components/work/ProjectSchematic";

export function WorkShowcase() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-t border-border-subtle bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col justify-between gap-6 pb-14 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-accent">Selected Work</p>
            <h2
              id="work-heading"
              className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.035em] text-foreground"
            >
              Engineering &amp; software builds
            </h2>
          </div>

          <p className="max-w-[40ch] font-body text-base leading-relaxed text-foreground-muted">
            Projects shipped from my GitHub — each with a full case study and interactive 3D
            inspection model.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:gap-12">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="photo-frame group flex flex-col justify-between rounded-3xl border border-border-subtle bg-surface-elevated p-5 transition-transform duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 sm:p-6"
            >
              <div>
                <Link
                  href={`/work/${project.slug}`}
                  className="block focus-visible:outline-2 focus-visible:outline-accent rounded-2xl"
                >
                  <ProjectSchematic kind={project.modelKind} title={project.title} />
                </Link>

                <div className="mt-6 flex items-center justify-between gap-4 text-xs font-medium text-foreground-muted">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-foreground">
                  <Link
                    href={`/work/${project.slug}`}
                    className="transition-colors duration-150 group-hover:text-accent"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-2.5 font-body text-sm leading-relaxed text-foreground-muted">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-border-subtle pt-4">
                <div className="flex flex-wrap gap-3 text-xs font-medium text-foreground-soft">
                  {project.metrics.slice(0, 2).map((m) => (
                    <span key={m.label}>
                      {m.value} <span className="text-foreground-muted">{m.label}</span>
                    </span>
                  ))}
                </div>

                <Link
                  href={`/work/${project.slug}`}
                  className="link-underline shrink-0 whitespace-nowrap text-sm font-medium text-foreground hover:text-accent"
                >
                  Read study
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
