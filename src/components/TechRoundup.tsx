"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { formatWeekLabel, getLatestRoundup } from "@/data/roundups";
import { appleTween } from "@/lib/motion";

export function TechRoundup() {
  const prefersReducedMotion = useReducedMotion();
  const latest = getLatestRoundup();

  if (!latest) return null;

  return (
    <section
      id="roundup"
      aria-labelledby="roundup-heading"
      className="border-t border-border"
    >
      <div className="site-shell py-10 sm:py-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={appleTween(0.35)}
          className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="max-w-lg">
            <p className="text-sm text-muted">
              Weekly · {formatWeekLabel(latest.weekOf)}
            </p>
            <h2
              id="roundup-heading"
              className="font-display mt-1 text-xl font-semibold tracking-tight text-foreground sm:text-[1.35rem]"
            >
              This week’s tech briefing
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {latest.items.length} linked stories from the wider tech feed.
            </p>
          </div>

          <Link
            href="/roundup"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-border bg-elevated px-4 text-sm font-semibold text-foreground hover:border-foreground/25 sm:self-auto"
          >
            Open roundup
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
