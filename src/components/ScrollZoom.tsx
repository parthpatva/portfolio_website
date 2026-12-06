"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

interface ScrollZoomProps {
  children: ReactNode;
  className?: string;
  /** Starting scale when entering from below (default 0.94) */
  from?: number;
  /** Ending scale in view (default 1) */
  to?: number;
}

/** Apple-style zoom-in as a block scrolls into view. */
export function ScrollZoom({
  children,
  className,
  from = 0.94,
  to = 1,
}: ScrollZoomProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [from, to]);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.55, 1, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [36, 0]);

  if (prefersReducedMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity, y }}
      className={`will-change-transform ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}
