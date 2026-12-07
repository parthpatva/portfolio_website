"use client";

import { useMemo, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { RoundupItem } from "@/data/roundups";
import { calmSpring, calmTween } from "@/lib/motion";

const TONES = ["sky", "teal", "amber", "slate", "forest", "coral"] as const;

type Filter = "all" | "news" | "paper";

function padIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

interface RoundupStoriesProps {
  items: RoundupItem[];
  /** @deprecated use dense — kept for call-site compatibility */
  compact?: boolean;
  /** Tight rows for long-term edition volume */
  dense?: boolean;
}

/** Dense interactive list — filters + expand-in-place notes. */
export function RoundupStories({
  items,
  compact = false,
  dense = compact,
}: RoundupStoriesProps) {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("all");
  const [openUrl, setOpenUrl] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((item) => item.kind === filter);
  }, [filter, items]);

  const newsCount = items.filter((item) => item.kind === "news").length;
  const paperCount = items.filter((item) => item.kind === "paper").length;

  return (
    <div className="briefing-shell">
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
                onClick={() => {
                  setFilter(tab.id);
                  setOpenUrl(null);
                }}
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

      <AnimatePresence mode="popLayout" initial={false}>
        <motion.ol
          key={filter}
          className={`briefing${dense ? " is-dense" : ""}`}
          initial={prefersReducedMotion ? false : { opacity: 0.35, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
          transition={calmTween(0.22)}
        >
          {filtered.map((item, index) => {
            const tone = TONES[index % TONES.length];
            const expanded = openUrl === item.url;

            return (
              <motion.li
                key={item.url}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, scale: 0.98 }
                }
                transition={{
                  ...calmTween(0.22),
                  delay: prefersReducedMotion ? 0 : Math.min(index, 8) * 0.02,
                }}
                className={`briefing-row briefing-row--${tone}${
                  dense ? " is-dense" : ""
                }${expanded ? " is-open" : ""}`}
              >
                <div className="briefing-row__hit">
                  <p className="briefing-row__index" aria-hidden>
                    {padIndex(index)}
                  </p>

                  <div className="briefing-row__main">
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

                    <AnimatePresence initial={false}>
                      {expanded ? (
                        <motion.div
                          key="note"
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={
                            prefersReducedMotion
                              ? undefined
                              : { opacity: 0, height: 0 }
                          }
                          transition={calmTween(0.22)}
                          className="briefing-row__note"
                        >
                          <p className="briefing-row__why">
                            <span className="font-semibold opacity-80">
                              Why —{" "}
                            </span>
                            {item.whyMe}
                          </p>
                          <p className="briefing-row__summary">
                            {item.summary}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>

                  <div className="briefing-row__actions">
                    <button
                      type="button"
                      className="briefing-row__toggle"
                      aria-expanded={expanded}
                      onClick={() =>
                        setOpenUrl((current) =>
                          current === item.url ? null : item.url,
                        )
                      }
                    >
                      Why
                      <ChevronDown
                        className={`size-3.5 transition ${
                          expanded ? "rotate-180" : ""
                        }`}
                        aria-hidden
                      />
                    </button>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="briefing-row__open"
                    >
                      Open
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </a>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </motion.ol>
      </AnimatePresence>

      {filtered.length === 0 ? (
        <p className="type-body-sm mt-3 text-muted">
          No stories in this filter.
        </p>
      ) : null}
    </div>
  );
}
