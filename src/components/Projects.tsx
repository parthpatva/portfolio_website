"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ExternalLink } from "lucide-react";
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

const PREVIEW_COUNT = 5;

export function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");
  const [openId, setOpenId] = useState<string | null>(
    portfolio.projects[0]?.id ?? null,
  );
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

  const setFilterAndReset = (next: Filter) => {
    setFilter(next);
    setShowAll(false);
    const first = portfolio.projects.find(
      (project) => next === "All" || project.category === next,
    );
    setOpenId(first?.id ?? null);
  };

  const toggleOpen = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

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
          description="Open a project for the preview and links — details open in a full case study."
          headingId="projects-heading"
        />

        <div
          className="work-list__filters"
          role="tablist"
          aria-label="Project filters"
        >
          {portfolio.projectFilters.map((item) => {
            const isActive = filter === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilterAndReset(item)}
                className={`work-list__filter${isActive ? " is-active" : ""}`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="work-list">
          {visible.length === 0 ? (
            <p className="work-list__empty">No projects in this filter.</p>
          ) : (
            visible.map((project, index) => {
              const isOpen = openId === project.id;
              const panelId = `work-panel-${project.id}`;
              const triggerId = `work-trigger-${project.id}`;

              return (
                <article
                  key={project.id}
                  className={`work-item${isOpen ? " is-open" : ""}`}
                >
                  <h3 className="work-item__heading">
                    <button
                      id={triggerId}
                      type="button"
                      className="work-item__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleOpen(project.id)}
                    >
                      <span className="work-item__num" aria-hidden>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="work-item__copy">
                        <span className="work-item__title">{project.title}</span>
                        <span className="work-item__summary">
                          {project.summary}
                        </span>
                      </span>
                      <span className="project-cat work-item__cat">
                        {project.category}
                      </span>
                      <ChevronDown
                        className="work-item__chevron size-4"
                        aria-hidden
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="work-item__panel"
                        initial={
                          prefersReducedMotion
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={
                          prefersReducedMotion
                            ? instantTween
                            : calmTween(0.24)
                        }
                      >
                        <div className="work-item__panel-inner">
                          <div className="work-item__media project-media">
                            <ProjectVisual
                              projectId={project.id}
                              title={project.title}
                              className="h-full w-full"
                            />
                          </div>

                          <div className="work-item__detail">
                            <ul className="work-item__tech">
                              {project.tech.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>

                            <div className="work-item__actions">
                              <button
                                type="button"
                                className="btn-primary"
                                onClick={() => setDrawerProject(project)}
                              >
                                View case study
                              </button>
                              {project.githubUrl ? (
                                <a
                                  href={project.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="work-item__link"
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
                                  className="work-item__link"
                                >
                                  <ExternalLink
                                    className="size-4"
                                    aria-hidden
                                  />
                                  Live
                                </a>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </article>
              );
            })
          )}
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
