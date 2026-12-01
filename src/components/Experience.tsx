"use client";

import { motion, useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Career"
          title="Experience with measurable impact"
          description="Roles where shipping reliability, product outcomes, and team leverage mattered."
        />
        <h2 id="experience-heading" className="sr-only">
          Experience
        </h2>

        <ol className="relative space-y-0 border-l border-border pl-6 sm:pl-8">
          {portfolio.experience.map((role, index) => (
            <motion.li
              key={role.id}
              initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.35,
                delay: prefersReducedMotion ? 0 : index * 0.05,
              }}
              className="relative pb-12 last:pb-0"
            >
              <span
                aria-hidden
                className="absolute top-1.5 -left-[1.9rem] size-3 rounded-full border-2 border-accent bg-background sm:-left-[2.4rem]"
              />
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {role.role}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {role.company} · {role.location}
                  </p>
                </div>
                <p className="font-mono text-xs tracking-wide text-muted">
                  {role.startDate} — {role.endDate}
                </p>
              </div>
              <ul className="mt-4 space-y-2">
                {role.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="relative pl-4 text-sm leading-relaxed text-muted before:absolute before:top-2 before:left-0 before:size-1 before:rounded-full before:bg-accent"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
