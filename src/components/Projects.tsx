"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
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

const PREVIEW_COUNT = 5;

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
  const [featured, ...rest] = visible;
  const hiddenCount = Math.max(0, filtered.length - PREVIEW_COUNT);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="site-section"
    >
      <div className="site-shell site-shell--wide">
        <SectionHeading
          eyebrow="Work"
          title="Selected projects"
          description="Visual cases across FinTech, AI, analytics, and founding work."
          headingId="projects-heading"
        />

        <div
          className="work-showcase__filters"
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
                onClick={() => {
                  setFilter(item);
                  setShowAll(false);
                }}
                className={`work-showcase__filter${
                  isActive ? " is-active" : ""
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <p className="work-showcase__empty">No projects in this filter.</p>
        ) : (
          <div className="work-showcase">
            {featured ? (
              <motion.article
                key={`feature-${featured.id}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={calmTween(0.28)}
                className="work-feature"
              >
                <button
                  type="button"
                  className="work-feature__media project-media"
                  onClick={() => setDrawerProject(featured)}
                  aria-label={`Open case study: ${featured.title}`}
                >
                  <ProjectVisual
                    projectId={featured.id}
                    title={featured.title}
                    variant="sheet"
                    className="h-full w-full"
                  />
                  <span className="work-feature__peek">
                    Open case
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </button>

                <div className="work-feature__body">
                  <div className="work-feature__meta">
                    <span className="work-feature__num" aria-hidden>
                      01
                    </span>
                    <span className="project-cat">{featured.category}</span>
                  </div>
                  <h3 className="work-feature__title">{featured.title}</h3>
                  <p className="work-feature__summary">{featured.summary}</p>
                  <p className="work-feature__highlight">
                    {featured.caseStudy.highlights[0]}
                  </p>
                  <ul className="work-feature__tech">
                    {featured.tech.slice(0, 6).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="work-feature__actions">
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => setDrawerProject(featured)}
                    >
                      View case study
                      <ArrowUpRight className="size-4" aria-hidden />
                    </button>
                    {featured.githubUrl ? (
                      <a
                        href={featured.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-feature__link"
                      >
                        <GitHubIcon className="size-4" />
                        GitHub
                      </a>
                    ) : null}
                    {featured.liveUrl ? (
                      <a
                        href={featured.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-feature__link"
                      >
                        <ExternalLink className="size-4" />
                        Live
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            ) : null}

            {rest.length > 0 ? (
              <div className="work-grid">
                {rest.map((project, index) => {
                  const span =
                    index % 4 === 0
                      ? "work-card--wide"
                      : index % 4 === 1
                        ? "work-card--tall"
                        : "work-card--standard";
                  return (
                    <motion.article
                      key={project.id}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 12 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        ...calmTween(0.22),
                        delay: prefersReducedMotion ? 0 : index * 0.04,
                      }}
                      className={`work-card ${span}`}
                    >
                      <button
                        type="button"
                        className="work-card__media project-media"
                        onClick={() => setDrawerProject(project)}
                        aria-label={`Open case study: ${project.title}`}
                      >
                        <ProjectVisual
                          projectId={project.id}
                          title={project.title}
                          className="h-full w-full"
                        />
                      </button>
                      <div className="work-card__body">
                        <div className="work-card__meta">
                          <span className="work-card__num" aria-hidden>
                            {String(index + 2).padStart(2, "0")}
                          </span>
                          <span className="project-cat">{project.category}</span>
                        </div>
                        <h3 className="work-card__title">
                          <button
                            type="button"
                            onClick={() => setDrawerProject(project)}
                          >
                            {project.title}
                          </button>
                        </h3>
                        <p className="work-card__summary">{project.summary}</p>
                        <ul className="work-card__tech">
                          {project.tech.slice(0, 4).map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                        <button
                          type="button"
                          className="work-card__cta"
                          onClick={() => setDrawerProject(project)}
                        >
                          View case study
                          <ArrowUpRight className="size-3.5" aria-hidden />
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            ) : null}
          </div>
        )}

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
