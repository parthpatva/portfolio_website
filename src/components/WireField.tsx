"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Abstract settlement / messaging rails — the visual signature of the site.
 * Decorative only; hidden from AT.
 */
export function WireField({
  className = "",
  animated = true,
}: {
  className?: string;
  animated?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const run = animated && !prefersReducedMotion;

  return (
    <svg
      className={className}
      viewBox="0 0 1200 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Horizontal rails */}
      {[120, 260, 400, 540, 680].map((y, i) => (
        <motion.path
          key={`rail-${y}`}
          d={`M40 ${y} H1160`}
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 10"
          initial={run ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 0.35 + (i % 3) * 0.08 }}
          transition={{
            duration: run ? 1.4 + i * 0.12 : 0,
            ease: [0.22, 1, 0.36, 1],
            delay: run ? 0.15 + i * 0.05 : 0,
          }}
        />
      ))}

      {/* Diagonal clearance hops */}
      <motion.path
        d="M180 120 L320 260 L180 400 L320 540 L180 680"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
        initial={run ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 0.55 }}
        transition={{ duration: run ? 1.8 : 0, ease: [0.22, 1, 0.36, 1], delay: run ? 0.35 : 0 }}
      />
      <motion.path
        d="M780 120 L920 260 L780 400 L920 540 L780 680"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
        initial={run ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 0.45 }}
        transition={{ duration: run ? 1.9 : 0, ease: [0.22, 1, 0.36, 1], delay: run ? 0.45 : 0 }}
      />
      <motion.path
        d="M480 120 L620 400 L480 680"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="square"
        initial={run ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 0.4 }}
        transition={{ duration: run ? 1.6 : 0, ease: [0.22, 1, 0.36, 1], delay: run ? 0.55 : 0 }}
      />

      {/* Nodes / clearance stamps */}
      {[
        [180, 120],
        [320, 260],
        [180, 400],
        [320, 540],
        [180, 680],
        [780, 120],
        [920, 260],
        [780, 400],
        [920, 540],
        [780, 680],
        [480, 120],
        [620, 400],
        [480, 680],
        [1160, 400],
        [40, 400],
      ].map(([x, y], i) => (
        <motion.rect
          key={`node-${x}-${y}`}
          x={x - 3.5}
          y={y - 3.5}
          width="7"
          height="7"
          transform={`rotate(45 ${x} ${y})`}
          fill="currentColor"
          initial={run ? { opacity: 0, scale: 0.4 } : false}
          animate={{ opacity: 0.7, scale: 1 }}
          transition={{
            duration: run ? 0.35 : 0,
            delay: run ? 0.7 + i * 0.03 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      ))}
    </svg>
  );
}
