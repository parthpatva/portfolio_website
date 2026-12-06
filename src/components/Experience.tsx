"use client";

import { motion, useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { calmTween } from "@/lib/motion";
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
          tone={3}
        />

        <ol className="max-w-3xl space-y-12">
          {roles.map((role, index) => (
            <motion.li
              key={role.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-32px" }}
              transition={{
                ...calmTween(0.4),
                delay: prefersReducedMotion ? 0 : index * 0.03,
              }}
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="font-display flex items-center gap-2.5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  <span
                    className="mt-1 size-2.5 shrink-0 rounded-full"
                    style={{ background: stickerDot(index) }}
                    aria-hidden
                  />
                  {role.role}
                </h3>
                <p className="shrink-0 text-sm text-muted">
                  {role.startDate} — {role.endDate}
                </p>
              </div>
              <p className="mt-1 text-base text-muted">
                {role.company} · {role.location}
              </p>
              <ul className="mt-4 space-y-2">
                {role.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="text-base leading-relaxed text-muted"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>

        <div className="mt-20">
          <p className="text-sm font-semibold text-muted">Education</p>
          <ul className="mt-8 max-w-3xl space-y-8">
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
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <p className="font-display text-lg font-semibold tracking-tight text-foreground">
                    {item.school}
                  </p>
                  {item.score ? (
                    <p className="shrink-0 text-sm tabular-nums text-muted">
                      {item.score}
                    </p>
                  ) : null}
                </div>
                <p className="mt-1 text-base text-muted">{item.credential}</p>
                <p className="mt-1.5 text-sm text-muted">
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
