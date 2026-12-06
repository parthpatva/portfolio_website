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

        <div className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute top-3 bottom-3 left-[4.5px] w-px border-l border-dashed border-border"
          />

          <ol className="space-y-0">
            {roles.map((role) => (
              <motion.li
                key={role.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-32px" }}
                transition={calmTween(0.35)}
                className="grid grid-cols-[0.625rem_minmax(0,1fr)] gap-x-5 pb-10 last:pb-0 sm:gap-x-6"
              >
                <span
                  aria-hidden
                  className="mt-2.5 ml-px size-2 shrink-0 rotate-45 border border-accent bg-background"
                />
                <div className="min-w-0">
                  <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-8">
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                        {role.role}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        {role.company} · {role.location}
                      </p>
                    </div>
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                      {role.startDate} — {role.endDate}
                    </p>
                  </div>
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
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="mt-14 border-t border-dashed border-border pt-10">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            Education
          </p>
          <ul className="mt-6 divide-y divide-border border-t border-border">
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
                className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div className="min-w-0">
                  <p className="font-medium text-foreground">{item.school}</p>
                  <p className="mt-0.5 text-sm text-muted">{item.credential}</p>
                  <p className="mt-1.5 text-xs text-muted">
                    {educationMeta(item)}
                  </p>
                </div>
                {item.score ? (
                  <p className="shrink-0 text-sm font-mono font-medium tabular-nums text-accent">
                    {item.score}
                  </p>
                ) : null}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
