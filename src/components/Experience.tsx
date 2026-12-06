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

        <ol className="divide-y divide-border border-y border-border">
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
              className="site-grid py-5 sm:py-6"
            >
              <div className="col-span-12 flex items-center gap-2 lg:col-span-4">
                <span
                  className="size-2 shrink-0 rounded-full"
                  style={{ background: stickerDot(index) }}
                  aria-hidden
                />
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                    {role.role}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted">
                    {role.company} · {role.location}
                  </p>
                </div>
              </div>

              <ul className="col-span-12 mt-3 space-y-1.5 lg:col-span-5 lg:mt-0">
                {role.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="text-sm leading-relaxed text-muted sm:text-[0.95rem]"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>

              <p className="col-span-12 mt-2 text-sm tabular-nums text-muted lg:col-span-3 lg:mt-0 lg:text-right">
                {role.startDate} — {role.endDate}
              </p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-8">
          <p className="rail-label">
            <span
              className="rail-dot"
              style={{ background: "var(--sticker-mint)" }}
              aria-hidden
            />
            Education
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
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
                className="site-grid items-baseline py-4"
              >
                <div className="col-span-12 min-w-0 lg:col-span-5">
                  <p className="font-display text-base font-semibold tracking-tight text-foreground sm:text-lg">
                    {item.school}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">{item.credential}</p>
                </div>
                <p className="col-span-12 mt-1 text-sm text-muted lg:col-span-4 lg:mt-0">
                  {educationMeta(item)}
                </p>
                <p className="col-span-12 mt-1 text-sm tabular-nums text-muted lg:col-span-3 lg:mt-0 lg:text-right">
                  {item.score ?? ""}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
