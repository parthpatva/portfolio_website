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
import { stickerWash } from "@/lib/stickers";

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
      className="site-section"
    >
      <div className="site-shell">
        <SectionHeading
          eyebrow="Work"
          title="Selected projects"
          description="Selected work across FinTech platforms, AI, analytics, and earlier ventures."
          headingId="projects-heading"
        />

        <div
          className="mb-7 flex flex-wrap gap-x-4 gap-y-2"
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
                className={`text-sm transition ${
                  selected
                    ? "font-semibold text-foreground"
                    : "font-medium text-muted hover:text-foreground"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="space-y-10 sm:space-y-12">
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
    <ScrollZoom from={0.98} to={1} className="site-grid items-center">
      <div className="relative col-span-12 aspect-[16/10] overflow-hidden rounded-soft-md border border-border bg-elevated lg:col-span-7">
        <ProjectVisual
          projectId={project.id}
          title={project.title}
          className="h-full w-full"
        />
      </div>

      <div className="col-span-12 min-w-0 lg:col-span-5">
        <span
          className="sticker text-xs"
          style={{ background: stickerWash(index) }}
        >
          {project.category}
        </span>
        <h3 className="font-display mt-1.5 text-[clamp(1.35rem,2.5vw,1.85rem)] font-semibold tracking-tight text-foreground">
          {project.title}
        </h3>
        <p className="mt-2.5 text-base leading-relaxed text-muted">
          {project.summary}
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="text-sm font-medium tracking-tight text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button type="button" onClick={onOpen} className="btn-primary">
            View details
          </button>
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm text-muted hover:text-foreground"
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
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm text-muted hover:text-foreground"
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
