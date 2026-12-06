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

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-10 lg:col-span-7">
            {portfolio.skillGroups.map((group, index) => (
              <motion.article
                key={group.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-32px" }}
                transition={{
                  ...calmTween(0.35),
                  delay: prefersReducedMotion ? 0 : index * 0.03,
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
                    {group.title}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    {group.description}
                  </p>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="chip text-sm text-foreground">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>

          <motion.aside
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-32px" }}
            transition={calmTween(0.35)}
            className="lg:col-span-5"
          >
            <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
              Certificates
            </h3>
            <ul className="mt-5 divide-y divide-dashed divide-border border-t border-dashed border-border">
              {portfolio.certifications.map((item, index) => (
                <motion.li
                  key={item}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 6 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    ...calmTween(0.35),
                    delay: prefersReducedMotion ? 0 : index * 0.03,
                  }}
                  className="py-3.5 text-sm leading-relaxed text-foreground"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
