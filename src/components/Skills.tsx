"use client";

import { motion, useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { calmTween } from "@/lib/motion";

const wash = [
  "var(--pastel-sky)",
  "var(--pastel-lavender)",
  "var(--pastel-mint)",
  "var(--pastel-peach)",
  "var(--pastel-rose)",
];

export function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="site-section"
    >
      <div className="site-shell">
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills"
          description="Tools and areas I use in day-to-day work."
          headingId="skills-heading"
        />

        <div className="space-y-16 sm:space-y-20">
          {portfolio.skillGroups.map((group, index) => (
            <motion.article
              key={group.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-48px" }}
              transition={{
                ...calmTween(0.45),
                delay: prefersReducedMotion ? 0 : index * 0.04,
              }}
              className="relative"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-x-4 -inset-y-6 -z-10 rounded-[2rem] opacity-50 sm:-inset-x-8"
                style={{
                  background: `radial-gradient(ellipse 80% 70% at 12% 40%, ${wash[index % wash.length]}, transparent 70%)`,
                }}
              />

              <h3 className="font-display text-[clamp(1.35rem,2.6vw,1.75rem)] font-semibold tracking-tight text-foreground">
                {group.title}
              </h3>
              <p className="mt-2 max-w-xl text-base text-muted sm:text-lg">
                {group.description}
              </p>

              <ul className="mt-7 flex flex-wrap gap-x-4 gap-y-3 sm:gap-x-5 sm:gap-y-3.5">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="font-display text-[1.05rem] font-medium tracking-tight text-foreground/80 sm:text-[1.2rem]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
