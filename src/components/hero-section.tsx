"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  Globe2,
  Layers,
  Terminal,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type StudioTab = "solutions" | "architecture" | "api";

const studioTabs: Array<{
  id: StudioTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "solutions", label: "Solutions", icon: Layers },
  { id: "architecture", label: "Stack Flow", icon: Cpu },
  { id: "api", label: "API Layer", icon: Terminal },
];

function HeroVisualConsole() {
  const [activeTab, setActiveTab] = React.useState<StudioTab>("solutions");

  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
      <div
        className="pointer-events-none absolute -inset-3 -z-10 rounded-[28px] bg-gradient-to-tr from-accent/20 via-transparent to-cyan/15 blur-2xl"
        aria-hidden="true"
      />

      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-studio-light dark:shadow-studio">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-background-alt/85 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-border-strong/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-border-strong/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-border-strong/40" />
            <span className="ml-2 font-mono text-[11px] text-subtle">arulraj.dev</span>
          </div>

          <div
            role="tablist"
            aria-label="Preview developer workflow"
            className="flex items-center gap-1 rounded-lg border border-border bg-background/80 p-0.5"
          >
            {studioTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors",
                    isActive
                      ? "bg-accent text-white"
                      : "text-subtle hover:text-foreground"
                  )}
                >
                  <Icon className="h-3 w-3" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-h-[340px] p-5 sm:p-6">
          <AnimatePresence mode="wait">
            {activeTab === "solutions" ? (
              <motion.div
                key="solutions"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                      Digital Solutions Overview
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-foreground">
                      Business Requirements → Working Software
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-cyan">
                    End-to-End
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { label: "Web & UI", value: "Responsive", sub: "Mobile-first" },
                    { label: "Backend", value: "Structured", sub: "APIs & data" },
                    { label: "Delivery", value: "Clear", sub: "Step by step" },
                  ].map((card) => (
                    <div
                      key={card.label}
                      className="rounded-xl border border-border bg-background/80 p-3"
                    >
                      <p className="font-mono text-[10px] text-subtle">{card.label}</p>
                      <p className="mt-1 text-sm font-semibold text-foreground">{card.value}</p>
                      <p className="mt-0.5 text-[11px] text-muted">{card.sub}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-border bg-background/75 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle">
                      Core Build Focus
                    </span>
                    <span className="font-mono text-[10px] text-cyan">India · Global</span>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { name: "Business Websites & Landing Pages", pct: "w-[92%]", tag: "Presence" },
                      { name: "Full-Stack Web Apps & SaaS", pct: "w-[85%]", tag: "Product" },
                      { name: "Admin Dashboards & APIs", pct: "w-[80%]", tag: "Operations" },
                      { name: "Desktop Utilities & Automation", pct: "w-[72%]", tag: "Workflows" },
                    ].map((row) => (
                      <div key={row.name} className="space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-medium text-foreground/95">{row.name}</span>
                          <span className="font-mono text-[10px] text-subtle">{row.tag}</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
                          <div
                            className={cn(
                              "h-full rounded-full bg-gradient-to-r from-accent to-cyan",
                              row.pct
                            )}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : null}

            {activeTab === "architecture" ? (
              <motion.div
                key="architecture"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                    Application Layers
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-foreground">
                    Practical, Maintainable Architecture
                  </p>
                </div>

                {[
                  {
                    layer: "01 · Frontend",
                    desc: "Responsive interfaces built for clarity and usability.",
                    stack: "Next.js · React · TS · Tailwind",
                  },
                  {
                    layer: "02 · Backend & APIs",
                    desc: "Validation, business logic, and third-party integrations.",
                    stack: "Python · FastAPI · Django · Node.js",
                  },
                  {
                    layer: "03 · Data Layer",
                    desc: "Relational SQL and document databases shaped to workflows.",
                    stack: "PostgreSQL · MySQL · MongoDB",
                  },
                  {
                    layer: "04 · Cloud & Delivery",
                    desc: "Version control, cloud services, and production deployment.",
                    stack: "Git · GitHub · Supabase · AWS",
                  },
                ].map((node) => (
                  <div
                    key={node.layer}
                    className="flex flex-col gap-1 rounded-xl border border-border bg-background/80 p-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <span className="font-mono text-[11px] font-semibold text-cyan">
                        {node.layer}
                      </span>
                      <p className="mt-0.5 text-xs text-muted">{node.desc}</p>
                    </div>
                    <p className="shrink-0 font-mono text-[10px] text-foreground/80 sm:text-right">
                      {node.stack}
                    </p>
                  </div>
                ))}
              </motion.div>
            ) : null}

            {activeTab === "api" ? (
              <motion.div
                key="api"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                      Developer Structure
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-foreground">
                      project.config.ts
                    </p>
                  </div>
                  <Code2 className="h-4 w-4 text-cyan" />
                </div>

                <div className="overflow-x-auto rounded-xl border border-border bg-background p-4 font-mono text-[12px] leading-relaxed">
                  <pre className="text-muted">
                    <code>
                      <span className="text-subtle">{"// How ARULRAJ.DEV approaches builds"}</span>
                      {"\n"}
                      <span className="text-accent">export const</span>{" "}
                      <span className="text-foreground">approach</span> = {"{\n"}
                      {"  "}focus: <span className="text-cyan">&quot;Business outcomes&quot;</span>,
                      {"\n"}
                      {"  "}markets: [
                      <span className="text-emerald">&quot;US&quot;</span>,{" "}
                      <span className="text-emerald">&quot;UK&quot;</span>,{" "}
                      <span className="text-emerald">&quot;CA&quot;</span>,{" "}
                      <span className="text-emerald">&quot;AU&quot;</span>,{" "}
                      <span className="text-emerald">&quot;EU&quot;</span>,{" "}
                      <span className="text-emerald">&quot;IN&quot;</span>],
                      {"\n"}
                      {"  "}engagements: [
                      <span className="text-cyan">&quot;Short-term&quot;</span>,{" "}
                      <span className="text-cyan">&quot;Long-term&quot;</span>],
                      {"\n"}
                      {"  "}pricing: <span className="text-cyan">&quot;Flexible by scope&quot;</span>,
                      {"\n"}
                      {"};"}
                    </code>
                  </pre>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="flex items-center gap-2 rounded-lg border border-border bg-background/80 px-3 py-2 text-muted">
                    <Check className="h-3.5 w-3.5 text-emerald" />
                    Honest, clear scoping
                  </div>
                  <div className="flex items-center gap-2 rounded-lg border border-border bg-background/80 px-3 py-2 text-muted">
                    <Check className="h-3.5 w-3.5 text-emerald" />
                    Clean, maintainable code
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between border-t border-border bg-background-alt/70 px-5 py-2.5 font-mono text-[10px] text-subtle">
          <span className="flex items-center gap-1.5">
            <Globe2 className="h-3 w-3 text-cyan" />
            Remote collaboration worldwide
          </span>
          <span>Click tabs to explore</span>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border/80 pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-20 bg-grid-pattern bg-grid grid-mask"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-radial-fade"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-muted backdrop-blur-sm"
            >
              <span className="h-2 w-2 rounded-full bg-cyan" aria-hidden="true" />
              <span className="text-foreground">{siteConfig.availability.label}</span>
              <span className="hidden text-subtle sm:inline">·</span>
              <span className="hidden text-subtle sm:inline">Digital Solutions Developer</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.55rem] text-balance"
            >
              Building Digital Solutions for{" "}
              <span className="bg-gradient-to-r from-accent to-cyan bg-clip-text text-transparent">
                Ambitious Ideas.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {siteConfig.heroSupporting}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent/90"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/projects"
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-border-strong hover:bg-surface-subtle"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 border-t border-border/80 pt-6"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                {siteConfig.positioningLine}
              </p>
              <p className="mt-2 text-xs text-muted">
                Serving startups, small businesses &amp; entrepreneurs across US, UK, Canada,
                Australia, Europe &amp; India.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <HeroVisualConsole />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
