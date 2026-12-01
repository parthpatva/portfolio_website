"use client";

import { motion, useReducedMotion } from "framer-motion";

const themes: Record<
  string,
  { a: string; b: string; c: string; label: string }
> = {
  "trade-finance": {
    a: "#0a1628",
    b: "#1d4ed8",
    c: "#38bdf8",
    label: "TF",
  },
  retail360: {
    a: "#07131f",
    b: "#0369a1",
    c: "#7dd3fc",
    label: "R360",
  },
  "banking-onboarding": {
    a: "#0b1220",
    b: "#1e40af",
    c: "#93c5fd",
    label: "KYC",
  },
  onethrive: {
    a: "#0c1020",
    b: "#2563eb",
    c: "#60a5fa",
    label: "OT",
  },
  "geo-analytics": {
    a: "#061018",
    b: "#0e7490",
    c: "#67e8f9",
    label: "GEO",
  },
  "mpt-optimizer": {
    a: "#0a0f1a",
    b: "#1d4ed8",
    c: "#a5b4fc",
    label: "MPT",
  },
  "ai-glasses": {
    a: "#090d16",
    b: "#4338ca",
    c: "#818cf8",
    label: "CV",
  },
};

const fallback = {
  a: "#0a0c12",
  b: "#1e3a8a",
  c: "#60a5fa",
  label: "PR",
};

export function ProjectVisual({
  projectId,
  title,
  className = "",
}: {
  projectId: string;
  title: string;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const theme = themes[projectId] ?? fallback;

  return (
    <div
      className={`relative isolate overflow-hidden bg-[#07090f] ${className}`}
      aria-hidden
    >
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 70% at 20% 20%, ${theme.b}55, transparent 55%),
            radial-gradient(ellipse 70% 60% at 85% 75%, ${theme.c}40, transparent 50%),
            linear-gradient(145deg, ${theme.a}, #05070c 60%)
          `,
        }}
      />

      <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <motion.div
        className="absolute -left-10 top-1/4 size-40 rounded-full blur-3xl"
        style={{ background: theme.b }}
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 30, -10, 0], y: [0, -20, 10, 0], opacity: [0.35, 0.55, 0.4, 0.35] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-8 bottom-0 size-48 rounded-full blur-3xl"
        style={{ background: theme.c }}
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, -24, 12, 0], y: [0, 18, -8, 0], opacity: [0.3, 0.5, 0.35, 0.3] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute inset-x-[-20%] top-1/2 h-px origin-left bg-gradient-to-r from-transparent via-white/50 to-transparent"
        animate={
          prefersReducedMotion
            ? undefined
            : { rotate: [ -8, 8, -8 ], opacity: [0.2, 0.55, 0.2] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute left-[12%] top-[22%] h-24 w-40 rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-sm"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, -10, 0], rotate: [-2, 1, -2] }
        }
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="m-3 h-2 w-1/2 rounded-full bg-white/25" />
        <div className="mx-3 mt-2 h-2 w-3/4 rounded-full bg-white/15" />
        <div className="mx-3 mt-2 h-8 rounded-lg bg-gradient-to-r from-white/10 to-transparent" />
      </motion.div>

      <motion.div
        className="absolute right-[14%] bottom-[18%] h-28 w-28 rounded-full border border-white/20"
        animate={
          prefersReducedMotion ? undefined : { rotate: 360, scale: [1, 1.06, 1] }
        }
        transition={{
          rotate: { duration: 18, repeat: Infinity, ease: "linear" },
          scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <div
          className="absolute inset-3 rounded-full border border-dashed border-white/25"
          style={{ borderColor: `${theme.c}88` }}
        />
        <div
          className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: theme.c }}
        />
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.2em] text-white/45">
            {theme.label}
          </p>
          <p className="mt-1 max-w-[14rem] truncate text-sm font-medium text-white/80">
            {title}
          </p>
        </div>
        <motion.span
          className="size-2 rounded-full"
          style={{ background: theme.c }}
          animate={
            prefersReducedMotion ? undefined : { opacity: [0.35, 1, 0.35] }
          }
          transition={{ duration: 2.2, repeat: Infinity }}
        />
      </div>
    </div>
  );
}
