import { achievementsList, experienceList } from "@/content/site";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border-subtle bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <div className="max-w-2xl pb-14">
          <p className="text-sm font-medium text-accent">Experience</p>
          <h2
            id="experience-heading"
            className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.035em] text-foreground"
          >
            Background &amp; milestones
          </h2>
        </div>

        <div className="grid gap-16 lg:grid-cols-12">
          {/* Left: Experience & Education */}
          <div className="lg:col-span-7">
            <h3 className="border-b border-border-strong pb-3 text-sm font-semibold tracking-[-0.01em] text-foreground">
              Education &amp; Roles
            </h3>
            <div className="divide-y divide-border-subtle">
              {experienceList.map((item) => (
                <div
                  key={item.title}
                  className="grid gap-2 py-7 transition-colors sm:grid-cols-12 sm:gap-6"
                >
                  <p className="text-sm font-medium text-foreground-muted sm:col-span-4">
                    {item.period}
                  </p>
                  <div className="sm:col-span-8">
                    <h4 className="font-display text-lg font-semibold tracking-[-0.02em] text-foreground">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-sm font-medium text-accent">{item.organization}</p>
                    <p className="mt-2.5 font-body text-sm leading-relaxed text-foreground-muted">
                      {item.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Achievements */}
          <div className="lg:col-span-5">
            <h3 className="border-b border-border-strong pb-3 text-sm font-semibold tracking-[-0.01em] text-foreground">
              Achievements
            </h3>
            <div className="divide-y divide-border-subtle">
              {achievementsList.map((item) => (
                <div key={item.title} className="py-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="font-display text-base font-semibold tracking-[-0.015em] text-foreground">
                      {item.title}
                    </h4>
                    <span className="shrink-0 text-xs font-medium text-accent">{item.year}</span>
                  </div>
                  <p className="mt-2 font-body text-sm leading-relaxed text-foreground-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
