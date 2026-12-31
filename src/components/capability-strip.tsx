import { Cloud, Code2, Layers, Sparkles, Webhook } from "lucide-react";
import { siteConfig } from "@/data/site";

const icons = [Code2, Layers, Sparkles, Webhook, Cloud];

export function CapabilityStrip() {
  return (
    <section
      aria-label="Core technical capabilities"
      className="border-b border-border/80 bg-background-alt/65"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {siteConfig.capabilityStrip.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={item.label}
                className="flex items-start gap-3 rounded-xl border border-border/80 bg-surface/75 px-4 py-3.5"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-cyan">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-foreground">{item.label}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-subtle">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
