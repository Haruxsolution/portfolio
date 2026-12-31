import { techCategories, technologies } from "@/data/tech";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function TechnologiesSection() {
  return (
    <section id="technologies" className="relative border-b border-border/80 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technology Stack"
          title="Technologies I work with."
          description="Tools selected based on what fits each project's requirements, maintainability, and scope — without unverified proficiency claims or unnecessary complexity."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {techCategories.map((group, groupIdx) => {
            const items = technologies.filter((tech) => tech.category === group.title);
            return (
              <Reveal key={group.title} delay={groupIdx * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-surface/90 p-6">
                  <div className="border-b border-border/80 pb-4">
                    <h3 className="font-display text-base font-bold tracking-[-0.015em] text-foreground">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {group.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {items.map((tech) => (
                      <div
                        key={tech.name}
                        className="group inline-flex items-center gap-2 rounded-lg border border-border/90 bg-background/80 px-3 py-2 transition-colors hover:border-accent/50"
                      >
                        <span className="font-mono text-[10px] font-semibold text-accent">
                          {tech.code}
                        </span>
                        <span className="text-xs font-medium text-foreground/95">
                          {tech.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
