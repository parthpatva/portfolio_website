"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import {
  portfolio,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectVisual } from "@/components/ProjectVisual";
import { GitHubIcon } from "@/components/SocialIcons";
import { appleSpringSnappy, appleTween } from "@/lib/motion";

type Filter = "All" | ProjectCategory;

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<Project | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filtered = portfolio.projects
    .map((project, index) => ({ project, index }))
    .filter(
      ({ project }) => filter === "All" || project.category === filter,
    );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="site-section border-t border-border"
    >
      <div className="site-shell">
        <SectionHeading
          eyebrow="Work"
          title="Selected projects"
          description="Selected work across FinTech platforms, AI, analytics, and earlier ventures."
        />
        <h2 id="projects-heading" className="sr-only">
          Projects
        </h2>

        <div
          className="mb-12 inline-flex flex-wrap gap-1 rounded-full border border-border bg-elevated p-1.5"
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
                className="relative rounded-full px-4 py-2 text-sm"
              >
                {selected ? (
                  <motion.span
                    layoutId={
                      prefersReducedMotion ? undefined : "project-filter"
                    }
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={appleSpringSnappy}
                  />
                ) : null}
                <span
                  className={`relative z-10 ${
                    selected
                      ? "text-white"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {item}
                </span>
              </button>
            );
          })}
        </div>

        <div className="space-y-6 lg:space-y-8">
          {filtered.map(({ project, index }) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={index}
              onOpen={() => setActive(project)}
            />
          ))}
        </div>
      </div>

      <CaseStudyDrawer project={active} onClose={() => setActive(null)} />
    </section>
  );
}

function ProjectRow({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { y: 16, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={appleTween(0.45)}
      className="group grid items-stretch gap-5 overflow-hidden rounded-[1.5rem] border border-border bg-elevated p-3 sm:p-4 lg:grid-cols-12 lg:gap-7 lg:p-5"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1.25rem] lg:col-span-7">
        <ProjectVisual
          projectId={project.id}
          title={project.title}
          className="h-full w-full"
        />
        <span className="font-display pointer-events-none absolute left-4 top-4 z-10 text-5xl font-semibold tracking-tightest text-white/25 sm:text-6xl">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex min-w-0 flex-col justify-center px-1 py-1 lg:col-span-5 lg:px-2">
        <p className="text-sm font-medium tracking-wide text-accent">
          {project.category}
        </p>
        <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-muted">
          {project.summary}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex h-10 items-center rounded-full bg-foreground px-5 text-sm font-semibold text-background hover:opacity-90"
          >
            View details
          </button>
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-muted hover:text-accent"
            >
              <GitHubIcon className="size-4" />
              GitHub
            </a>
          ) : null}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-muted hover:text-accent"
            >
              <ExternalLink className="size-4" aria-hidden />
              Live
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
