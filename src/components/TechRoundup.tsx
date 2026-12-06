"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatWeekLabel, getLatestRoundup } from "@/data/roundups";
import { ScrollZoom } from "@/components/ScrollZoom";

export function TechRoundup() {
  const latest = getLatestRoundup();

  if (!latest) return null;

  return (
    <section
      id="roundup"
      aria-labelledby="roundup-heading"
      className="site-section border-t border-border !py-12 sm:!py-14"
    >
      <div className="site-shell">
        <ScrollZoom
          from={0.97}
          to={1}
          className="grid items-end gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-10"
        >
          <div className="min-w-0 max-w-xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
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

          <Link
            href="/roundup"
            className="btn-secondary h-10 shrink-0 justify-self-start sm:justify-self-end"
          >
            Open roundup
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </ScrollZoom>
      </div>
    </section>
  );
}
