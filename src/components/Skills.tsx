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

        <ul className="geo-list">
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
              className="geo-row geo-row-split"
            >
              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-foreground">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {group.description}
                </p>
              </div>
              <ul className="geo-cells self-start">
                {group.skills.map((skill) => (
                  <li key={skill} className="geo-cell">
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
