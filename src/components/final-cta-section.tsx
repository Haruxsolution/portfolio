import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-grid-pattern bg-grid grid-mask opacity-70"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-16 text-center shadow-studio-light dark:shadow-studio sm:px-12 sm:py-20">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-accent/15 to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/85 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
              Start a conversation
            </span>

            <h2 className="mt-6 font-display text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-5xl text-balance">
              Have an Idea? Let&apos;s Turn It Into Reality.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              Whether you&apos;re starting a business, launching a product, or improving an
              existing digital platform, let&apos;s discuss your requirements.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent/90 sm:w-auto"
              >
                Discuss Your Project
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/projects"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-background px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-border-strong hover:bg-surface-subtle sm:w-auto"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
