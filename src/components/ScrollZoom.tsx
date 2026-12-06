"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { calmTween } from "@/lib/motion";

interface ScrollZoomProps {
  children: ReactNode;
  className?: string;
  /** Kept for API compatibility — no longer used for continuous scale. */
  from?: number;
  to?: number;
}

/**
 * One-shot enter motion. Continuous scroll-linked scale was making the
 * page feel laggy; this keeps a light premium reveal without jank.
 */
export function ScrollZoom({ children, className }: ScrollZoomProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-48px 0px" }}
      transition={calmTween(0.45)}
    >
      {children}
    </motion.div>
  );
}
