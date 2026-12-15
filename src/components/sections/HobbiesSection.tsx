import { Camera, Film, Layers, Sparkles } from "lucide-react";
import { hobbiesList } from "@/content/site";

const icons = [Camera, Film, Layers, Sparkles];

export function HobbiesSection() {
  return (
    <section
      id="hobbies"
      aria-labelledby="hobbies-heading"
      className="border-t border-border-subtle bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col justify-between gap-6 pb-14 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-accent">Hobbies</p>
            <h2
              id="hobbies-heading"
              className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.035em] text-foreground"
            >
              Away from the desk
            </h2>
          </div>

          <p className="max-w-[42ch] font-body text-base leading-relaxed text-foreground-muted">
            When I step away from code and CAD, I carry a camera, travel, edit visual stories, and
            print physical prototypes.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {hobbiesList.map((hobby, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={hobby.title}
                className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface-elevated p-7 transition-transform duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-border-strong"
              >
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
