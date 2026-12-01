"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import {
  portfolio,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { GitHubIcon } from "@/components/SocialIcons";

type Filter = "All" | ProjectCategory;

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<Project | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filtered =
    filter === "All"
      ? portfolio.projects
      : portfolio.projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects that moved the needle"
          description="Filter by domain. Open a case study for challenge, architecture, and outcomes."
        />
        <h2 id="projects-heading" className="sr-only">
          Projects
        </h2>

        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Project filters"
        >
          {portfolio.projectFilters.map((item) => {
            const selected = filter === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(item)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  selected
                    ? "border-accent bg-accent/15 text-foreground"
                    : "border-border bg-elevated/40 text-muted hover:text-foreground"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0.01, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-elevated"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-background">
                  <Image
                    src={project.thumbnail}
                    alt=""
                    fill
                    unoptimized
                    className="object-cover object-center transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold text-foreground">
                      {project.title}
                    </h3>
                    <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-muted">
                      {project.category}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-border bg-background/70 px-2 py-1 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-accent"
                    >
                      <GitHubIcon className="size-4" />
                      GitHub
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-accent"
                    >
                      <ExternalLink className="size-4" aria-hidden />
                      Live Demo
                    </a>
                    <button
                      type="button"
                      onClick={() => setActive(project)}
                      className="ml-auto rounded-lg border border-border px-3 py-1.5 text-sm text-foreground transition hover:border-accent/50 hover:text-accent"
                    >
                      Case Study
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <CaseStudyDrawer project={active} onClose={() => setActive(null)} />
    </section>
  );
}

function CaseStudyDrawer({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <div className="fixed inset-0 z-[70] flex justify-end">
          <motion.button
            type="button"
            aria-label="Close case study overlay"
            className="absolute inset-0 bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={prefersReducedMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{
              type: prefersReducedMotion ? "tween" : "spring",
              stiffness: 380,
              damping: 36,
              duration: prefersReducedMotion ? 0 : undefined,
            }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-border bg-elevated shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  Case study
                </p>
                <h3
                  id={titleId}
                  className="mt-2 text-2xl font-semibold text-foreground"
                >
                  {project.title}
                </h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="rounded-lg border border-border p-2 text-muted transition hover:text-foreground"
                aria-label="Close case study"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
              <div>
                <h4 className="text-sm font-semibold text-foreground">
                  Challenge
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.caseStudy.challenge}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground">
                  Architecture / Solution
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.caseStudy.architecture}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground">
                  Key Metrics
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.caseStudy.metrics.map((metric) => (
                    <li
                      key={metric}
                      className="rounded-xl border border-border bg-background/60 px-4 py-3 font-mono text-sm text-foreground"
                    >
                      {metric}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
