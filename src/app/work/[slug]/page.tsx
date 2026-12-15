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
    <main id="main-content" className="bg-background text-foreground">
      <article className="mx-auto max-w-[1040px] px-6 pt-32 pb-20 sm:px-10 lg:px-12">
        <Link
          href="/#work"
          className="link-underline text-sm font-medium text-foreground-muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to selected work
        </Link>

        <header className="mt-10 border-b border-border-subtle pb-12">
          <p className="text-sm font-medium text-accent">
            {project.category} · {project.year} · {project.role}
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.4rem,5.2vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.04em] text-foreground">
            {project.title}
          </h1>
          <p className="mt-3 text-lg font-medium text-foreground-soft">{project.subtitle}</p>
          <p className="mt-4 max-w-[64ch] font-body text-base leading-relaxed text-foreground-muted">
            {project.summary}
          </p>

          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-6 border-t border-border-subtle pt-8">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <dt className="text-xs font-medium text-foreground-muted">{m.label}</dt>
                <dd className="mt-1 font-display text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <GitBranch className="h-4 w-4" aria-hidden="true" />
              View on GitHub
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Open live site
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </header>

        <ModelViewer kind={project.modelKind} title={project.title} />

        <div className="prose-case mx-auto max-w-[70ch]">
          <h2>The problem</h2>
          {caseStudy.problem.map((para, i) => (
            <p key={i}>{para}</p>
          ))}

          <h2>My role</h2>
          {caseStudy.role.map((para, i) => (
            <p key={i}>{para}</p>
          ))}

          <h2>Process &amp; decisions</h2>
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
                    className="py-3.5 pr-6 text-left text-xs font-semibold text-foreground-muted"
                  >
                    {key}
                  </th>
                  <td className="py-3.5 font-body text-foreground-soft">{val}</td>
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

        <nav
          aria-label="Next project"
          className="mt-20 flex flex-col justify-between gap-4 border-t border-border-subtle pt-12 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-sm font-medium text-accent">Next project</p>
            <Link
              href={`/work/${nextProject.slug}`}
              className="mt-2 inline-flex items-center gap-2 font-display text-3xl font-bold tracking-[-0.03em] text-foreground transition-colors hover:text-accent sm:text-4xl"
            >
              {nextProject.title}
              <ArrowUpRight className="h-6 w-6 text-accent" aria-hidden="true" />
            </Link>
          </div>
          <span className="text-sm text-foreground-muted">{nextProject.category}</span>
        </nav>
      </article>

      <ContactFooter />
    </main>
  );
}
