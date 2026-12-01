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
      className="scroll-mt-24 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects shaped from real builds"
          description="Derived from founding, platform, and analytics work — no invented case-study metrics."
        />
        <h2 id="projects-heading" className="sr-only">
          Projects
        </h2>

        <div
          className="mb-12 flex flex-wrap gap-x-6 gap-y-2 border-b border-border pb-3"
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
                className={`relative pb-3 text-sm transition ${
                  selected
                    ? "text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item}
                {selected ? (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : "project-filter"}
                    className="absolute inset-x-0 -bottom-px h-px bg-accent"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="space-y-16 sm:space-y-20">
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
  const progress = useSpring(scrollYProgress, {
    stiffness: prefersReducedMotion ? 500 : 110,
    damping: prefersReducedMotion ? 50 : 32,
    restDelta: 0.001,
  });
  // Modern cover zoom: settles as the block enters, not a sliding Y parallax
  const mediaScale = useTransform(
    progress,
    [0, 0.45, 1],
    prefersReducedMotion ? [1, 1, 1] : [1.14, 1.04, 1],
  );
  const mediaOpacity = useTransform(
    progress,
    [0, 0.2, 1],
    prefersReducedMotion ? [1, 1, 1] : [0.72, 1, 1],
  );

  const reverse = index % 2 === 1;

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={
        prefersReducedMotion
          ? false
          : { y: 22, opacity: 0, filter: "blur(6px)" }
      }
      whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.55,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div
        ref={mediaRef}
        className="relative aspect-[16/10] overflow-hidden border border-border bg-elevated/40"
      >
        <motion.div
          style={{ scale: mediaScale, opacity: mediaOpacity }}
          className="absolute inset-0 origin-center will-change-transform"
        >
          <Image
            src={project.thumbnail}
            alt=""
            fill
            unoptimized
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>
      </div>

      <div className="min-w-0">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          {project.category}
        </p>
        <h3 className="font-display mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-muted">
          {project.summary}
        </p>
        <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="font-mono text-[11px] tracking-wide text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex h-10 items-center border border-border px-4 text-sm text-foreground transition hover:border-accent/50 hover:text-accent"
          >
            Read details
          </button>
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-accent"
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
              className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-accent"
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
            className="absolute inset-0 bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={prefersReducedMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{
              type: prefersReducedMotion ? "tween" : "spring",
              stiffness: 380,
              damping: 36,
              duration: prefersReducedMotion ? 0 : undefined,
            }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-border bg-elevated"
          >
            <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Details
                </p>
                <h3
                  id={titleId}
                  className="font-display mt-2 text-2xl font-semibold text-foreground"
                >
                  {project.title}
                </h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="border border-border p-2 text-muted transition hover:text-foreground"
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
                <h4 className="text-sm font-semibold text-foreground">
                  Highlights
                </h4>
                <ul className="mt-3 space-y-3">
                  {project.caseStudy.highlights.map((item) => (
                    <li
                      key={item}
                      className="border-l-2 border-accent/50 pl-4 text-sm leading-relaxed text-foreground"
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
