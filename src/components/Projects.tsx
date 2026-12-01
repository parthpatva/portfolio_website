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
        <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6">
          <motion.button
            type="button"
            aria-label="Close project details overlay"
            className="absolute inset-0 bg-black/60 backdrop-blur-[8px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28 }}
            onClick={onClose}
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={
              prefersReducedMotion
                ? false
                : { y: 40, opacity: 0, scale: 0.96 }
            }
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { y: 28, opacity: 0, scale: 0.97 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 380, damping: 34, mass: 0.85 }
            }
            className="relative z-10 flex max-h-[92svh] w-full max-w-xl flex-col overflow-hidden rounded-t-[1.75rem] border border-border bg-elevated shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:rounded-[1.75rem]"
          >
            <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-black/30">
              <Image
                src={project.thumbnail}
                alt=""
                fill
                unoptimized
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 36rem"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-elevated via-elevated/20 to-transparent" />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md hover:bg-black/60"
                aria-label="Close project details"
              >
                <X className="size-4" />
              </button>
              <div className="absolute inset-x-0 top-2.5 flex justify-center sm:hidden">
                <span className="h-1 w-10 rounded-full bg-white/35" />
              </div>
            </div>

            <div className="flex items-start justify-between gap-4 px-6 pb-2 pt-5 sm:px-8">
              <div className="min-w-0">
                <p className="text-sm font-medium text-accent">
                  {project.category}
                </p>
                <h3
                  id={titleId}
                  className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-foreground sm:text-[1.75rem]"
                >
                  {project.title}
                </h3>
              </div>
            </div>

            <div className="sheet-scroll flex-1 space-y-7 overflow-y-auto px-6 py-5 sm:px-8 sm:pb-8">
              <section>
                <h4 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Challenge
                </h4>
                <p className="mt-2.5 text-[15px] leading-relaxed text-foreground/90">
                  {project.caseStudy.challenge}
                </p>
              </section>

              <section>
                <h4 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Approach
                </h4>
                <p className="mt-2.5 text-[15px] leading-relaxed text-foreground/90">
                  {project.caseStudy.architecture}
                </p>
              </section>

              <section>
                <h4 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Stack
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full bg-foreground/[0.06] px-3.5 py-1.5 text-xs font-medium text-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h4 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.caseStudy.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-2xl bg-foreground/[0.04] px-4 py-3.5 text-[15px] leading-relaxed text-foreground"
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
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-background"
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
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold text-foreground hover:border-accent/40 hover:text-accent"
                    >
                      <ExternalLink className="size-4" aria-hidden />
                      Live
                    </a>
                  ) : null}
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
