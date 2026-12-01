"use client";

import { motion, useReducedMotion } from "framer-motion";
import { appleTween } from "@/lib/motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={appleTween(0.9)}
      className="mb-14 max-w-3xl sm:mb-16"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
        {eyebrow}
      </p>
      <h2 className="font-display mt-4 text-[clamp(2rem,5vw,3.5rem)] font-semibold tracking-tightest text-foreground text-balance">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
