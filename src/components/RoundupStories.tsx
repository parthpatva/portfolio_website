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

/** Two-up story board — fills the shell without stretching a single column. */
export function RoundupStories({
  items,
  compact = false,
}: RoundupStoriesProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <ol className="roundup-board">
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
          className={`roundup-story${compact ? " is-compact" : ""}`}
        >
          <span className="roundup-story__index" aria-hidden>
            {padIndex(index)}
          </span>

          <article className="roundup-story__body">
            <div className="type-meta flex flex-wrap items-center gap-x-2 gap-y-1 tracking-wide">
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

            <h3 className="type-card text-foreground text-balance">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                {item.headline}
              </a>
            </h3>

            {!compact ? (
              <p className="type-body-sm text-muted">{item.summary}</p>
            ) : null}

            <p className="roundup-story__why">
              <span className="font-medium text-muted">Why — </span>
              {item.whyMe}
            </p>

            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="roundup-story__link"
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
