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
          tone={0}
        />

        <div
          className="mb-14 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Project filters"
        >
          {portfolio.projectFilters.map((item, i) => {
            const selected = filter === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(item)}
                className={`rounded-[0.65rem] px-3.5 py-2 text-sm font-semibold transition ${
                  selected
                    ? "text-foreground shadow-soft"
                    : "text-muted hover:text-foreground"
                }`}
                style={
                  selected
                    ? { background: stickerWash(i) }
                    : { background: "transparent" }
                }
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="space-y-16 sm:space-y-20">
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
      from={0.98}
      to={1}
      className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-soft-lg border border-border bg-elevated shadow-soft lg:col-span-7">
        <ProjectVisual
          projectId={project.id}
          title={project.title}
          className="h-full w-full"
        />
      </div>

      <div className="min-w-0 lg:col-span-5">
        <span
          className="sticker text-xs"
          style={{ background: stickerWash(index) }}
        >
          {project.category}
        </span>
        <h3 className="font-display mt-3 text-[clamp(1.5rem,3vw,2.1rem)] font-semibold tracking-tight text-foreground">
          {project.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
          {project.summary}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech, techIndex) => (
            <li
              key={tech}
              className="sticker text-[0.8rem]"
              style={{ background: stickerWash(index + techIndex + 1) }}
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button type="button" onClick={onOpen} className="btn-primary">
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
