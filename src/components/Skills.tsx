"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Cloud, Code2, Server, Wrench } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

const icons = {
  frontend: Code2,
  backend: Server,
  devops: Cloud,
  tools: Wrench,
} as const;

export function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Capabilities"
          title="A practical stack, organized by craft"
          description="No vanity meters—just the tools and domains I use to ship production software."
        />
        <h2 id="skills-heading" className="sr-only">
          Skills
        </h2>

        <div className="grid gap-6 sm:grid-cols-2">
          {portfolio.skills.map((category, index) => {
            const Icon =
              icons[category.id as keyof typeof icons] ?? Code2;
            const wide = index === 0 || index === portfolio.skills.length - 1;

            return (
              <motion.article
                key={category.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.35,
                  delay: prefersReducedMotion ? 0 : index * 0.04,
                }}
                className={`rounded-2xl border border-border bg-elevated p-6 ${
                  wide ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-background text-accent">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      {category.description}
                    </p>
                  </div>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-border bg-background/70 px-3 py-1.5 font-mono text-xs text-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
