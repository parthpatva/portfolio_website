"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import type { RoundupItem } from "@/data/roundups";
import { calmTween } from "@/lib/motion";

type Filter = "all" | "news" | "paper";

function padIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

interface RoundupBoardProps {
  items: RoundupItem[];
  weekKey: string;
}

/**
 * Master–detail briefing desk:
 * scan every headline, read Why/summary on the right, open the source.
 * Same pattern as mail / Linear — works for weekly equal-weight curation.
 */
export function RoundupBoard({ items, weekKey }: RoundupBoardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("all");
  const [activeUrl, setActiveUrl] = useState(items[0]?.url ?? "");

  useEffect(() => {
    setFilter("all");
    setActiveUrl(items[0]?.url ?? "");
  }, [weekKey, items]);

  const filtered = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((item) => item.kind === filter);
  }, [filter, items]);

  useEffect(() => {
    if (!filtered.some((item) => item.url === activeUrl)) {
      setActiveUrl(filtered[0]?.url ?? "");
    }
  }, [filtered, activeUrl]);

  const active =
    filtered.find((item) => item.url === activeUrl) ?? filtered[0];
  const activeIndex = filtered.findIndex((item) => item.url === active?.url);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (!filtered.length) return;

      if (event.key === "j" || event.key === "ArrowDown") {
        event.preventDefault();
        const next = Math.min(activeIndex + 1, filtered.length - 1);
        setActiveUrl(filtered[next].url);
      } else if (event.key === "k" || event.key === "ArrowUp") {
        event.preventDefault();
        const prev = Math.max(activeIndex - 1, 0);
        setActiveUrl(filtered[prev].url);
      } else if (event.key === "Enter" && active) {
        window.open(active.url, "_blank", "noopener,noreferrer");
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [filtered, activeIndex, active]);

  const newsCount = items.filter((item) => item.kind === "news").length;
  const paperCount = items.filter((item) => item.kind === "paper").length;

  return (
    <motion.div
      key={weekKey}
      className="roundup-desk"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={calmTween(0.25)}
    >
      <div className="roundup-desk__listpane">
        <div
          className="roundup-desk__filters"
          role="tablist"
          aria-label="Filter stories"
        >
          {(
            [
              { id: "all", label: "All", count: items.length },
              { id: "news", label: "News", count: newsCount },
              { id: "paper", label: "Papers", count: paperCount },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              className={`roundup-desk__filter${
                filter === tab.id ? " is-active" : ""
              }`}
              onClick={() => setFilter(tab.id)}
            >
              {tab.label}
              <span>{tab.count}</span>
            </button>
          ))}
        </div>

        <ol className="roundup-desk__list" role="listbox" aria-label="Stories">
          {filtered.map((item, index) => {
            const selected = item.url === active?.url;
            return (
              <li key={item.url}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  className={`roundup-desk__row${selected ? " is-active" : ""}`}
                  onClick={() => setActiveUrl(item.url)}
                >
                  <span className="roundup-desk__index" aria-hidden>
                    {padIndex(index)}
                  </span>
                  <span className="roundup-desk__row-copy">
                    <span className="roundup-desk__row-title">
                      {item.headline}
                    </span>
                    <span className="roundup-desk__row-meta">
                      {item.source}
                      {item.tags?.[0] ? ` · ${item.tags[0]}` : ""}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <p className="roundup-desk__hint">
          <kbd>J</kbd>/<kbd>K</kbd> move · <kbd>Enter</kbd> open source
        </p>
      </div>

      <div className="roundup-desk__detail" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {active ? (
            <motion.article
              key={active.url}
              className="roundup-desk__story"
              initial={prefersReducedMotion ? false : { opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, x: -6 }}
              transition={calmTween(0.2)}
            >
              <p className="roundup-desk__eyebrow">
                {padIndex(Math.max(activeIndex, 0))}
                <span aria-hidden> · </span>
                {active.kind === "paper" ? "Paper" : "News"}
                <span aria-hidden> · </span>
                {active.source}
              </p>

              <h2 className="roundup-desk__headline">{active.headline}</h2>

              {active.tags?.length ? (
                <ul className="roundup-desk__tags">
                  {active.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              ) : null}

              <div className="roundup-desk__block">
                <p className="roundup-desk__label">Why it matters</p>
                <p className="roundup-desk__why">{active.whyMe}</p>
              </div>

              <div className="roundup-desk__block">
                <p className="roundup-desk__label">Brief</p>
                <p className="roundup-desk__summary">{active.summary}</p>
              </div>

              <a
                href={active.url}
                target="_blank"
                rel="noopener noreferrer"
                className="roundup-desk__cta"
              >
                Open source
                <ExternalLink className="size-3.5" aria-hidden />
              </a>
            </motion.article>
          ) : (
            <p className="type-body-sm text-muted">No stories in this filter.</p>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
