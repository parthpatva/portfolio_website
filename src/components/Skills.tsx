"use client";

import { motion, useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { calmTween } from "@/lib/motion";
import { stickerDot, stickerWash } from "@/lib/stickers";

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
          tone={2}
        />

        <div className="space-y-10 sm:space-y-12">
          {portfolio.skillGroups.map((group, index) => (
            <motion.article
              key={group.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-48px" }}
              transition={{
                ...calmTween(0.4),
                delay: prefersReducedMotion ? 0 : index * 0.04,
              }}
              className="surface p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="size-2.5 rounded-full"
                  style={{ background: stickerDot(index) }}
                  aria-hidden
                />
                <h3 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  {group.title}
                </h3>
              </div>
              <p className="mt-2 max-w-2xl text-base text-muted">
                {group.description}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill, skillIndex) => (
                  <li
                    key={skill}
                    className="sticker"
                    style={{
                      background: stickerWash(index + skillIndex),
                    }}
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
