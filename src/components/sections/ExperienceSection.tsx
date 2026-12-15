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
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Sticky Left Editorial Header */}
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <Reveal>
              <p className="text-sm font-medium text-accent-bright">Experience</p>
            </Reveal>
            <h2
              id="experience-heading"
              className="mt-3 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.038em] text-dark-foreground"
            >
              <SplitText
                text="Background & honours"
                by="words"
                accentSuffix="."
                accentClassName="text-accent-bright"
              />
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[34ch] font-body text-sm leading-relaxed text-dark-muted">
                Academic foundation at UKM, hands-on IoT research, national robotics fabrication,
                and international engineering competitions across Malaysia, Indonesia, and Korea.
              </p>
            </Reveal>
          </div>

          {/* Right Scrolling Timeline: Education & Roles + Competitions & Achievements */}
          <div className="space-y-16 lg:col-span-8">
            <div>
              <h3 className="border-b border-dark-border pb-3 text-sm font-semibold tracking-[-0.01em] text-dark-foreground">
                Education &amp; Experience
              </h3>
              <div className="divide-y divide-dark-border">
                {experienceList.map((item, idx) => (
                  <Reveal key={item.title} delay={idx * 0.04}>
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

            <div>
              <h3 className="border-b border-dark-border pb-3 text-sm font-semibold tracking-[-0.01em] text-dark-foreground">
                Competitions &amp; Achievements
              </h3>
              <div className="divide-y divide-dark-border">
                {achievementsList.map((item, idx) => (
                  <Reveal key={item.title} delay={idx * 0.04}>
                    <div className="py-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="rounded-full bg-accent-bright/15 px-2.5 py-0.5 text-[11px] font-semibold text-accent-bright">
                            {item.badge}
                          </span>
                          <h4 className="font-display text-base font-semibold tracking-[-0.015em] text-dark-foreground">
                            {item.title}
                          </h4>
                        </div>
                        <span className="shrink-0 text-xs font-medium text-dark-muted">
                          {item.year}
                        </span>
                      </div>
                      <p className="mt-2.5 font-body text-sm leading-relaxed text-dark-muted">
                        {item.detail}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
