"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function Experience() {
  const prefersReducedMotion = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.85", "end 0.35"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: prefersReducedMotion ? 400 : 130,
    damping: prefersReducedMotion ? 40 : 32,
    mass: 0.75,
    restDelta: 0.001,
  });
  const fillScale = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0, 1],
  );

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="site-section border-t border-border"
    >
      <div className="site-shell">
        <SectionHeading
          eyebrow="Path"
          title="Experience"
          description="Professional roles across FinTech engineering, founding, and analytics — plus a short note on education."
        />
        <h2 id="experience-heading" className="sr-only">
          Experience
        </h2>

        <div className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute top-3 bottom-3 left-[4.5px] w-px overflow-hidden bg-border"
          >
            <motion.div
              style={{ scaleY: fillScale }}
              className="h-full w-full origin-top bg-accent will-change-transform"
            />
          </div>

          <ol ref={listRef} className="space-y-0">
            {portfolio.experience.map((role, index) => (
              <motion.li
                key={role.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid grid-cols-[0.625rem_minmax(0,1fr)] gap-x-5 pb-12 last:pb-0 sm:gap-x-6"
              >
                <span
                  aria-hidden
                  className="mt-2 size-2.5 shrink-0 rounded-full border border-accent bg-background"
                />
                <div className="min-w-0">
                  <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-8">
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-semibold text-foreground">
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
                  <ul className="mt-4 max-w-2xl space-y-2">
                    {role.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="text-sm leading-relaxed text-muted"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="mt-16 border-t border-border pt-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            Education
          </p>
          <ul className="mt-6 space-y-5">
            {portfolio.education.map((item) => (
              <li
                key={item.id}
                className="grid gap-1 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-8"
              >
                <div className="min-w-0">
                  <p className="font-medium text-foreground">{item.school}</p>
                  <p className="mt-0.5 text-sm text-muted">{item.credential}</p>
                </div>
                <p className="font-mono text-xs tracking-wide text-muted">
                  {item.period}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
