"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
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
          eyebrow="Selected work"
          title="Projects that actually shipped."
          description="Major builds across trade finance, banking, founding, and analytics — stack lives with each piece."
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
    prefersReducedMotion ? [1, 1, 1] : [1.08, 1, 1.02],
  );
  const mediaY = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [24, -24],
  );

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { y: 36, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={appleTween(0.85)}
      className="group grid items-stretch gap-6 overflow-hidden rounded-[2rem] border border-border bg-elevated/40 p-4 sm:p-5 lg:grid-cols-12 lg:gap-8 lg:p-6"
    >
      <div
        ref={mediaRef}
        className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-black/20 lg:col-span-7"
      >
        <motion.div
          style={{ scale: mediaScale, y: mediaY }}
          className="absolute inset-0 origin-center will-change-transform"
        >
          <Image
            src={project.thumbnail}
            alt=""
            fill
            unoptimized
            className="object-cover object-center transition duration-700 ease-apple group-hover:brightness-110"
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/35 via-transparent to-accent/10" />
        <span className="font-display absolute left-4 top-4 text-5xl font-semibold tracking-tightest text-white/25 sm:text-6xl">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex min-w-0 flex-col justify-center px-1 py-2 lg:col-span-5 lg:px-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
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
              className="rounded-full border border-border bg-background/50 px-3 py-1 font-mono text-[11px] tracking-wide text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <motion.button
            type="button"
            onClick={onOpen}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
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
        <div className="fixed inset-0 z-[70] flex justify-end">
          <motion.button
            type="button"
            aria-label="Close project details overlay"
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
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
            initial={prefersReducedMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 320, damping: 34, mass: 0.9 }
            }
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-border bg-elevated/95 backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Details
                </p>
                <h3
                  id={titleId}
                  className="font-display mt-2 text-2xl font-semibold tracking-tight text-foreground"
                >
                  {project.title}
                </h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="rounded-full border border-border p-2.5 text-muted hover:text-foreground"
                aria-label="Close project details"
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
                  Approach
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.caseStudy.architecture}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground">Stack</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground">
                  Highlights
                </h4>
                <ul className="mt-3 space-y-3">
                  {project.caseStudy.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-apple-sm border border-border bg-background/40 px-4 py-3 text-sm leading-relaxed text-foreground"
                    >
                      {item}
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
