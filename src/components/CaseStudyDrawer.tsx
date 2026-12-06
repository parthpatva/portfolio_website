"use client";

import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { ProjectVisual } from "@/components/ProjectVisual";
import { GitHubIcon } from "@/components/SocialIcons";
import { lockPageScroll, unlockPageScroll } from "@/components/SmoothScroll";
import { stickerWash } from "@/lib/stickers";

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
    lockPageScroll();
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      unlockPageScroll();
    };
  }, [project, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {project ? (
        <div
          className="fixed inset-0 z-[100] isolate"
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          <motion.button
            type="button"
            aria-label="Close project details overlay"
            className="absolute inset-0 bg-black/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
            onClick={onClose}
          />

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-y-auto overscroll-contain p-4 sm:p-6">
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
              }
              className="pointer-events-auto my-auto grid w-full max-w-4xl overflow-hidden rounded-soft-md border border-border bg-elevated shadow-[0_24px_80px_-24px_rgba(0,0,0,0.45)] md:h-[min(80vh,680px)] md:grid-cols-2"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] w-full shrink-0 md:aspect-auto md:h-full md:min-h-0">
                <ProjectVisual
                  projectId={project.id}
                  title={project.title}
                  variant="sheet"
                  className="absolute inset-0 h-full w-full"
                />
              </div>

              <div className="flex max-h-[min(70vh,520px)] min-h-0 min-w-0 flex-col border-t border-border md:max-h-none md:border-t-0 md:border-l">
                <header className="grid shrink-0 grid-cols-[minmax(0,1fr)_auto] items-start gap-3 border-b border-border px-5 py-4 sm:px-6">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-muted">
                      {project.category}
                    </p>
                    <h3
                      id={titleId}
                      className="font-display mt-1 text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
                    >
                      {project.title}
                    </h3>
                  </div>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={onClose}
                    className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-soft border border-border text-foreground hover:bg-background"
                    aria-label="Close project details"
                  >
                    <X className="size-4" />
                  </button>
                </header>

                <div
                  className="sheet-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6"
                  data-lenis-prevent
                >
                  <p className="text-[15px] leading-7 text-muted">
                    {project.summary}
                  </p>

                  <div className="mt-7 space-y-6">
                    <section>
                      <h4 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                        Challenge
                      </h4>
                      <p className="mt-2 text-[15px] leading-7 text-foreground">
                        {project.caseStudy.challenge}
                      </p>
                    </section>

                    <section>
                      <h4 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                        Approach
                      </h4>
                      <p className="mt-2 text-[15px] leading-7 text-foreground">
                        {project.caseStudy.architecture}
                      </p>
                    </section>

                    <section>
                      <h4 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                        Stack
                      </h4>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {project.tech.map((tech, i) => (
                          <li
                            key={tech}
                            className="sticker text-[0.8rem]"
                            style={{ background: stickerWash(i) }}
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
                    <div className="mt-7 flex flex-wrap gap-3 border-t border-border pt-5">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary h-10"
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
                          className="btn-secondary h-10"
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
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
