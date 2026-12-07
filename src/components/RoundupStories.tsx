"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { RoundupItem } from "@/data/roundups";
import { calmTween } from "@/lib/motion";

const TONES = ["sky", "teal", "amber", "slate", "forest", "coral"] as const;

function padIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

interface RoundupStoriesProps {
  items: RoundupItem[];
  compact?: boolean;
}

/** Briefing strips — lead story + washed rows, not a grid of document cards. */
export function RoundupStories({
  items,
  compact = false,
}: RoundupStoriesProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <ol className="briefing">
      {items.map((item, index) => {
        const tone = TONES[index % TONES.length];
        const isLead = !compact && index === 0;

        return (
          <motion.li
            key={item.url}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-24px" }}
            transition={{
              ...calmTween(0.32),
              delay: prefersReducedMotion ? 0 : Math.min(index, 7) * 0.035,
            }}
            className={`briefing-row briefing-row--${tone}${
              isLead ? " is-lead" : ""
            }${compact ? " is-compact" : ""}`}
          >
            <p className="briefing-row__index" aria-hidden>
              {padIndex(index)}
            </p>

            <article className="briefing-row__main">
              <div className="briefing-row__meta">
                <span className="briefing-row__kind">
                  {item.kind === "paper" ? "Paper" : "News"}
                </span>
                <span className="briefing-row__source">
                  {item.source}
                  {item.tags?.[0] ? ` · ${item.tags[0]}` : ""}
                </span>
              </div>

              <h3 className="briefing-row__title text-balance">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.headline}
                </a>
              </h3>

              <p className="briefing-row__why">
                <span className="font-semibold opacity-80">Why — </span>
                {item.whyMe}
              </p>
            </article>

            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="briefing-row__open"
            >
              {item.kind === "paper" ? "Paper" : "Article"}
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </motion.li>
        );
      })}
    </ol>
  );
}
