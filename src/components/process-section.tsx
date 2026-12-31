"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ClipboardList,
  Code2,
  Compass,
  LifeBuoy,
  PenTool,
  Rocket,
} from "lucide-react";
import { processSteps, type ProcessStep } from "@/data/process";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const iconMap: Record<ProcessStep["icon"], React.ComponentType<{ className?: string }>> = {
  Compass,
  ClipboardList,
  PenTool,
  Code2,
  CheckCircle2,
  Rocket,
  LifeBuoy,
};

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const current = processSteps[activeIndex];
  const ActiveIcon = iconMap[current.icon];

  return (
    <section id="process" className="relative border-b border-border/80 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Development Process"
          title="Seven clear steps from discovery to ongoing support."
          description="A structured workflow keeps expectations aligned, decisions transparent, and every stage focused on building dependable software."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="grid gap-2 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-1">
            {processSteps.map((step, idx) => {
              const Icon = iconMap[step.icon];
              const isActive = idx === activeIndex;

              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={cn(
                    "group flex items-start gap-4 rounded-xl border p-4 text-left transition-all",
                    isActive
                      ? "border-accent/60 bg-surface shadow-sm"
                      : "border-border/85 bg-surface/50 hover:border-border-strong hover:bg-surface"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors",
                      isActive
                        ? "border-accent/45 bg-accent-soft text-cyan"
                        : "border-border bg-background text-muted group-hover:text-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-foreground sm:text-base">
                        {step.title}
                      </h3>
                      <span
                        className={cn(
                          "font-mono text-xs",
                          isActive ? "text-cyan" : "text-subtle"
                        )}
                      >
                        {step.step}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted sm:text-sm">{step.summary}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.step}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium text-cyan">
                      Step {current.step} / 07
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-cyan">
                      <ActiveIcon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.02em] text-foreground">
                    {current.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-foreground/90">
                    {current.summary}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {current.description}
                  </p>

                  <div className="mt-6 border-t border-border pt-5">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-subtle">
                      Key Outputs
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {current.deliverables.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground/90"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="flex items-center justify-between font-mono text-[10px] text-subtle">
                      <span>Process Flow</span>
                      <span>
                        {activeIndex + 1} of {processSteps.length}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-accent to-cyan transition-all duration-300"
                        style={{
                          width: `${((activeIndex + 1) / processSteps.length) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
