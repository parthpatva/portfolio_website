"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import {
  portfolio,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectVisual } from "@/components/ProjectVisual";
import { GitHubIcon } from "@/components/SocialIcons";
import { calmTween } from "@/lib/motion";

type Filter = "All" | ProjectCategory;

const PREVIEW_COUNT = 4;

export function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");
  const [showAll, setShowAll] = useState(false);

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
      <div className="site-shell site-shell--wide">
        <SectionHeading
          eyebrow="Work"
          title="Selected projects"
          description="Each project below includes the problem, what was built, and the stack — no separate detail page."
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
          <div className="work-stack">
            {visible.map((project, index) => (
              <ProjectEntry
                key={project.id}
                project={project}
                index={index}
                prefersReducedMotion={Boolean(prefersReducedMotion)}
              />
            ))}
          </div>
        )}

        {hiddenCount > 0 && !showAll ? (
          <button
            type="button"
            className="link-quiet mt-6"
            onClick={() => setShowAll(true)}
          >
            Show {hiddenCount} more project{hiddenCount === 1 ? "" : "s"}
          </button>
        ) : null}
        {showAll && filtered.length > PREVIEW_COUNT ? (
          <button
            type="button"
            className="link-quiet mt-6"
            onClick={() => setShowAll(false)}
          >
            Show fewer
          </button>
        ) : null}
      </div>
    </section>
  );
}

function ProjectEntry({
  project,
  index,
  prefersReducedMotion,
}: {
  project: Project;
  index: number;
  prefersReducedMotion: boolean;
}) {
  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        ...calmTween(0.26),
        delay: prefersReducedMotion ? 0 : Math.min(index, 3) * 0.04,
      }}
      className="work-entry"
    >
      <header className="work-entry__header">
        <div className="work-entry__meta">
          <span className="work-entry__num" aria-hidden>
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="project-cat">{project.category}</span>
        </div>
        <h3 className="work-entry__title">{project.title}</h3>
        <p className="work-entry__summary">{project.summary}</p>
      </header>

      <div className="work-entry__layout">
        <div className="work-entry__media project-media">
          <ProjectVisual
            projectId={project.id}
            title={project.title}
            variant="sheet"
            className="h-full w-full"
          />
        </div>

        <div className="work-entry__details">
          <div className="work-entry__block">
            <h4 className="work-entry__label">Problem</h4>
            <p>{project.caseStudy.challenge}</p>
          </div>
          <div className="work-entry__block">
            <h4 className="work-entry__label">What I built</h4>
            <p>{project.caseStudy.architecture}</p>
          </div>
          <div className="work-entry__block">
            <h4 className="work-entry__label">Highlights</h4>
            <ul className="work-entry__list">
              {project.caseStudy.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="work-entry__block">
            <h4 className="work-entry__label">Stack</h4>
            <ul className="work-entry__tech">
              {project.tech.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          {project.githubUrl || project.liveUrl ? (
            <div className="work-entry__links">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-entry__link"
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
                  className="work-entry__link"
                >
                  <ExternalLink className="size-4" aria-hidden />
                  Live
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
