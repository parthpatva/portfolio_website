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

/** Even board — columns/rows from count so every tile matches. */
function boardGeometry(count: number) {
  if (count <= 4) return { cols: 2, rows: Math.max(2, Math.ceil(count / 2)) };
  if (count <= 6) return { cols: 3, rows: 2 };
  if (count <= 8) return { cols: 4, rows: 2 };
  if (count <= 10) return { cols: 5, rows: 2 };
  if (count <= 12) return { cols: 4, rows: 3 };
  return { cols: 5, rows: Math.ceil(count / 5) };
}

interface RoundupBoardProps {
  items: RoundupItem[];
  weekKey: string;
}

export function RoundupBoard({ items, weekKey }: RoundupBoardProps) {
  const prefersReducedMotion = useReducedMotion();
  const { cols, rows } = boardGeometry(items.length);

  return (
    <motion.ol
      key={weekKey}
      className="roundup-board"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={calmTween(0.3)}
      style={
        {
          "--board-cols": cols,
          "--board-rows": rows,
          "--board-rows-mobile": Math.ceil(items.length / 2),
        } as CSSProperties
      }
    >
      {items.map((item, index) => {
        const tone = TONES[index % TONES.length];

        return (
          <li
            key={item.url}
            className={`roundup-tile roundup-tile--${tone}`}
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

              <div className="roundup-tile__foot">
                <p className="roundup-tile__source">
                  {item.source}
                  {item.tags?.[0] ? ` · ${item.tags[0]}` : ""}
                </p>
                <span className="roundup-tile__open" aria-hidden>
                  Open
                  <ArrowUpRight className="size-3.5" />
                </span>
              </div>

              <div className="roundup-tile__reveal">
                <p className="roundup-tile__why">
                  <span className="roundup-tile__why-label">Why</span>
                  {item.whyMe}
                </p>
              </div>
            </a>
          </li>
        );
      })}
    </motion.ol>
  );
}
