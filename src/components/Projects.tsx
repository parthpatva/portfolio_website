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
import { calmTween } from "@/lib/motion";

type Filter = "All" | ProjectCategory;

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<Project | null>(null);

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
          headingId="projects-heading"
        />

        <div
          className="mb-10 flex flex-wrap gap-x-1 gap-y-1 border-b border-border"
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
                className={`-mb-px border-b-2 px-3 py-2.5 text-sm transition ${
                  selected
                    ? "border-foreground font-semibold text-foreground"
                    : "border-transparent font-medium text-muted hover:text-foreground"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="space-y-10 lg:space-y-14">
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
      initial={prefersReducedMotion ? false : { y: 12, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={calmTween(0.4)}
      className="group grid items-stretch gap-6 border-b border-border pb-10 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-10 lg:pb-14"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-soft-md border border-border bg-elevated lg:col-span-7">
        <ProjectVisual
          projectId={project.id}
          title={project.title}
          className="h-full w-full"
        />
        <span className="font-display pointer-events-none absolute left-4 top-3 z-10 text-3xl tracking-tight text-white/30 sm:text-4xl">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex min-w-0 flex-col justify-center lg:col-span-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          {project.category}
        </p>
        <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-muted">
          {project.summary}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button type="button" onClick={onOpen} className="btn-primary h-10">
            View details
          </button>
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm text-muted hover:text-accent"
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
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm text-muted hover:text-accent"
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
