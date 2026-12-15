import { site, stats } from "@/content/site";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { CornerBrackets } from "@/components/ui/CornerBrackets";

export function AboutStats() {
  return (
    <section
      aria-labelledby="about-heading"
      className="relative border-t border-border-subtle bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent">
                01 // Profile &amp; Telemetry
              </p>
            </Reveal>
            <h2
              id="about-heading"
              className="mt-4 font-display text-[clamp(2.2rem,4.4vw,3.75rem)] font-bold leading-[0.98] tracking-[-0.035em] text-foreground"
            >
              <SplitText text="Built to hold, tested to run" by="words" accentSuffix="." />
            </h2>
          </div>

          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-foreground-soft sm:text-lg">
              {site.subPositioning}
            </p>
          </Reveal>
        </div>

        {/* Stat Plate */}
        <div className="relative mt-16 grid gap-px bg-border-subtle sm:grid-cols-2 lg:grid-cols-4">
          <CornerBrackets className="text-accent/80" size={11} />
          {stats.map((item, idx) => (
            <Reveal
              key={item.label}
              delay={idx * 0.06}
              className="flex flex-col justify-between bg-background p-7 sm:p-8"
            >
              <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-foreground-muted">
                0{idx + 1} {"//"} Metric
              </span>
              <div className="mt-8">
                <p className="font-display text-5xl font-extrabold tracking-[-0.06em] text-foreground sm:text-6xl">
                  <SplitText text={item.value} by="letters" preset="figure" delay={0.05 + idx * 0.05} />
                </p>
                <p className="mt-3 text-sm font-medium text-foreground-soft">{item.label}</p>
                <p className="mt-1 font-mono text-xs text-accent">{item.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
