import type { Metadata } from "next";
import Link from "next/link";
import {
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
import { siteConfig } from "@/data/site";
import { Navbar } from "@/components/navbar";
import { PageHero } from "@/components/ui/page-hero";
import { FinalCtaSection } from "@/components/final-cta-section";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business website development, landing pages, portfolios, full-stack web applications, SaaS platforms, admin dashboards, API integration, and desktop applications.",
  alternates: {
    canonical: `${siteConfig.domain}/services`,
  },
};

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

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main id="main-content">
        <PageHero
          eyebrow="Services"
          title="Digital development services built around practical business goals."
          description="Every engagement is scoped clearly around what your project actually requires — from modern business websites and landing pages to full-stack applications, APIs, dashboards, and desktop software."
        />

        <section className="border-b border-border/80 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="scroll-mt-24 overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-8"
                >
                  <div className="flex flex-col justify-between gap-6 border-b border-border/80 pb-6 lg:flex-row lg:items-start">
                    <div className="max-w-3xl">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-cyan">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs text-subtle">
                          Service {service.index}
                        </span>
                      </div>
                      <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                        {service.description}
                      </p>
                    </div>

                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent/90"
                    >
                      Request This Service
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </div>

                  <div className="mt-6 grid gap-6 md:grid-cols-3">
                    <div>
                      <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-subtle">
                        Problems It Solves
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {service.problemsSolved.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-muted">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-subtle">
                        Business Benefits
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {service.benefits.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-muted">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-subtle">
                        Typical Deliverables
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-muted">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/80 pt-5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.12em] text-subtle">
                        Relevant Tech:
                      </span>
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[10px] text-foreground/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <span className="text-xs text-subtle">
                      Flexible budget depending on scope
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
