"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { calmTween, instantTween } from "@/lib/motion";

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

        <ol className="timeline">
          {roles.map((role, index) => (
            <RoleRow
              key={role.id}
              role={role}
              index={index}
              prefersReducedMotion={Boolean(prefersReducedMotion)}
              defaultOpen={index === 0}
            />
          ))}
        </ol>

        <div className="mt-6">
          <p className="section-kicker">
            <span className="section-kicker__mark" aria-hidden />
            <span>Education</span>
          </p>
          <ul className="mt-3 space-y-2">
            {education.map((item, index) => (
              <motion.li
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  ...calmTween(0.2),
                  delay: prefersReducedMotion ? 0 : index * 0.015,
                }}
                className="surface-lift site-grid items-baseline px-4 py-3.5"
              >
                <div className="col-span-12 min-w-0 lg:col-span-5">
                  <p className="text-[1.05rem] font-semibold tracking-tight text-foreground sm:text-lg">
                    {item.school}
                  </p>
                  <p className="mt-0.5 text-[length:var(--text-sm)] text-muted">
                    {item.credential}
                  </p>
                </div>
                <p className="col-span-12 mt-1 text-[length:var(--text-sm)] text-muted lg:col-span-4 lg:mt-0">
                  {educationMeta(item)}
                </p>
                <p className="col-span-12 mt-1 text-[length:var(--text-sm)] font-medium tabular-nums text-foreground lg:col-span-3 lg:mt-0 lg:text-right">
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

function RoleRow({
  role,
  index,
  prefersReducedMotion,
  defaultOpen,
}: {
  role: (typeof portfolio.experience)[number];
  index: number;
  prefersReducedMotion: boolean;
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [first, ...rest] = role.bullets;

  return (
    <motion.li
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-32px" }}
      transition={{
        ...calmTween(0.22),
        delay: prefersReducedMotion ? 0 : index * 0.015,
      }}
      className="timeline__item"
    >
      <span className="timeline__dot" aria-hidden />
      <div className="surface-lift site-grid px-4 py-4 sm:px-5">
        <div className="col-span-12 min-w-0 lg:col-span-4">
          <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-[color:var(--accent-2)] uppercase">
            {role.company}
          </p>
          <h3 className="mt-1 text-xl font-semibold tracking-tight text-foreground sm:text-[1.35rem]">
            {role.role}
          </h3>
          <p className="mt-1 text-[length:var(--text-sm)] text-muted">
            {role.location}
          </p>
        </div>

        <div className="col-span-12 mt-3 lg:col-span-5 lg:mt-0">
          <p className="text-[length:var(--text-sm)] leading-relaxed text-muted sm:text-[0.95rem]">
            {first}
          </p>
          <AnimatePresence initial={false}>
            {open && rest.length > 0 ? (
              <motion.ul
                key="more"
                initial={
                  prefersReducedMotion ? false : { opacity: 0, height: 0 }
                }
                animate={{ opacity: 1, height: "auto" }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, height: 0 }
                }
                transition={
                  prefersReducedMotion ? instantTween : calmTween(0.2)
                }
                className="mt-2 space-y-1.5 overflow-hidden"
              >
                {rest.map((bullet) => (
                  <li
                    key={bullet}
                    className="text-[length:var(--text-sm)] leading-relaxed text-muted sm:text-[0.95rem]"
                  >
                    {bullet}
                  </li>
                ))}
              </motion.ul>
            ) : null}
          </AnimatePresence>
          {rest.length > 0 ? (
            <button
              type="button"
              className="link-quiet mt-2.5"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Hide details" : "Show details"}
            </button>
          ) : null}
        </div>

        <p className="col-span-12 mt-3 text-[length:var(--text-sm)] tabular-nums text-muted lg:col-span-3 lg:mt-0 lg:text-right">
          {role.startDate} — {role.endDate}
        </p>
      </div>
    </motion.li>
  );
}
