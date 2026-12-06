"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import {
  portfolio,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectVisual } from "@/components/ProjectVisual";
import { GitHubIcon } from "@/components/SocialIcons";
import { calmTween } from "@/lib/motion";

type Filter = "All" | ProjectCategory;

export function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [drawerProject, setDrawerProject] = useState<Project | null>(null);

  const filtered = useMemo(
    () =>
      portfolio.projects.filter(
        (project) => filter === "All" || project.category === filter,
      ),
    [filter],
  );

  useEffect(() => {
    if (filtered.length === 0) {
      setActiveId(null);
      return;
    }
    setActiveId((current) =>
      current && filtered.some((p) => p.id === current)
        ? current
        : (filtered[0]?.id ?? null),
    );
  }, [filtered]);

  const selected =
    filtered.find((project) => project.id === activeId) ?? filtered[0] ?? null;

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
          description="Browse the index — preview updates as you move through the folio."
          headingId="projects-heading"
        />

        <div
          className="work-folio__filters"
          role="tablist"
          aria-label="Project filters"
        >
          {portfolio.projectFilters.map((item) => {
            const selectedFilter = filter === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={selectedFilter}
                onClick={() => setFilter(item)}
                className={`work-folio__filter${
                  selectedFilter ? " is-active" : ""
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="work-folio">
          <div
            className="work-folio__index"
            role="listbox"
            aria-label="Project index"
            aria-activedescendant={
              selected ? `work-index-${selected.id}` : undefined
            }
          >
            {filtered.map((project, index) => {
              const isActive = selected?.id === project.id;
              return (
                <button
                  key={project.id}
                  id={`work-index-${project.id}`}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  className={`work-folio__item${isActive ? " is-active" : ""}`}
                  onClick={() => setActiveId(project.id)}
                  onMouseEnter={() => {
                    if (!prefersReducedMotion) setActiveId(project.id);
                  }}
                  onFocus={() => setActiveId(project.id)}
                >
                  <span className="work-folio__num" aria-hidden>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="work-folio__item-body">
                    <span className="work-folio__item-title">
                      {project.title}
                    </span>
                    <span className="work-folio__item-meta">
                      {project.category}
                      <span aria-hidden>·</span>
                      {project.tech.slice(0, 2).join(" · ")}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="work-folio__item-arrow size-4"
                    aria-hidden
                  />
                </button>
              );
            })}
          </div>

          <div className="work-folio__stage" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {selected ? (
                <motion.article
                  key={selected.id}
                  className="work-folio__preview"
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, y: -8 }
                  }
                  transition={calmTween(0.22)}
                >
                  <div className="work-folio__visual project-media">
                    <ProjectVisual
                      projectId={selected.id}
                      title={selected.title}
                      className="h-full w-full"
                    />
                  </div>

                  <div className="work-folio__detail">
                    <span className="project-cat">{selected.category}</span>
                    <h3 className="work-folio__title">{selected.title}</h3>
                    <p className="work-folio__summary">{selected.summary}</p>

                    <ul className="work-folio__tech">
                      {selected.tech.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <div className="work-folio__actions">
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => setDrawerProject(selected)}
                      >
                        View details
                      </button>
                      {selected.githubUrl ? (
                        <a
                          href={selected.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="work-folio__link"
                        >
                          <GitHubIcon className="size-4" />
                          GitHub
                        </a>
                      ) : null}
                      {selected.liveUrl ? (
                        <a
                          href={selected.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="work-folio__link"
                        >
                          <ExternalLink className="size-4" aria-hidden />
                          Live
                        </a>
                      ) : null}
                    </div>
                  </div>
                </motion.article>
              ) : (
                <p className="work-folio__empty">No projects in this filter.</p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <CaseStudyDrawer
        project={drawerProject}
        onClose={() => setDrawerProject(null)}
      />
    </section>
  );
}
