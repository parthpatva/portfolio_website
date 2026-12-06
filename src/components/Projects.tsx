"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
import { stickerDot, stickerWash } from "@/lib/stickers";
import { calmTween, instantTween } from "@/lib/motion";

type Filter = "All" | ProjectCategory;

const PREVIEW_COUNT = 3;

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<Project | null>(null);
  const [showAll, setShowAll] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const filtered = portfolio.projects
    .map((project, index) => ({ project, index }))
    .filter(
      ({ project }) => filter === "All" || project.category === filter,
    );

  const visible = showAll ? filtered : filtered.slice(0, PREVIEW_COUNT);
  const hiddenCount = Math.max(0, filtered.length - PREVIEW_COUNT);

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
          tone={5}
        />

        <div
          className="mb-6 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Project filters"
        >
          {portfolio.projectFilters.map((item, i) => {
            const selected = filter === item;
            const ink = stickerDot(i);
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setFilter(item);
                  setShowAll(false);
                }}
                className="rounded-full px-3.5 py-1.5 text-[length:var(--text-sm)] font-semibold transition"
                style={
                  selected
                    ? {
                        background: stickerWash(i),
                        color: ink,
                        boxShadow: `inset 0 0 0 1.5px color-mix(in oklab, ${ink} 35%, transparent)`,
                      }
                    : {
                        background: "transparent",
                        color: "var(--muted)",
                        boxShadow: "inset 0 0 0 1px var(--border)",
                      }
                }
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="space-y-8 sm:space-y-10">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map(({ project, index }) => (
              <motion.div
                key={project.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={prefersReducedMotion ? instantTween : calmTween(0.2)}
              >
                <ProjectRow
                  project={project}
                  index={index}
                  onOpen={() => setActive(project)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {hiddenCount > 0 && !showAll ? (
          <button
            type="button"
            className="link-quiet mt-5"
            onClick={() => setShowAll(true)}
          >
            Show {hiddenCount} more project{hiddenCount === 1 ? "" : "s"}
          </button>
        ) : null}
        {showAll && filtered.length > PREVIEW_COUNT ? (
          <button
            type="button"
            className="link-quiet mt-5"
            onClick={() => setShowAll(false)}
          >
            Show fewer
          </button>
        ) : null}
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
          className="inline-flex items-center rounded-md px-2.5 py-1 text-[0.7rem] font-bold tracking-[0.12em] uppercase"
          style={{
            background: stickerWash(index),
            color: stickerDot(index),
            boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${stickerDot(index)} 20%, transparent)`,
          }}
        >
          {project.category}
        </span>
        <h3 className="font-display mt-2.5 text-[length:var(--text-2xl)] font-semibold tracking-tight text-foreground sm:text-[1.85rem]">
          {project.title}
        </h3>
        <p className="mt-2.5 text-[length:var(--text-md)] leading-relaxed text-foreground/70">
          {project.summary}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" onClick={onOpen} className="btn-primary">
            View details
          </button>
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-[length:var(--text-sm)] text-muted hover:text-foreground"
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
              className="inline-flex items-center gap-1.5 px-2 py-2 text-[length:var(--text-sm)] text-muted hover:text-foreground"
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
