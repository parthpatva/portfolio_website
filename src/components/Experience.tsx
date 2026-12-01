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
    stiffness: prefersReducedMotion ? 500 : 100,
    damping: prefersReducedMotion ? 50 : 30,
    restDelta: 0.001,
  });
  // Modern timeline: fill grows with scroll instead of a sliding marker
  const fillHeight = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? ["100%", "100%"] : ["0%", "100%"],
  );

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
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
            className="absolute top-2 bottom-2 left-[5px] w-px overflow-hidden bg-border sm:left-[7px]"
          >
            <motion.div
              style={{ height: fillHeight }}
              className="w-full origin-top bg-accent will-change-[height]"
            />
          </div>

          <ol ref={listRef} className="relative space-y-0 pl-8 sm:pl-10">
            {portfolio.experience.map((role, index) => (
              <motion.li
                key={role.id}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 18, filter: "blur(4px)" }
                }
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative pb-12 last:pb-0"
              >
                <span
                  aria-hidden
                  className="absolute top-2 -left-[1.85rem] size-2.5 rounded-full border border-accent bg-background sm:-left-[2.1rem]"
                />
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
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
                className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <div>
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
