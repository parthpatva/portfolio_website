"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { formatWeekLabel, getLatestRoundup } from "@/data/roundups";
import { calmTween } from "@/lib/motion";

export function TechRoundup() {
  const prefersReducedMotion = useReducedMotion();
  const latest = getLatestRoundup();

  if (!latest) return null;

  return (
    <section
      id="roundup"
      aria-labelledby="roundup-heading"
      className="site-section border-t border-border !py-12 sm:!py-14"
    >
      <div className="site-shell">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={calmTween(0.35)}
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-lg">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              Weekly · {formatWeekLabel(latest.weekOf)}
            </p>
            <h2
              id="roundup-heading"
              className="font-display mt-2 text-[clamp(1.5rem,3vw,1.85rem)] font-bold tracking-tight text-foreground"
            >
              This week’s tech briefing
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {latest.items.length} linked stories from the wider tech feed.
            </p>
          </div>

          <Link href="/roundup" className="btn-secondary h-10 shrink-0 self-start sm:self-auto">
            Open roundup
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
