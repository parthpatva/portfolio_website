"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { appleSpring, appleTween } from "@/lib/motion";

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
  const listRef = useRef<HTMLOListElement>(null);
  const roles = [...portfolio.experience].sort(
    (a, b) => startSortKey(b.startDate) - startSortKey(a.startDate),
  );
  const education = [...portfolio.education].sort(
    (a, b) => educationSortKey(b) - educationSortKey(a),
  );
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.85", "end 0.35"],
  });
  const progress = useSpring(scrollYProgress, appleSpring);
  const fillScale = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0, 1],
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
        />
        <h2 id="experience-heading" className="sr-only">
          Experience
        </h2>

        <div className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute top-3 bottom-3 left-[4.5px] w-px overflow-hidden bg-border"
          >
            <motion.div
              style={{ scaleY: fillScale }}
              className="h-full w-full origin-top bg-accent will-change-transform"
            />
          </div>

          <ol ref={listRef} className="space-y-0">
            {roles.map((role) => (
              <motion.li
                key={role.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={appleTween(0.75)}
                className="grid grid-cols-[0.625rem_minmax(0,1fr)] gap-x-5 pb-10 last:pb-0 sm:gap-x-6"
              >
                <span
                  aria-hidden
                  className="mt-2 size-2.5 shrink-0 rounded-full border border-accent bg-background shadow-[0_0_0_4px_color-mix(in_oklab,var(--accent)_18%,transparent)]"
                />
                <div className="apple-card min-w-0 rounded-[1.5rem] border border-border bg-elevated/35 p-5 sm:p-6">
                  <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-8">
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                        {role.role}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        {role.company} · {role.location}
                      </p>
                    </div>
                    <p className="text-xs font-medium tracking-wide text-muted">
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

        <div className="mt-16 border-t border-border pt-12">
          <p className="text-sm font-medium tracking-wide text-accent">
            Education
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {education.map((item, index) => (
              <motion.li
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  ...appleTween(0.7),
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                }}
                className="rounded-[1.25rem] border border-border bg-elevated/60 p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium text-foreground">{item.school}</p>
                  {item.score ? (
                    <p className="shrink-0 text-sm font-semibold tabular-nums text-accent">
                      {item.score}
                    </p>
                  ) : null}
                </div>
                <p className="mt-1 text-sm text-muted">{item.credential}</p>
                <p className="mt-3 text-xs font-medium tracking-wide text-muted">
                  {educationMeta(item)}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
