"use client";

import { useEffect, useId, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { ProjectVisual } from "@/components/ProjectVisual";
import { GitHubIcon } from "@/components/SocialIcons";

export function CaseStudyDrawer({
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
        <div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-4 md:p-6 lg:p-8">
          <motion.button
            type="button"
            aria-label="Close project details overlay"
            className="absolute inset-0 bg-black/65 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
            onClick={onClose}
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 28, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.99 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 380, damping: 36, mass: 0.85 }
            }
            className="relative z-10 grid h-[94svh] w-full max-w-7xl overflow-hidden rounded-t-[1.5rem] border border-border bg-elevated shadow-[0_30px_100px_rgba(0,0,0,0.45)] sm:h-[min(90svh,900px)] sm:rounded-[1.5rem] md:grid-cols-12"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 z-30 inline-flex size-10 items-center justify-center rounded-full border border-border bg-elevated/90 text-foreground shadow-sm backdrop-blur-md hover:bg-background sm:right-4 sm:top-4"
              aria-label="Close project details"
            >
              <X className="size-4" />
            </button>

            <div className="relative h-56 overflow-hidden border-b border-border sm:h-64 md:col-span-5 md:h-auto md:min-h-0 md:border-b-0 md:border-r lg:col-span-5">
              <ProjectVisual
                projectId={project.id}
                title={project.title}
                variant="sheet"
                className="h-full w-full"
              />
              <div className="absolute inset-x-0 top-2 flex justify-center md:hidden">
                <span className="h-1 w-10 rounded-full bg-white/35" />
              </div>
            </div>

            <div className="sheet-scroll min-h-0 overflow-y-auto px-6 py-7 pr-14 sm:px-8 sm:py-9 sm:pr-16 md:col-span-7 md:px-9 md:py-10 md:pr-16 lg:px-12 lg:py-12 lg:pr-16">
              <p className="text-sm font-medium text-accent">
                {project.category}
              </p>
              <h3
                id={titleId}
                className="font-display mt-3 text-[clamp(1.75rem,3.2vw,2.4rem)] font-semibold tracking-tight text-foreground"
              >
                {project.title}
              </h3>
              <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted">
                {project.summary}
              </p>

              <div className="mt-10 space-y-9">
                <section>
                  <h4 className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                    Challenge
                  </h4>
                  <p className="mt-3 max-w-xl text-[15px] leading-7 text-foreground">
                    {project.caseStudy.challenge}
                  </p>
                </section>

                <section>
                  <h4 className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                    Approach
                  </h4>
                  <p className="mt-3 max-w-xl text-[15px] leading-7 text-foreground">
                    {project.caseStudy.architecture}
                  </p>
                </section>

                <div className="grid gap-8 sm:grid-cols-2">
                  <section>
                    <h4 className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                      Stack &amp; focus
                    </h4>
                    <ul className="mt-4 flex flex-wrap gap-2">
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
                    <h4 className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                      Highlights
                    </h4>
                    <ul className="mt-4 space-y-2.5">
                      {project.caseStudy.highlights.map((item) => (
                        <li
                          key={item}
                          className="text-sm leading-relaxed text-foreground before:mr-2 before:text-accent before:content-['–']"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </div>

              {(project.githubUrl || project.liveUrl) && (
                <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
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
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold text-foreground hover:text-accent"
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
