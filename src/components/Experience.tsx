"use client";

import { motion, useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { calmTween } from "@/lib/motion";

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

function educationMeta(item: (typeof portfolio.education)[number]): string {
  const years =
    item.startYear && item.endYear
      ? `${item.startYear} — ${item.endYear}`
      : item.endYear
        ? `Completed ${item.endYear}`
        : null;
  return [item.level, years, item.location].filter(Boolean).join(" · ");
}

export function Experience() {
  const prefersReducedMotion = useReducedMotion();
  const roles = [...portfolio.experience].sort(
    (a, b) => startSortKey(b.startDate) - startSortKey(a.startDate),
  );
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
          description="Roles and education — most recent first."
          headingId="experience-heading"
        />

        <ol className="site-measure space-y-7">
          {roles.map((role, index) => (
            <motion.li
              key={role.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-32px" }}
              transition={{
                ...calmTween(0.35),
                delay: prefersReducedMotion ? 0 : index * 0.02,
              }}
            >
              <div className="align-meta">
                <h3 className="font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                  {role.role}
                </h3>
                <p className="shrink-0 text-sm tabular-nums text-muted">
                  {role.startDate} — {role.endDate}
                </p>
              </div>
              <p className="mt-1 text-sm text-muted sm:text-base">
                {role.company} · {role.location}
              </p>
              <ul className="mt-3 space-y-1.5">
                {role.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="text-sm leading-relaxed text-muted sm:text-base"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>

        <div className="mt-10">
          <p className="rail-label">Education</p>
          <ul className="site-measure mt-4 space-y-4">
            {education.map((item, index) => (
              <motion.li
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  ...calmTween(0.3),
                  delay: prefersReducedMotion ? 0 : index * 0.02,
                }}
              >
                <div className="align-meta">
                  <p className="font-display text-base font-semibold tracking-tight text-foreground sm:text-lg">
                    {item.school}
                  </p>
                  {item.score ? (
                    <p className="shrink-0 text-sm tabular-nums text-muted">
                      {item.score}
                    </p>
                  ) : (
                    <span aria-hidden />
                  )}
                </div>
                <p className="mt-1 text-sm text-muted sm:text-base">
                  {item.credential}
                </p>
                <p className="mt-1 text-sm text-muted">{educationMeta(item)}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
