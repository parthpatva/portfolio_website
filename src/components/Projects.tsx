"use client";

import { useMemo, useState } from "react";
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
import { calmTween, instantTween } from "@/lib/motion";

type Filter = "All" | ProjectCategory;

const PREVIEW_COUNT = 4;

export function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");
  const [showAll, setShowAll] = useState(false);
  const [drawerProject, setDrawerProject] = useState<Project | null>(null);

  const filtered = useMemo(
    () =>
      portfolio.projects.filter(
        (project) => filter === "All" || project.category === filter,
      ),
    [filter],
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
        />

        <div
          className="work-board__filters"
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
                onClick={() => {
                  setFilter(item);
                  setShowAll(false);
                }}
                className={`work-board__filter${selected ? " is-active" : ""}`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="work-board">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, index) => (
              <motion.article
                key={project.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={prefersReducedMotion ? instantTween : calmTween(0.2)}
                className={`work-band${index === 0 ? " is-lead" : ""}`}
              >
                <div className="work-band__media project-media">
                  <ProjectVisual
                    projectId={project.id}
                    title={project.title}
                    className="h-full w-full"
                  />
                </div>

                <div className="work-band__body">
                  <div className="work-band__meta">
                    <span className="work-band__num" aria-hidden>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="project-cat">{project.category}</span>
                  </div>

                  <h3 className="work-band__title">{project.title}</h3>
                  <p className="work-band__summary">{project.summary}</p>

                  <ul className="work-band__tech">
                    {project.tech.slice(0, 5).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="work-band__actions">
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => setDrawerProject(project)}
                    >
                      View details
                    </button>
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-band__link"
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
                        className="work-band__link"
                      >
                        <ExternalLink className="size-4" aria-hidden />
                        Live
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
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

      <CaseStudyDrawer
        project={drawerProject}
        onClose={() => setDrawerProject(null)}
      />
    </section>
  );
}
