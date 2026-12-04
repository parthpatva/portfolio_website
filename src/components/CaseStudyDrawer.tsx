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
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-5 md:p-6">
          <motion.button
            type="button"
            aria-label="Close project details overlay"
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            onClick={onClose}
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 10, scale: 0.99 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 420, damping: 36, mass: 0.75 }
            }
            className="relative z-10 flex h-[min(88svh,820px)] w-full max-w-5xl flex-col overflow-hidden rounded-[1.25rem] border border-border bg-elevated shadow-[0_24px_80px_-20px_rgba(0,0,0,0.4)] md:flex-row"
          >
            <div className="relative h-44 shrink-0 sm:h-52 md:h-auto md:w-[42%] md:shrink-0">
              <ProjectVisual
                projectId={project.id}
                title={project.title}
                variant="sheet"
                className="absolute inset-0 h-full w-full"
              />
            </div>

            <div className="flex min-h-0 min-w-0 flex-1 flex-col">
              <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6 sm:py-5">
                <div className="min-w-0 pr-2">
                  <p className="text-sm font-medium text-accent">
                    {project.category}
                  </p>
                  <h3
                    id={titleId}
                    className="font-display mt-1 text-[clamp(1.35rem,2.5vw,1.85rem)] font-semibold tracking-tight text-foreground"
                  >
                    {project.title}
                  </h3>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-foreground hover:bg-background"
                  aria-label="Close project details"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="sheet-scroll min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
                <p className="text-[15px] leading-7 text-muted">
                  {project.summary}
                </p>

                <div className="mt-8 space-y-7">
                  <section>
                    <h4 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                      Challenge
                    </h4>
                    <p className="mt-2.5 text-[15px] leading-7 text-foreground">
                      {project.caseStudy.challenge}
                    </p>
                  </section>

                  <section>
                    <h4 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                      Approach
                    </h4>
                    <p className="mt-2.5 text-[15px] leading-7 text-foreground">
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
                          className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground"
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
                          className="text-sm leading-relaxed text-foreground before:mr-2 before:text-accent before:content-['–']"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>

                {(project.githubUrl || project.liveUrl) && (
                  <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-5">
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
