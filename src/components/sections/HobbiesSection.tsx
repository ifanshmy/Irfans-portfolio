import { Camera, Film, Layers, Sparkles } from "lucide-react";
import { hobbiesList } from "@/content/site";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";

const icons = [Camera, Film, Layers, Sparkles];

export function HobbiesSection() {
  return (
    <section
      id="hobbies"
      aria-labelledby="hobbies-heading"
      className="bg-background py-24 text-foreground sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col justify-between gap-6 pb-14 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="text-sm font-medium text-accent">Hobbies</p>
            </Reveal>
            <h2
              id="hobbies-heading"
              className="mt-3 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.038em] text-foreground"
            >
              <SplitText text="Away from the desk" by="words" accentSuffix="." />
            </h2>
          </div>

          <Reveal delay={0.1}>
            <p className="max-w-[42ch] font-body text-base leading-relaxed text-foreground-muted">
              When I step away from code and CAD, I carry a camera, travel, edit visual stories,
              and print physical prototypes.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {hobbiesList.map((hobby, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <Reveal key={hobby.title} delay={idx * 0.06} className="h-full">
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-surface-elevated p-7 transition-transform duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-border-strong">
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-tint text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-background">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-6 font-display text-lg font-semibold tracking-[-0.02em] text-foreground">
                      {hobby.title}
                    </h3>
                    <p className="mt-2.5 font-body text-sm leading-relaxed text-foreground-muted">
                      {hobby.summary}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-border-subtle pt-4 text-xs font-medium text-foreground-soft">
                    {hobby.tools}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
