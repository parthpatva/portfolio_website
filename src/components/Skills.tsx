"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { appleTween } from "@/lib/motion";

export function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="site-section relative overflow-hidden border-t border-border"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-[-10%] left-[-8%] h-[22rem] w-[22rem] rounded-full bg-accent/10 blur-[110px]"
      />

      <div className="site-shell relative">
        <SectionHeading
          eyebrow="Capabilities"
          title="Top skills & certifications"
          description="The stack and credentials behind the trade-finance, banking, and AI work."
        />
        <h2 id="skills-heading" className="sr-only">
          Skills and certifications
        </h2>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-7">
            {portfolio.skillGroups.map((group, index) => (
              <motion.article
                key={group.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  ...appleTween(0.75),
                  delay: prefersReducedMotion ? 0 : index * 0.05,
                }}
                className="rounded-[1.5rem] border border-border bg-elevated/35 p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                    {group.title}
                  </h3>
                  <p className="text-sm text-muted">{group.description}</p>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-border bg-background/50 px-3.5 py-1.5 text-sm font-medium text-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>

          <motion.aside
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={appleTween(0.8)}
            className="lg:col-span-5"
          >
            <div className="h-full rounded-[1.5rem] border border-border bg-elevated/35 p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <Award className="size-4 text-accent" aria-hidden />
                <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                  Certifications
                </h3>
              </div>
              <ul className="mt-5 space-y-3">
                {portfolio.certifications.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: 12 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      ...appleTween(0.65),
                      delay: prefersReducedMotion ? 0 : index * 0.04,
                    }}
                    className="rounded-2xl border border-border/80 bg-background/40 px-4 py-3 text-sm leading-relaxed text-foreground"
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
