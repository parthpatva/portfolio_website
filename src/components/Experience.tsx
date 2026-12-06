"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { calmTween, instantTween } from "@/lib/motion";
import { stickerDot, stickerWash, tonePanel } from "@/lib/stickers";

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
          tone={0}
        />

        <ol className="space-y-3 sm:space-y-3.5">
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

        <div className="mt-8">
          <div className="mb-3 flex items-center gap-3">
            <span
              className="inline-flex h-7 items-center rounded-md px-2.5 text-[0.7rem] font-bold tracking-[0.14em] uppercase"
              style={{
                background: stickerWash(2),
                color: stickerDot(2),
                boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${stickerDot(2)} 18%, transparent)`,
              }}
            >
              Education
            </span>
            <span
              className="h-px flex-1 max-w-[3.5rem]"
              style={{
                background: `color-mix(in oklab, ${stickerDot(2)} 40%, transparent)`,
              }}
              aria-hidden
            />
          </div>

          <ul className="space-y-2.5">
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
                className="tone-block site-grid items-baseline rounded-soft-md px-4 py-3.5 sm:px-5"
                style={tonePanel(index + 2)}
              >
                <div className="col-span-12 min-w-0 lg:col-span-5">
                  <p className="font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                    {item.school}
                  </p>
                  <p className="mt-0.5 text-[length:var(--text-sm)] font-medium text-foreground/75">
                    {item.credential}
                  </p>
                </div>
                <p className="col-span-12 mt-1 text-[length:var(--text-sm)] text-foreground/65 lg:col-span-4 lg:mt-0">
                  {educationMeta(item)}
                </p>
                <p className="col-span-12 mt-1 text-[length:var(--text-sm)] font-semibold tabular-nums text-foreground lg:col-span-3 lg:mt-0 lg:text-right">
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
  const ink = stickerDot(index);

  return (
    <motion.li
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-32px" }}
      transition={{
        ...calmTween(0.22),
        delay: prefersReducedMotion ? 0 : index * 0.015,
      }}
      className="tone-block site-grid rounded-soft-md px-4 py-4 sm:px-5 sm:py-5"
      style={tonePanel(index)}
    >
      <div className="col-span-12 min-w-0 lg:col-span-4">
        <p
          className="text-[0.7rem] font-bold tracking-[0.12em] uppercase"
          style={{ color: ink }}
        >
          {role.company}
        </p>
        <h3 className="font-display mt-1 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          {role.role}
        </h3>
        <p className="mt-1 text-[length:var(--text-sm)] font-medium text-foreground/65">
          {role.location}
        </p>
      </div>

      <div className="col-span-12 mt-3 lg:col-span-5 lg:mt-0">
        <p className="text-[length:var(--text-sm)] leading-relaxed text-foreground/80 sm:text-[0.95rem]">
          {first}
        </p>
        <AnimatePresence initial={false}>
          {open && rest.length > 0 ? (
            <motion.ul
              key="more"
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0 }
              }
              transition={prefersReducedMotion ? instantTween : calmTween(0.2)}
              className="mt-2 space-y-1.5 overflow-hidden"
            >
              {rest.map((bullet) => (
                <li
                  key={bullet}
                  className="text-[length:var(--text-sm)] leading-relaxed text-foreground/75 sm:text-[0.95rem]"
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
            className="mt-2.5 text-[length:var(--text-sm)] font-bold"
            style={{ color: ink }}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Hide details" : "Show details"}
          </button>
        ) : null}
      </div>

      <p className="col-span-12 mt-3 text-[length:var(--text-sm)] font-semibold tabular-nums text-foreground lg:col-span-3 lg:mt-0 lg:text-right">
        {role.startDate} — {role.endDate}
      </p>
    </motion.li>
  );
}
