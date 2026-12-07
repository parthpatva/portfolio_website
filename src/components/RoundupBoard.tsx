"use client";

import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { RoundupItem } from "@/data/roundups";
import { calmTween } from "@/lib/motion";

const TONES = ["sky", "teal", "amber", "slate", "forest", "coral"] as const;

function padIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

function tileSpan(index: number, total: number) {
  if (index === 0) return "hero";
  /* Last three span 2 so a 4×4 board closes flush (10-up layout). */
  if (total >= 8 && index >= total - 3) return "wide";
  return "cell";
}

interface RoundupBoardProps {
  items: RoundupItem[];
  weekKey: string;
}

/** All stories visible at once — fixed mosaic, no scroll / show-more. */
export function RoundupBoard({ items, weekKey }: RoundupBoardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.ol
      key={weekKey}
      className="roundup-board"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={calmTween(0.35)}
      style={{ "--board-count": items.length } as CSSProperties}
    >
      {items.map((item, index) => {
        const tone = TONES[index % TONES.length];
        const span = tileSpan(index, items.length);

        return (
          <li
            key={item.url}
            className={`roundup-tile roundup-tile--${tone} roundup-tile--${span}`}
          >
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="roundup-tile__link"
            >
              <div className="roundup-tile__top">
                <span className="roundup-tile__index" aria-hidden>
                  {padIndex(index)}
                </span>
                <span className="roundup-tile__kind">
                  {item.kind === "paper" ? "Paper" : "News"}
                </span>
              </div>

              <h3 className="roundup-tile__title">{item.headline}</h3>

              <p className="roundup-tile__source">
                {item.source}
                {item.tags?.[0] ? ` · ${item.tags[0]}` : ""}
              </p>

              <div className="roundup-tile__reveal">
                <p className="roundup-tile__why">
                  <span className="roundup-tile__why-label">Why</span>
                  {item.whyMe}
                </p>
              </div>

              <span className="roundup-tile__open" aria-hidden>
                Open
                <ArrowUpRight className="size-3.5" />
              </span>
            </a>
          </li>
        );
      })}
    </motion.ol>
  );
}
