"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { RoundupItem } from "@/data/roundups";
import { calmTween } from "@/lib/motion";
import { hangQuoteClass } from "@/lib/typography";

const RAIL_ORDER = [
  "Security",
  "AI",
  "Agents",
  "DevTools",
  "Elsewhere",
] as const;

const RAIL_TONE: Record<(typeof RAIL_ORDER)[number], string> = {
  Security: "coral",
  AI: "sky",
  Agents: "teal",
  DevTools: "amber",
  Elsewhere: "forest",
};

type RailName = (typeof RAIL_ORDER)[number];

function padIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

function railFor(item: RoundupItem): RailName {
  const tags = (item.tags ?? []).map((tag) => tag.toLowerCase());
  if (
    tags.some((tag) =>
      ["security", "crypto", "ecc", "ssh"].includes(tag),
    )
  ) {
    return "Security";
  }
  if (tags.some((tag) => tag === "agents")) return "Agents";
  if (tags.some((tag) => ["ai", "speech"].includes(tag))) return "AI";
  if (tags.some((tag) => tag === "devtools")) return "DevTools";
  return "Elsewhere";
}

interface RoundupBoardProps {
  items: RoundupItem[];
  weekKey: string;
  intro?: string;
}

/**
 * Research wall: glance strip (scan) → topic rails (structure) →
 * expand-in-place (read). Weeks swap via the timeline; no fake hierarchy.
 */
export function RoundupBoard({ items, weekKey, intro }: RoundupBoardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [openUrl, setOpenUrl] = useState<string | null>(null);

  useEffect(() => {
    setOpenUrl(null);
  }, [weekKey]);

  const indexed = useMemo(
    () => items.map((item, index) => ({ item, index, rail: railFor(item) })),
    [items],
  );

  const rails = useMemo(() => {
    return RAIL_ORDER.map((name) => ({
      name,
      tone: RAIL_TONE[name],
      stories: indexed.filter((entry) => entry.rail === name),
    })).filter((rail) => rail.stories.length > 0);
  }, [indexed]);

  const focusStory = (url: string, storyIndex: number) => {
    setOpenUrl((current) => (current === url ? null : url));
    requestAnimationFrame(() => {
      document
        .getElementById(`story-${storyIndex}`)
        ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  };

  return (
    <div className="roundup-wall">
      {intro ? <p className="roundup-wall__intro">{intro}</p> : null}

      <nav className="roundup-glance" aria-label="Stories at a glance">
        <p className="roundup-glance__label">At a glance</p>
        <ol className="roundup-glance__list">
          {indexed.map(({ item, index, rail }) => {
            const active = openUrl === item.url;
            return (
              <li key={item.url}>
                <button
                  type="button"
                  className={`roundup-glance__dot roundup-glance__dot--${RAIL_TONE[rail]}${
                    active ? " is-active" : ""
                  }`}
                  aria-pressed={active}
                  aria-label={`Story ${index + 1}: ${item.headline}`}
                  title={item.headline}
                  onClick={() => focusStory(item.url, index)}
                >
                  {padIndex(index)}
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <div
        className="roundup-rails"
        style={{ "--rail-count": rails.length } as CSSProperties}
      >
        {rails.map((rail) => (
          <section
            key={rail.name}
            className={`roundup-rail roundup-rail--${rail.tone}`}
            aria-labelledby={`rail-${rail.name}`}
          >
            <header className="roundup-rail__head">
              <h2 id={`rail-${rail.name}`} className="roundup-rail__title">
                {rail.name}
              </h2>
              <span className="roundup-rail__count">{rail.stories.length}</span>
            </header>

            <ul className="roundup-rail__list">
              {rail.stories.map(({ item, index }) => {
                const open = openUrl === item.url;
                return (
                  <li
                    key={item.url}
                    id={`story-${index}`}
                    className={`roundup-story${open ? " is-open" : ""}`}
                  >
                    <button
                      type="button"
                      className="roundup-story__hit"
                      aria-expanded={open}
                      onClick={() => focusStory(item.url, index)}
                    >
                      <span className="roundup-story__index" aria-hidden>
                        {padIndex(index)}
                      </span>
                      <span className="roundup-story__main">
                        <span className="roundup-story__headline">
                          {item.headline}
                        </span>
                        <span className="roundup-story__meta">
                          {item.source}
                          {item.tags?.[0] ? ` · ${item.tags[0]}` : ""}
                        </span>
                      </span>
                      <ChevronDown
                        className={`roundup-story__chevron${
                          open ? " is-open" : ""
                        }`}
                        aria-hidden
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {open ? (
                        <motion.div
                          key="body"
                          className="roundup-story__body"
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
                        >
                          <p className="roundup-story__why">
                            <span>Why</span>
                            {item.whyMe}
                          </p>
                          <p
                            className={`roundup-story__summary ${hangQuoteClass(item.summary)}`}
                          >
                            {item.summary}
                          </p>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="roundup-story__open"
                          >
                            Read the source
                            <ArrowUpRight className="size-3.5" aria-hidden />
                          </a>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
