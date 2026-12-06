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

        <ol className="border-t border-border">
          {roles.map((role, index) => (
            <motion.li
              key={role.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-32px" }}
              transition={calmTween(0.35)}
              className={`grid gap-3 py-8 sm:grid-cols-[minmax(0,1fr)_11rem] sm:gap-8 ${
                index > 0 ? "border-t border-border" : ""
              }`}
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
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted sm:pt-2 sm:text-right">
                {role.startDate} — {role.endDate}
              </p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-6 border-t border-border pt-10">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            Education
          </p>
          <ul className="mt-6 border-t border-border">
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
                className={`grid gap-2 py-5 sm:grid-cols-[minmax(0,1fr)_6rem] sm:items-baseline sm:gap-8 ${
                  index > 0 ? "border-t border-border" : ""
                }`}
              >
                <div className="min-w-0">
                  <p className="font-medium text-foreground">{item.school}</p>
                  <p className="mt-0.5 text-sm text-muted">{item.credential}</p>
                  <p className="mt-1.5 text-xs text-muted">
                    {educationMeta(item)}
                  </p>
                </div>
                {item.score ? (
                  <p className="font-mono text-sm font-medium tabular-nums text-accent sm:text-right">
                    {item.score}
                  </p>
                ) : (
                  <span className="hidden sm:block" />
                )}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
