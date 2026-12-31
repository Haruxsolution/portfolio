import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
}

export function PageHero({ eyebrow, title, description, className }: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-border/80 pt-32 pb-16 sm:pt-36 sm:pb-20",
        className
      )}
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
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
            {eyebrow}
          </div>
          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl text-balance">
            {title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{description}</p>
        </div>
      </div>
    </section>
  );
}
