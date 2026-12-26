"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import {
  portfolio,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { GitHubIcon } from "@/components/SocialIcons";
import { calmTween } from "@/lib/motion";

type Filter = "All" | ProjectCategory;

const PREVIEW_COUNT = 5;

const stillFocus: Record<string, string> = {
  "trade-finance": "58% 42%",
  retail360: "50% 48%",
  onethrive: "52% 46%",
  "geo-analytics": "48% 46%",
  "mpt-optimizer": "50% 42%",
  "ai-glasses": "38% 48%",
};

export function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");
  const [showAll, setShowAll] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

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
      className="site-section tone-2"
    >
      <div className="site-shell">
        <SectionHeading
          eyebrow="Work"
          title="Selected projects"
          description="FinTech, analytics, and founding work. Open any project for the problem, the build, and the stack."
          headingId="projects-heading"
          dense
          tone={2}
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
                  setOpenId(null);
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
          <div className="scene-list">
            {visible.map((project, index) => {
              const isOpen = openId === project.id;
              return (
                <motion.article
                  key={project.id}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 8 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    ...calmTween(0.2),
                    delay: prefersReducedMotion ? 0 : index * 0.03,
                  }}
                  className={`scene-card${isOpen ? " is-open" : ""}`}
                >
                  <button
                    type="button"
                    className="scene-card__hit"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenId((current) =>
                        current === project.id ? null : project.id,
                      )
                    }
                  >
                    <span className="scene-card__still">
                      <Image
                        src={project.thumbnail}
                        alt=""
                        fill
                        className="scene-card__img"
                        style={{ objectPosition: stillFocus[project.id] ?? "50% 45%" }}
                        sizes="(max-width: 800px) 100vw, 72rem"
                      />
                    </span>
                    <span className="scene-card__slate">
                      <span className="scene-card__num">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="scene-card__copy">
                        <span className="scene-card__title">{project.title}</span>
                        <span className="scene-card__summary">{project.summary}</span>
                      </span>
                      <span className="scene-card__meta">{project.category}</span>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="details"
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
                        transition={calmTween(0.22)}
                        className="scene-card__panel"
                      >
                        <ProjectDetails project={project} />
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>
        )}

        {hiddenCount > 0 && !showAll ? (
          <button
            type="button"
            className="link-quiet mt-4"
            onClick={() => setShowAll(true)}
          >
            Show {hiddenCount} more
          </button>
        ) : null}
        {showAll && filtered.length > PREVIEW_COUNT ? (
          <button
            type="button"
            className="link-quiet mt-4"
            onClick={() => setShowAll(false)}
          >
            Show fewer
          </button>
        ) : null}
      </div>
    </section>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="work-row__details">
      <div className="work-row__media project-media">
        <Image
          src={project.thumbnail}
          alt={`${project.title} interface`}
          fill
          className="object-cover"
          style={{ objectPosition: stillFocus[project.id] ?? "50% 45%" }}
          sizes="(max-width: 800px) 100vw, 42rem"
        />
      </div>
      <div className="work-row__copy">
        <div className="work-row__block">
          <h4>Problem</h4>
          <p>{project.caseStudy.challenge}</p>
        </div>
        <div className="work-row__block">
          <h4>What I built</h4>
          <p>{project.caseStudy.architecture}</p>
        </div>
        <div className="work-row__block">
          <h4>Highlights</h4>
          <ul>
            {project.caseStudy.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        {(project.githubUrl || project.liveUrl) && (
          <div className="work-row__links">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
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
              >
                <ExternalLink className="size-4" aria-hidden />
                Live
              </a>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
