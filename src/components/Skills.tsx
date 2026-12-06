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
          title="Skills & certificates"
          description="Tools and areas I use in day-to-day work."
          headingId="skills-heading"
        />

        {/* Equal columns, shared top edge, shared row rhythm */}
        <div className="grid items-start gap-10 border-t border-border pt-10 lg:grid-cols-2 lg:gap-0">
          {/* Skills */}
          <div className="lg:border-r lg:border-border lg:pr-10">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
              Skills
            </p>
            <ul className="mt-6">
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
                  className={`py-7 ${index > 0 ? "border-t border-border" : "pt-0"} ${
                    index === portfolio.skillGroups.length - 1 ? "pb-0" : ""
                  }`}
                >
                  <h3 className="font-display text-base font-bold leading-snug tracking-tight text-foreground sm:text-lg">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {group.description}
                  </p>
                  {/* Fixed columns so chips form a grid, not a jagged wrap */}
                  <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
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

          {/* Certificates — same top label rhythm */}
          <div className="lg:pl-10">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
              Certificates
            </p>
            <motion.ul
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-32px" }}
              transition={calmTween(0.35)}
              className="mt-6"
            >
              {portfolio.certifications.map((item, index) => (
                <li
                  key={item}
                  className={`flex min-h-[3.25rem] items-center border-border py-3.5 text-sm leading-snug text-foreground ${
                    index > 0 ? "border-t" : ""
                  }`}
                >
                  {item}
                </li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
}
