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
      className="site-section border-t border-border"
    >
      <div className="site-shell">
        <SectionHeading
          eyebrow="Career"
          title="Experience"
          description="Roles and education — most recent first."
          headingId="experience-heading"
        />

        <ol className="geo-list">
          {roles.map((role) => (
            <motion.li
              key={role.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-32px" }}
              transition={calmTween(0.35)}
              className="geo-row geo-row-main"
            >
              <div className="min-w-0">
                <h3 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  {role.role}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {role.company} · {role.location}
                </p>
                <ul className="mt-4 max-w-2xl space-y-2">
                  {role.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="text-sm leading-relaxed text-muted"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="geo-meta sm:pt-1.5 sm:text-right">
                {role.startDate} — {role.endDate}
              </p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-14">
          <p className="rail-label">Education</p>
          <ul className="geo-list mt-6">
            {education.map((item, index) => (
              <motion.li
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  ...calmTween(0.35),
                  delay: prefersReducedMotion ? 0 : index * 0.03,
                }}
                className="geo-row geo-row-main"
              >
                <div className="min-w-0">
                  <p className="font-display text-lg font-bold tracking-tight text-foreground">
                    {item.school}
                  </p>
                  <p className="mt-1 text-sm text-muted">{item.credential}</p>
                  <p className="mt-1.5 text-xs text-muted">
                    {educationMeta(item)}
                  </p>
                </div>
                {item.score ? (
                  <p className="geo-meta geo-meta-accent tabular-nums sm:pt-1.5 sm:text-right">
                    {item.score}
                  </p>
                ) : (
                  <span className="hidden sm:block" aria-hidden />
                )}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
