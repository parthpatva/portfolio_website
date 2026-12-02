"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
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
import { appleSpring, appleSpringSnappy, appleTween } from "@/lib/motion";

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
          description="Work across platforms, client products, analytics, and ventures I founded — in portfolio order."
        />
        <h2 id="projects-heading" className="sr-only">
          Projects
        </h2>

        <div
          className="glass-panel mb-14 inline-flex flex-wrap gap-1 rounded-full p-1.5"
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

        <div className="space-y-8 lg:space-y-12">
          <AnimatePresence mode="popLayout">
            {filtered.map(({ project, index }) => (
              <ProjectRow
                key={project.id}
                project={project}
                index={index}
                onOpen={() => setActive(project)}
              />
            ))}
          </AnimatePresence>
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
  const mediaRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ["start end", "end start"],
  });
  const progress = useSpring(scrollYProgress, appleSpring);
  // Zoom parallax: the visual starts zoomed in as the card enters,
  // settles to natural scale mid-viewport, then drifts as it leaves.
  const mediaScale = useTransform(
    progress,
    [0, 0.45, 1],
    prefersReducedMotion ? [1, 1, 1] : [1.16, 1, 1.08],
  );
  const mediaY = useTransform(
    progress,
    [0, 0.45, 1],
    prefersReducedMotion ? ["0%", "0%", "0%"] : ["-4%", "0%", "4%"],
  );

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { y: 28, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={appleTween(0.8)}
      className="apple-card group grid items-stretch gap-6 overflow-hidden rounded-[1.75rem] border border-border bg-elevated/50 p-3 sm:p-4 lg:grid-cols-12 lg:gap-8 lg:p-5"
    >
      <div
        ref={mediaRef}
        className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] lg:col-span-7"
      >
        <motion.div
          style={{ scale: mediaScale, y: mediaY }}
          className="absolute inset-0 origin-center will-change-transform"
        >
          <ProjectVisual
            projectId={project.id}
            title={project.title}
            className="h-full w-full"
          />
        </motion.div>
        <span className="font-display pointer-events-none absolute left-4 top-4 z-10 text-5xl font-semibold tracking-tightest text-white/25 sm:text-6xl">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex min-w-0 flex-col justify-center px-1 py-2 lg:col-span-5 lg:px-2">
        <p className="text-sm font-medium tracking-wide text-accent">
          {project.category}
        </p>
        <h3 className="font-display mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-muted">
          {project.summary}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border bg-background/50 px-3 py-1 text-xs font-medium text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <motion.button
            type="button"
            onClick={onOpen}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            transition={appleSpringSnappy}
            className="inline-flex h-11 items-center rounded-full bg-foreground px-5 text-sm font-semibold text-background"
          >
            Case study
          </motion.button>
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
