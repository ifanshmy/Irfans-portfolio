import { disciplines, principles } from "@/content/site";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";

export function DisciplinesSection() {
  return (
    <section
      id="disciplines"
      aria-labelledby="disciplines-heading"
      className="relative bg-light-surface bg-cad-grid-light py-24 text-light-foreground sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid gap-10 border-b border-light-border pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent-deep">
                03 // Capabilities &amp; Stack
              </p>
            </Reveal>
            <h2
              id="disciplines-heading"
              className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.85rem)] font-bold leading-[0.96] tracking-[-0.035em] text-light-foreground"
            >
              <SplitText
                text="From CAD tolerance to production UI"
                by="words"
                accentSuffix="."
                accentClassName="text-accent-deep"
              />
            </h2>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-light-muted">
              A combined mechanical, embedded, and full-stack toolkit shaped by UKM engineering
              coursework, hardware prototyping, and shipped web products.
            </p>
          </Reveal>
        </div>

        {/* 4 Discipline Columns */}
        <div className="mt-14 grid gap-px bg-light-border md:grid-cols-2 lg:grid-cols-4">
          {disciplines.map((d, idx) => (
            <Reveal
              key={d.code}
              delay={idx * 0.06}
              className="flex flex-col justify-between bg-light-surface p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-xs tracking-[0.16em] uppercase text-accent-deep">
                  <span>{d.code}</span>
                  <span>DISCIPLINE</span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.025em] text-light-foreground">
                  {d.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-light-muted">{d.summary}</p>
              </div>

              <div className="mt-8 flex flex-wrap gap-1.5 border-t border-light-border pt-5">
                {d.tools.map((tool) => (
                  <span
                    key={tool}
                    className="bg-light-surface-alt px-2.5 py-1 font-mono text-[11px] text-light-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Approach / Working Principles */}
        <div id="approach" className="mt-24 border-t border-light-border pt-16">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent-deep">
              04 // Working Principles
            </p>
          </Reveal>

          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {principles.map((p, idx) => (
              <Reveal key={p.index} delay={idx * 0.08} className="border-t border-light-border pt-6">
                <span className="font-mono text-xs font-semibold text-accent-deep">{p.index}</span>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.025em] text-light-foreground">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-light-muted">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
