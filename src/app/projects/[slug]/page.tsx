import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  Info,
  Layers,
} from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ProjectPreview } from "@/components/project-preview";
import { FinalCtaSection } from "@/components/final-cta-section";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.overview,
    alternates: {
      canonical: `${siteConfig.domain}/projects/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main id="main-content" className="pt-28">
        <article className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all projects
          </Link>

          <header className="mt-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-accent/35 bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium text-cyan">
                {project.statusLabel}
              </span>
              <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-muted">
                {project.category}
              </span>
              <span className="font-mono text-xs text-subtle">#{project.index}</span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-5xl text-balance">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
              {project.overview}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent/90"
                >
                  Live Website
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-border-strong/70 bg-surface px-4 py-2.5 text-xs font-medium text-muted">
                  Live URL not supplied yet
                </span>
              )}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-foreground hover:border-border-strong"
                >
                  GitHub Repository
                  <Code2 className="h-4 w-4" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-border-strong/70 bg-surface px-4 py-2.5 text-xs font-medium text-muted">
                  GitHub URL not supplied yet
                </span>
              )}

              <Link
                href={`/contact?service=${encodeURIComponent(project.category)}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-4 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-cyan"
              >
                Discuss a similar project
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </header>

          {project.isDemo ? (
            <div className="mt-8 flex items-start gap-2.5 rounded-xl border border-border bg-background-alt/80 p-4 text-xs text-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
              <span>
                This case-study template displays a <strong>sample / demo project</strong>, not
                client work. No results, metrics, or client names are fabricated. Update{" "}
                <code className="rounded bg-background px-1 py-0.5 font-mono text-[11px]">
                  src/data/projects.ts
                </code>{" "}
                to publish real builds, screenshots, and verified outcomes.
              </span>
            </div>
          ) : null}

          <div className="mt-8 rounded-2xl border border-border bg-surface p-4 sm:p-6">
            <ProjectPreview type={project.previewType} />
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <section className="rounded-2xl border border-border bg-surface p-6">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-subtle">
                01 · Problem Statement
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{project.problem}</p>
            </section>
            <section className="rounded-2xl border border-border bg-surface p-6">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-subtle">
                02 · Solution
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{project.solution}</p>
            </section>
          </div>

          <section className="mt-6 rounded-2xl border border-border bg-surface p-6">
            <h2 className="font-display text-lg font-bold text-foreground">Key Challenges</h2>
            <ul className="mt-4 space-y-2.5">
              {project.challenges.map((challenge) => (
                <li key={challenge} className="flex items-start gap-2.5 text-sm text-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6 rounded-2xl border border-border bg-surface p-6">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-cyan" />
              <h2 className="font-display text-lg font-bold text-foreground">
                Implementation &amp; Technology Stack
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{project.implementation}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-border bg-background px-3 py-1 font-mono text-xs text-foreground/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <section className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-display text-lg font-bold text-foreground">Features</h2>
              <ul className="mt-4 space-y-2.5">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-muted">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-display text-lg font-bold text-foreground">Deliverables</h2>
              <ul className="mt-4 space-y-2.5">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-muted">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {project.results && project.results.length > 0 ? (
            <section className="mt-6 rounded-2xl border border-emerald/30 bg-emerald/10 p-6">
              <h2 className="font-display text-lg font-bold text-foreground">
                Verified Outcomes
              </h2>
              <ul className="mt-3 space-y-2">
                {project.results.map((result) => (
                  <li key={result} className="flex items-start gap-2 text-sm text-foreground/90">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {project.screenshots && project.screenshots.length > 0 ? (
            <section className="mt-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-foreground">Screenshots</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.screenshots.map((shot) => (
                  <figure
                    key={shot.src}
                    className="overflow-hidden rounded-2xl border border-border bg-surface"
                  >
                    <div className="relative aspect-video">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    {shot.caption ? (
                      <figcaption className="p-3 text-xs text-muted">{shot.caption}</figcaption>
                    ) : null}
                  </figure>
                ))}
              </div>
            </section>
          ) : null}

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-background-alt/80 p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                Next Project
              </p>
              <p className="mt-1 font-display text-lg font-bold text-foreground">
                {nextProject.title}
              </p>
            </div>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent/90"
            >
              View Next
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </article>

        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
