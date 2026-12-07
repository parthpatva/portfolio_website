"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { RoundupItem } from "@/data/roundups";
import { calmSpring, calmTween } from "@/lib/motion";

const TONES = ["sky", "teal", "amber", "slate", "forest", "coral"] as const;

type Filter = "all" | "news" | "paper";

function padIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

interface RoundupStoriesProps {
  items: RoundupItem[];
  compact?: boolean;
}

/** Interactive briefing — filters, whole-row links, hover reveal. */
export function RoundupStories({
  items,
  compact = false,
}: RoundupStoriesProps) {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((item) => item.kind === filter);
  }, [filter, items]);

  const newsCount = items.filter((item) => item.kind === "news").length;
  const paperCount = items.filter((item) => item.kind === "paper").length;

  return (
    <div className="briefing-shell">
      {!compact ? (
        <LayoutGroup id="roundup-filter">
          <div
            className="briefing-filters"
            role="tablist"
            aria-label="Filter stories"
          >
            {(
              [
                { id: "all", label: "All", count: items.length },
                { id: "news", label: "News", count: newsCount },
                { id: "paper", label: "Papers", count: paperCount },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`briefing-filter${active ? " is-active" : ""}`}
                  onClick={() => setFilter(tab.id)}
                >
                  {active ? (
                    <motion.span
                      layoutId="briefing-filter-pill"
                      className="briefing-filter__pill"
                      transition={
                        prefersReducedMotion ? { duration: 0 } : calmSpring
                      }
                    />
                  ) : null}
                  <span className="briefing-filter__label">
                    {tab.label}
                    <span className="briefing-filter__count">{tab.count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      ) : null}

      <AnimatePresence mode="popLayout" initial={false}>
        <motion.ol
          key={filter}
          className="briefing"
          initial={prefersReducedMotion ? false : { opacity: 0.35, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
          transition={calmTween(0.28)}
        >
          {filtered.map((item, index) => {
            const tone = TONES[index % TONES.length];
            const isLead = !compact && filter === "all" && index === 0;

            return (
              <motion.li
                key={item.url}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }
                }
                transition={{
                  ...calmTween(0.28),
                  delay: prefersReducedMotion ? 0 : Math.min(index, 6) * 0.03,
                }}
                whileHover={
                  prefersReducedMotion ? undefined : { y: -3, scale: 1.008 }
                }
                whileTap={prefersReducedMotion ? undefined : { scale: 0.995 }}
                className={`briefing-row briefing-row--${tone}${
                  isLead ? " is-lead" : ""
                }${compact ? " is-compact" : ""}`}
              >
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="briefing-row__hit"
                >
                  <span className="briefing-row__sheen" aria-hidden />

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
                      {item.headline}
                    </h3>

                    <p className="briefing-row__why">
                      <span className="font-semibold opacity-80">Why — </span>
                      {item.whyMe}
                    </p>

                    {!compact ? (
                      <div className="briefing-row__extra">
                        <p className="briefing-row__summary">{item.summary}</p>
                      </div>
                    ) : null}
                  </article>

                  <span className="briefing-row__open">
                    {item.kind === "paper" ? "Paper" : "Article"}
                    <ArrowUpRight
                      className="briefing-row__arrow size-3.5"
                      aria-hidden
                    />
                  </span>
                </a>
              </motion.li>
            );
          })}
        </motion.ol>
      </AnimatePresence>

      {filtered.length === 0 ? (
        <p className="type-body-sm mt-4 text-muted">
          No stories in this filter.
        </p>
      ) : null}
    </div>
  );
}
