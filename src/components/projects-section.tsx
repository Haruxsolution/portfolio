"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  Info,
  X,
} from "lucide-react";
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { ProjectPreview } from "@/components/project-preview";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

function ProjectQuickModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  React.useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border bg-surface p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-accent/35 bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-cyan">
                    {project.statusLabel}
                  </span>
                  <span className="rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[10px] text-muted">
                    {project.category}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-foreground"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6">
              <ProjectPreview type={project.previewType} />
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-background/75 p-4">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-subtle">
                  Problem Statement
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{project.problem}</p>
              </div>
              <div className="rounded-xl border border-border bg-background/75 p-4">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-subtle">
                  Solution
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{project.solution}</p>
              </div>
            </div>

            <div className="mt-6">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-subtle">
                Key Features
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-muted">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-foreground/85"
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.isDemo ? (
              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-border bg-background-alt/70 p-3.5 text-xs text-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                <span>
                  This is a clearly labeled <strong>sample / demo project</strong>, not client
                  work. Edit <code className="font-mono text-[11px]">src/data/projects.ts</code> to
                  replace it with your actual personal builds, screenshots, and repository links.
                </span>
              </div>
            ) : null}

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground hover:border-border-strong"
                  >
                    Live Demo
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : null}
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground hover:border-border-strong"
                  >
                    GitHub
                    <Code2 className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>

              <Link
                href={`/projects/${project.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent/90"
              >
                Open Full Case Study
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function ProjectsSection({
  featuredOnly = false,
  showFilters = true,
  showHeader = true,
}: {
  featuredOnly?: boolean;
  showFilters?: boolean;
  showHeader?: boolean;
}) {
  const [activeCategory, setActiveCategory] = React.useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = React.useState<ProjectItem | null>(null);

  const visibleProjects = React.useMemo(() => {
    const base = featuredOnly ? projects.filter((project) => project.featured) : projects;
    if (!showFilters || activeCategory === "All") return base;
    return base.filter((project) => project.category === activeCategory);
  }, [activeCategory, featuredOnly, showFilters]);

  return (
    <section
      id="projects"
      className={cn(
        "relative",
        featuredOnly ? "border-b border-border/80 py-24 sm:py-28" : "py-16 sm:py-20"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader ? (
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Featured Projects"
              title="Structured case-study layouts ready for real work."
              description="Because project details are still being added, these showcase cards use clearly labeled sample/demo concepts. Never represented as real client engagements."
            />

            {featuredOnly ? (
              <Link
                href="/projects"
                className="group inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-border-strong hover:bg-surface-subtle"
              >
                View All Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ) : null}
          </div>
        ) : null}

        {showFilters ? (
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className={cn("flex flex-wrap gap-1.5", showHeader ? "mt-10" : "mt-0")}
          >
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "rounded-lg border px-3.5 py-2 text-xs font-medium transition-all",
                    isActive
                      ? "border-accent bg-accent text-white"
                      : "border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="mt-6 flex items-center gap-2 rounded-xl border border-border bg-background-alt/70 px-4 py-2.5 text-xs text-muted">
          <Info className="h-3.5 w-3.5 shrink-0 text-cyan" />
          <span>
            Honest showcase: Items marked{" "}
            <strong className="font-semibold text-foreground">Sample / Demo Project</strong> are
            editable placeholders until your personal projects and verified links are supplied.
          </span>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={Math.min(idx * 0.05, 0.25)}>
              <SpotlightCard className="group flex h-full flex-col p-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="w-full text-left transition-transform duration-300 group-hover:scale-[1.01]"
                  aria-label={`Preview ${project.title}`}
                >
                  <ProjectPreview type={project.previewType} compact />
                </button>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-accent/30 bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-cyan">
                    {project.statusLabel}
                  </span>
                  <span className="font-mono text-[10px] text-subtle">{project.category}</span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold tracking-[-0.015em] text-foreground">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-cyan"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{project.overview}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border/80 bg-background/80 px-2 py-0.5 font-mono text-[10px] text-subtle"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between gap-2 border-t border-border/80 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-semibold text-foreground transition-colors hover:text-cyan"
                  >
                    Quick Preview
                  </button>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent transition-colors hover:text-cyan"
                  >
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {visibleProjects.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-border bg-surface/60 p-10 text-center text-sm text-muted">
            No projects listed in this category yet.
          </div>
        ) : null}
      </div>

      <ProjectQuickModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
