"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { calmTween, instantTween } from "@/lib/motion";
import { stickerDot } from "@/lib/stickers";

const MONTH_INDEX: Record<string, number> = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
  Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
};

function startSortKey(startDate: string): number {
  const [month, year] = startDate.split(" ");
  return (Number(year) || 0) * 12 + (MONTH_INDEX[month] ?? 0);
}

function educationSortKey(item: (typeof portfolio.education)[number]): number {
  return (item.endYear ?? 0) * 100 + (item.startYear ?? 0);
}

export function Experience() {
  const prefersReducedMotion = useReducedMotion();
  const roles = [...portfolio.experience].sort(
    (a, b) => startSortKey(b.startDate) - startSortKey(a.startDate),
  );
  const [featured, ...rest] = roles;
  const education = [...portfolio.education].sort(
    (a, b) => educationSortKey(b) - educationSortKey(a),
  );

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="site-section"
    >
      <div className="site-shell">
        <SectionHeading
          eyebrow="Career"
          title="Experience"
          description="Where I’ve built — product platforms, founding work, and the degrees behind it."
          headingId="experience-heading"
        />

        {featured ? (
          <FeaturedRole
            role={featured}
            prefersReducedMotion={Boolean(prefersReducedMotion)}
          />
        ) : null}

        <div className="career-grid mt-3">
          {rest.map((role, index) => (
            <RoleCard
              key={role.id}
              role={role}
              index={index + 1}
              prefersReducedMotion={Boolean(prefersReducedMotion)}
            />
          ))}
        </div>

        <div className="mt-6">
          <p className="section-kicker">
            <span className="section-kicker__mark" aria-hidden />
            <span>Education</span>
          </p>
          <div className="edu-grid mt-3">
            {education.map((item, index) => (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  ...calmTween(0.22),
                  delay: prefersReducedMotion ? 0 : index * 0.04,
                }}
                className="edu-card"
                style={{
                  ["--edu-ink" as string]: stickerDot(index + 2),
                }}
              >
                <p className="edu-card__score">
                  {item.score ?? item.level}
                </p>
                <h3 className="edu-card__school">{item.school}</h3>
                <p className="edu-card__cred">{item.credential}</p>
                <p className="edu-card__meta">
                  {[
                    item.level,
                    item.startYear && item.endYear
                      ? `${item.startYear} — ${item.endYear}`
                      : item.endYear
                        ? String(item.endYear)
                        : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedRole({
  role,
  prefersReducedMotion,
}: {
  role: (typeof portfolio.experience)[number];
  prefersReducedMotion: boolean;
}) {
  const [open, setOpen] = useState(true);
  const [first, ...rest] = role.bullets;

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={calmTween(0.28)}
      className="career-feature"
    >
      <div className="career-feature__top">
        <div>
          <p className="career-feature__eyebrow">Current · {role.company}</p>
          <h3 className="career-feature__title">{role.role}</h3>
          <p className="career-feature__place">{role.location}</p>
        </div>
        <p className="career-feature__dates">
          {role.startDate} — {role.endDate}
        </p>
      </div>
      <p className="career-feature__lead">{first}</p>
      <AnimatePresence initial={false}>
        {open && rest.length > 0 ? (
          <motion.ul
            key="more"
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
            }
            transition={prefersReducedMotion ? instantTween : calmTween(0.2)}
            className="career-feature__list"
          >
            {rest.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>
      {rest.length > 0 ? (
        <button
          type="button"
          className="career-feature__toggle"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Hide details" : "Show details"}
        </button>
      ) : null}
    </motion.article>
  );
}

function RoleCard({
  role,
  index,
  prefersReducedMotion,
}: {
  role: (typeof portfolio.experience)[number];
  index: number;
  prefersReducedMotion: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [first, ...rest] = role.bullets;

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        ...calmTween(0.22),
        delay: prefersReducedMotion ? 0 : index * 0.04,
      }}
      className="career-card"
      style={{ ["--card-ink" as string]: stickerDot(index) }}
    >
      <p className="career-card__company">{role.company}</p>
      <h3 className="career-card__role">{role.role}</h3>
      <p className="career-card__meta">
        {role.location}
        <span aria-hidden> · </span>
        {role.startDate} — {role.endDate}
      </p>
      <p className="career-card__lead">{first}</p>
      <AnimatePresence initial={false}>
        {open && rest.length > 0 ? (
          <motion.ul
            key="more"
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
            }
            transition={prefersReducedMotion ? instantTween : calmTween(0.2)}
            className="career-card__list"
          >
            {rest.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>
      {rest.length > 0 ? (
        <button
          type="button"
          className="career-card__toggle"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Less" : "More"}
        </button>
      ) : null}
    </motion.article>
  );
}
