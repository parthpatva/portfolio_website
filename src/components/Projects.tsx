"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import {
  portfolio,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectVisual } from "@/components/ProjectVisual";
import { GitHubIcon } from "@/components/SocialIcons";
import { appleSpring, appleSpringSnappy, appleTween } from "@/lib/motion";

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
      className="site-section relative overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-[120px]"
      />
      <div className="site-shell relative">
        <SectionHeading
          eyebrow="Work"
          title="Selected projects"
          description="Major builds across trade finance, banking, founding, and analytics."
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
            {filtered.map((project, index) => (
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
  const mediaScale = useTransform(
    progress,
    [0, 0.45, 1],
    prefersReducedMotion ? [1, 1, 1] : [1.05, 1, 1.01],
  );

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { y: 28, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={appleTween(0.8)}
      className="group grid items-stretch gap-6 overflow-hidden rounded-[2rem] border border-border bg-elevated/40 p-4 sm:p-5 lg:grid-cols-12 lg:gap-8 lg:p-6"
    >
      <div
        ref={mediaRef}
        className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] lg:col-span-7"
      >
        <motion.div
          style={{ scale: mediaScale }}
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
            Read details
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
        <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6">
          <motion.button
            type="button"
            aria-label="Close project details overlay"
            className="absolute inset-0 bg-black/60 backdrop-blur-[8px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            onClick={onClose}
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={prefersReducedMotion ? false : { y: 36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { y: 24, opacity: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 420, damping: 38, mass: 0.8 }
            }
            className="relative z-10 flex max-h-[90svh] w-full max-w-lg flex-col overflow-hidden rounded-t-[1.5rem] border border-border bg-elevated shadow-[0_24px_80px_rgba(0,0,0,0.4)] sm:rounded-[1.5rem]"
          >
            <div className="relative aspect-[16/10] shrink-0 overflow-hidden border-b border-border">
              <ProjectVisual
                projectId={project.id}
                title={project.title}
                variant="sheet"
                className="h-full w-full"
              />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md hover:bg-black/65"
                aria-label="Close project details"
              >
                <X className="size-4" />
              </button>
              <div className="absolute inset-x-0 top-2 flex justify-center sm:hidden">
                <span className="h-1 w-9 rounded-full bg-white/30" />
              </div>
            </div>

            <div className="sheet-scroll flex-1 overflow-y-auto px-6 py-5 sm:px-7 sm:py-6">
              <p className="text-sm font-medium text-accent">
                {project.category}
              </p>
              <h3
                id={titleId}
                className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-foreground"
              >
                {project.title}
              </h3>

              <div className="mt-6 space-y-6">
                <section>
                  <h4 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                    Challenge
                  </h4>
                  <p className="mt-2 text-[15px] leading-relaxed text-foreground">
                    {project.caseStudy.challenge}
                  </p>
                </section>

                <section>
                  <h4 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                    Approach
                  </h4>
                  <p className="mt-2 text-[15px] leading-relaxed text-foreground">
                    {project.caseStudy.architecture}
                  </p>
                </section>

                <section>
                  <h4 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                    Stack
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full bg-foreground/[0.06] px-3 py-1.5 text-xs font-medium text-foreground"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h4 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                    Highlights
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {project.caseStudy.highlights.map((item) => (
                      <li
                        key={item}
                        className="rounded-xl border border-border bg-background/50 px-3.5 py-3 text-[15px] leading-relaxed text-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>

                {(project.githubUrl || project.liveUrl) && (
                  <div className="flex flex-wrap gap-3 border-t border-border pt-5">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-4 text-sm font-semibold text-background"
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
                        className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold text-foreground hover:text-accent"
                      >
                        <ExternalLink className="size-4" aria-hidden />
                        Live
                      </a>
                    ) : null}
                  </div>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
