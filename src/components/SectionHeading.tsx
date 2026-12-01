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
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={appleTween(0.85)}
      className="mb-12 max-w-2xl sm:mb-14"
    >
      <p className="text-sm font-medium tracking-wide text-accent">{eyebrow}</p>
      <h2 className="font-display mt-3 text-[clamp(1.85rem,4vw,2.75rem)] font-semibold tracking-tightest text-foreground text-balance">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
