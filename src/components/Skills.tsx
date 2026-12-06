"use client";

import { motion, useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { calmTween } from "@/lib/motion";

export function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="site-section border-t border-border"
    >
      <div className="site-shell">
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills"
          description="Tools and areas I use in day-to-day work."
          headingId="skills-heading"
        />

        <ul className="border-t border-border">
          {portfolio.skillGroups.map((group, index) => (
            <motion.li
              key={group.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-32px" }}
              transition={{
                ...calmTween(0.35),
                delay: prefersReducedMotion ? 0 : index * 0.03,
              }}
              className={`grid gap-4 py-8 sm:grid-cols-[minmax(12rem,18rem)_minmax(0,1fr)] sm:gap-10 ${
                index > 0 ? "border-t border-border" : ""
              }`}
            >
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold leading-snug tracking-tight text-foreground sm:text-lg">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {group.description}
                </p>
              </div>
              <ul className="grid grid-cols-2 gap-2 self-start sm:grid-cols-3">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex min-h-9 items-center border border-border bg-elevated px-3 text-sm font-medium text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
