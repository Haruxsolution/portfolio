"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Layers,
  LayoutDashboard,
  Monitor,
  Rocket,
  Sparkles,
  UserSquare2,
  Webhook,
} from "lucide-react";
import { services, type ServiceItem } from "@/data/services";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Reveal } from "@/components/ui/reveal";

const iconMap: Record<ServiceItem["icon"], React.ComponentType<{ className?: string }>> = {
  Building2,
  Rocket,
  UserSquare2,
  Layers,
  Sparkles,
  LayoutDashboard,
  Webhook,
  Monitor,
};

export function ServicesSection() {
  return (
    <section id="services" className="relative border-b border-border/80 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Services"
            title="Digital solutions shaped around real business needs."
            description="From focused websites and landing pages to full-stack web apps, SaaS platforms, dashboards, APIs, and desktop tools."
          />

          <Link
            href="/services"
            className="group inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-border-strong hover:bg-surface-subtle"
          >
            View Detailed Services
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon];
            return (
              <Reveal key={service.id} delay={Math.min(idx * 0.04, 0.24)}>
                <SpotlightCard className="group flex h-full flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-accent transition-colors group-hover:border-accent/50 group-hover:text-cyan">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-subtle">{service.index}</span>
                  </div>

                  <h3 className="mt-5 font-display text-base font-bold tracking-[-0.015em] text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {service.shortSummary}
                  </p>

                  <div className="mt-4 flex items-start gap-2 rounded-lg border border-border/80 bg-background/70 p-2.5 text-[11px] leading-snug text-muted">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan" />
                    <span>{service.benefits[0]}</span>
                  </div>

                  <div className="mt-auto pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {service.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border/80 bg-background/80 px-2 py-0.5 font-mono text-[10px] text-subtle"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/services#${service.id}`}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent transition-colors hover:text-cyan"
                    >
                      Learn More
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
