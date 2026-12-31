import {
  Cpu,
  FileCode2,
  Handshake,
  MessageSquare,
  ScanEye,
  Smartphone,
  Target,
  Wrench,
} from "lucide-react";
import { whyWorkWithMe, type TrustPillar } from "@/data/trust";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const iconMap: Record<TrustPillar["icon"], React.ComponentType<{ className?: string }>> = {
  Target,
  Cpu,
  FileCode2,
  Smartphone,
  MessageSquare,
  Wrench,
  ScanEye,
  Handshake,
};

export function WhyWorkSection() {
  return (
    <section className="relative border-b border-border/80 bg-background-alt/55 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Work With Me"
          title="Practical engineering grounded in clarity and business goals."
          description="You collaborate directly with the developer building your solution — keeping scope transparent, communication straightforward, and architecture maintainable."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyWorkWithMe.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <Reveal key={item.id} delay={Math.min(idx * 0.04, 0.24)}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-surface/90 p-5 transition-colors hover:border-border-strong">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-accent">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold tracking-[-0.01em] text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
