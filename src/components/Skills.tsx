"use client";

import { motion, useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Toolkit"
          title="Skills & certifications"
          description="A practical stack across AI/ML, analytics, and delivery — organized without vanity meters."
        />
        <h2 id="skills-heading" className="sr-only">
          Skills
        </h2>

        <div className="grid gap-10 sm:grid-cols-2">
          {portfolio.skills.map((category, index) => (
            <motion.article
              key={category.id}
              initial={
                prefersReducedMotion
                  ? false
                  : { y: 16, opacity: 0, filter: "blur(5px)" }
              }
              whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.45,
                delay: prefersReducedMotion ? 0 : index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <h3 className="font-display text-lg font-semibold text-foreground">
                {category.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{category.description}</p>
              <ul className="mt-5 space-y-2 border-t border-border pt-4">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-baseline justify-between gap-4 text-sm"
                  >
                    <span className="text-foreground">{skill}</span>
                    <span
                      aria-hidden
                      className="h-px flex-1 bg-border/80"
                    />
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <div className="mt-16 border-t border-border pt-12">
          <h3 className="font-display text-lg font-semibold text-foreground">
            Certifications
          </h3>
          <ul className="mt-5 columns-1 gap-x-10 sm:columns-2">
            {portfolio.certifications.map((cert) => (
              <li
                key={cert}
                className="mb-3 break-inside-avoid text-sm leading-relaxed text-muted"
              >
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
