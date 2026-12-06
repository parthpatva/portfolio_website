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
  const selectedIndex = selected
    ? filtered.findIndex((p) => p.id === selected.id)
    : -1;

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
          description="Pick a case from the ledger — the stage updates in place."
          headingId="projects-heading"
        />

        <div
          className="work-ledger__filters"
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
                onClick={() => setFilter(item)}
                className={`work-ledger__filter${isActive ? " is-active" : ""}`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="work-ledger">
          <div className="work-ledger__stage" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {selected ? (
                <motion.article
                  key={selected.id}
                  className="work-case"
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0, y: -8 }
                  }
                  transition={calmTween(0.22)}
                >
                  <div className="work-case__media project-media">
                    <ProjectVisual
                      projectId={selected.id}
                      title={selected.title}
                      className="h-full w-full"
                    />
                  </div>

                  <div className="work-case__body">
                    <div className="work-case__meta">
                      <span className="work-case__num" aria-hidden>
                        {String(selectedIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="project-cat">{selected.category}</span>
                    </div>

                    <h3 className="work-case__title">{selected.title}</h3>
                    <p className="work-case__summary">{selected.summary}</p>

                    <ul className="work-case__tech">
                      {selected.tech.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <div className="work-case__actions">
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
                          className="work-case__link"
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
                          className="work-case__link"
                        >
                          <ExternalLink className="size-4" aria-hidden />
                          Live
                        </a>
                      ) : null}
                    </div>
                  </div>
                </motion.article>
              ) : (
                <p className="work-ledger__empty">No projects in this filter.</p>
              )}
            </AnimatePresence>
          </div>

          <div
            className="work-ledger__index"
            role="listbox"
            aria-label="Project ledger"
            aria-activedescendant={
              selected ? `work-row-${selected.id}` : undefined
            }
          >
            <div className="work-ledger__head" aria-hidden>
              <span>#</span>
              <span>Project</span>
              <span>Focus</span>
              <span />
            </div>

            {filtered.map((project, index) => {
              const isActive = selected?.id === project.id;
              return (
                <button
                  key={project.id}
                  id={`work-row-${project.id}`}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  className={`work-row${isActive ? " is-active" : ""}`}
                  onClick={() => setActiveId(project.id)}
                  onMouseEnter={() => {
                    if (!prefersReducedMotion) setActiveId(project.id);
                  }}
                  onFocus={() => setActiveId(project.id)}
                >
                  <span className="work-row__num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="work-row__main">
                    <span className="work-row__title">{project.title}</span>
                    <span className="work-row__blurb">{project.summary}</span>
                  </span>
                  <span className="work-row__focus">{project.category}</span>
                  <ArrowUpRight className="work-row__arrow size-4" aria-hidden />
                </button>
              );
            })}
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
