"use client";

import { useState } from "react";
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
import { ScrollZoom } from "@/components/ScrollZoom";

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

        <div className="geo-list">
          <div
            className="flex gap-0 border-b border-border"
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
                  className={`-mb-px border-b-2 px-3 py-3 text-sm transition first:pl-0 ${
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
  return (
    <ScrollZoom
      from={0.95}
      to={1}
      className="geo-row grid items-center gap-6 lg:grid-cols-12 lg:gap-10"
    >
      <div className="relative aspect-[16/10] overflow-hidden border border-border bg-elevated lg:col-span-7">
        <ProjectVisual
          projectId={project.id}
          title={project.title}
          className="h-full w-full"
        />
        <span className="pointer-events-none absolute left-3 top-3 z-10 border border-border bg-background px-2 py-1 font-mono text-[11px] font-medium tabular-nums text-muted">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="min-w-0 lg:col-span-5">
        <p className="rail-label">{project.category}</p>
        <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-muted">
          {project.summary}
        </p>
        <ul className="geo-cells mt-5">
          {project.tech.map((tech) => (
            <li key={tech} className="geo-cell !min-h-8 !text-xs">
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
    </ScrollZoom>
  );
}
