import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, GitBranch } from "lucide-react";
import { getProjectBySlug, projects, site } from "@/content/site";
import { ModelViewer } from "@/components/work/ModelViewer";
import { ContactFooter } from "@/components/sections/ContactFooter";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.title} — ${site.name}`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx < 0) notFound();

  const project = projects[idx];
  const nextProject = projects[(idx + 1) % projects.length];
  const { caseStudy } = project;

  return (
    <main className="bg-background text-foreground">
      <article className="mx-auto max-w-[1200px] px-6 pt-32 pb-20 sm:px-10 lg:px-14">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-foreground-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Selected Work
        </Link>

        <header className="mt-10 border-b border-border-subtle pb-12">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent">
            {project.index} {"//"} {project.year} · {project.role}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-foreground">
            {project.title}
            <span className="text-accent">.</span>
          </h1>
          <p className="mt-3 text-lg font-medium text-foreground-soft">{project.subtitle}</p>
          <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-foreground-muted">
            {project.summary}
          </p>

          <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-6 border-t border-border-subtle pt-8">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <dt className="font-mono text-[11px] tracking-[0.14em] uppercase text-foreground-muted">
                  {m.label}
                </dt>
                <dd className="mt-1.5 font-display text-2xl font-bold tracking-[-0.04em] text-foreground sm:text-3xl">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent px-5 py-3 font-mono text-xs font-semibold tracking-[0.14em] uppercase text-background transition-colors hover:bg-accent-bright"
            >
              <GitBranch className="h-4 w-4" aria-hidden="true" />
              View on GitHub
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border-strong px-5 py-3 font-mono text-xs tracking-[0.14em] uppercase text-foreground-soft transition-colors hover:border-accent hover:text-accent"
              >
                Open Live Deployment
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </header>

        {/* Click-to-load interactive 3D inspection model */}
        <ModelViewer kind={project.modelKind} index={project.index} title={project.title} />

        {/* Structured Engineering Case Study Body */}
        <div className="prose-case mx-auto max-w-[74ch]">
          <h2>The problem</h2>
          {caseStudy.problem.map((para, i) => (
            <p key={i}>{para}</p>
          ))}

          <h2>My role</h2>
          {caseStudy.role.map((para, i) => (
            <p key={i}>{para}</p>
          ))}

          <h2>Process &amp; engineering decisions</h2>
          <ul>
            {caseStudy.process.map((step) => (
              <li key={step.title}>
                <strong>{step.title}:</strong> {step.detail}
              </li>
            ))}
          </ul>

          <h2>Result</h2>
          {caseStudy.result.map((para, i) => (
            <p key={i}>{para}</p>
          ))}

          <h2>Specifications</h2>
          <table className="my-8 w-full border-t border-border-subtle text-sm">
            <tbody>
              {caseStudy.specs.map(([key, val]) => (
                <tr key={key} className="border-b border-border-subtle">
                  <th
                    scope="row"
                    className="py-3.5 pr-6 text-left font-mono text-xs tracking-[0.12em] uppercase text-foreground-muted"
                  >
                    {key}
                  </th>
                  <td className="py-3.5 text-foreground-soft">{val}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2>Built with</h2>
          <ul>
            {caseStudy.builtWith.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Next Project Navigation */}
        <nav
          aria-label="Next project"
          className="mt-20 flex flex-col justify-between gap-4 border-t border-border-subtle pt-12 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-accent">
              Next Case Study // {nextProject.index}
            </p>
            <Link
              href={`/work/${nextProject.slug}`}
              className="mt-2 inline-flex items-center gap-3 font-display text-3xl font-bold tracking-[-0.03em] text-foreground transition-colors hover:text-accent sm:text-5xl"
            >
              {nextProject.title}
              <ArrowUpRight className="h-7 w-7 text-accent" aria-hidden="true" />
            </Link>
          </div>
          <span className="font-mono text-xs text-foreground-muted">{nextProject.category}</span>
        </nav>
      </article>

      <ContactFooter />
    </main>
  );
}
