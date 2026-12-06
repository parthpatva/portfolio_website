"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { RoundupItem } from "@/data/roundups";
import { appleTween } from "@/lib/motion";

function padIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

interface RoundupStoriesProps {
  items: RoundupItem[];
  compact?: boolean;
}

/** Uniform story list — same rhythm every week, scales as editions grow. */
export function RoundupStories({
  items,
  compact = false,
}: RoundupStoriesProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <ol className="divide-y divide-border border-y border-border">
      {items.map((item, index) => (
        <motion.li
          key={item.url}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-28px" }}
          transition={{
            ...appleTween(0.35),
            delay: prefersReducedMotion ? 0 : Math.min(index, 6) * 0.03,
          }}
          className={`grid gap-3 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-6 ${
            compact ? "py-5" : "py-7 sm:py-8"
          }`}
        >
          <span
            className="font-display pt-0.5 text-sm font-medium tabular-nums tracking-wide text-muted"
            aria-hidden
          >
            {padIndex(index)}
          </span>

          <article className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-muted">
              <span className="uppercase">
                {item.kind === "paper" ? "Paper" : "News"}
              </span>
              <span aria-hidden className="text-border">
                /
              </span>
              <span>{item.source}</span>
              {item.tags?.[0] ? (
                <>
                  <span aria-hidden className="text-border">
                    /
                  </span>
                  <span>{item.tags[0]}</span>
                </>
              ) : null}
            </div>

            <h3
              className={`font-display mt-2 font-semibold tracking-tight text-foreground text-balance ${
                compact
                  ? "text-base sm:text-lg"
                  : "text-lg leading-snug sm:text-xl"
              }`}
            >
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                {item.headline}
              </a>
            </h3>

            <p
              className={`mt-2 max-w-2xl leading-relaxed text-muted ${
                compact ? "text-sm" : "text-sm sm:text-base"
              }`}
            >
              {item.summary}
            </p>

            <p
              className={`mt-3 max-w-2xl leading-relaxed text-foreground/80 ${
                compact ? "text-sm" : "text-sm"
              }`}
            >
              <span className="font-medium text-muted">Why it matters — </span>
              {item.whyMe}
            </p>

            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-2"
            >
              {item.kind === "paper" ? "Open paper" : "Open article"}
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </article>
        </motion.li>
      ))}
    </ol>
  );
}
