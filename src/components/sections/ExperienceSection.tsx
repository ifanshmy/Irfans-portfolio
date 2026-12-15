import { achievementsList, experienceList } from "@/content/site";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-dark-surface py-24 text-dark-foreground sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <div className="max-w-2xl pb-16">
          <Reveal>
            <p className="text-sm font-medium text-accent-bright">Experience</p>
          </Reveal>
          <h2
            id="experience-heading"
            className="mt-3 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.038em] text-dark-foreground"
          >
            <SplitText
              text="Background & milestones"
              by="words"
              accentSuffix="."
              accentClassName="text-accent-bright"
            />
          </h2>
        </div>

        <div className="grid gap-16 lg:grid-cols-12">
          {/* Left: Experience & Education */}
          <div className="lg:col-span-7">
            <h3 className="border-b border-dark-border pb-3 text-sm font-semibold tracking-[-0.01em] text-dark-foreground">
              Education &amp; Roles
            </h3>
            <div className="divide-y divide-dark-border">
              {experienceList.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="grid gap-2 py-7 sm:grid-cols-12 sm:gap-6">
                    <p className="text-sm font-medium text-dark-muted sm:col-span-4">
                      {item.period}
                    </p>
                    <div className="sm:col-span-8">
                      <h4 className="font-display text-lg font-semibold tracking-[-0.02em] text-dark-foreground">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-sm font-medium text-accent-bright">
                        {item.organization}
                      </p>
                      <p className="mt-2.5 font-body text-sm leading-relaxed text-dark-muted">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: Achievements */}
          <div className="lg:col-span-5">
            <h3 className="border-b border-dark-border pb-3 text-sm font-semibold tracking-[-0.01em] text-dark-foreground">
              Achievements
            </h3>
            <div className="divide-y divide-dark-border">
              {achievementsList.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="py-6">
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="font-display text-base font-semibold tracking-[-0.015em] text-dark-foreground">
                        {item.title}
                      </h4>
                      <span className="shrink-0 text-xs font-medium text-accent-bright">
                        {item.year}
                      </span>
                    </div>
                    <p className="mt-2 font-body text-sm leading-relaxed text-dark-muted">
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
