"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { RoundupItem } from "@/data/roundups";
import { calmTween } from "@/lib/motion";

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
            ...calmTween(0.35),
            delay: prefersReducedMotion ? 0 : Math.min(index, 6) * 0.03,
          }}
          className={`roundup-story grid gap-2 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-4 ${
            compact ? "py-3.5" : "py-4 sm:py-5"
          }`}
        >
          <span
            className="font-display pt-0.5 text-xs tabular-nums tracking-wide text-muted"
            aria-hidden
          >
            {padIndex(index)}
          </span>

          <article className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.7rem] font-medium tracking-wide text-muted">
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
              className={`font-display mt-1.5 font-semibold tracking-tight text-foreground text-balance ${
                compact
                  ? "text-sm sm:text-base"
                  : "text-base leading-snug sm:text-lg"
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

            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
              {item.summary}
            </p>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground/80">
              <span className="font-medium text-muted">Why it matters — </span>
              {item.whyMe}
            </p>

            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:opacity-80"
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
