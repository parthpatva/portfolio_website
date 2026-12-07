"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { RoundupItem } from "@/data/roundups";
import { calmSpring, calmTween } from "@/lib/motion";

const TONES = ["sky", "teal", "amber", "slate", "forest", "coral"] as const;

function padIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

interface RoundupBoardProps {
  items: RoundupItem[];
  weekKey: string;
}

/** Cinematic stage + filmstrip — color, motion, every story one click away. */
export function RoundupBoard({ items, weekKey }: RoundupBoardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIndex(0);
  }, [weekKey, items]);

  const active = items[Math.min(index, Math.max(items.length - 1, 0))];
  const tone = TONES[index % TONES.length];

  const go = (next: number) => {
    if (!items.length) return;
    const wrapped = (next + items.length) % items.length;
    setIndex(wrapped);
  };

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
      if (!items.length) return;

      if (event.key === "ArrowRight" || event.key === "j") {
        event.preventDefault();
        setIndex((current) => (current + 1) % items.length);
      } else if (event.key === "ArrowLeft" || event.key === "k") {
        event.preventDefault();
        setIndex((current) => (current - 1 + items.length) % items.length);
      } else if (event.key === "Enter") {
        const story = items[index];
        if (story) {
          window.open(story.url, "_blank", "noopener,noreferrer");
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [items, index]);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const chip = strip.querySelector<HTMLElement>(
      `[data-strip-index="${index}"]`,
    );
    chip?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [index, prefersReducedMotion]);

  if (!active) return null;

  return (
    <div className={`roundup-cinema roundup-cinema--${tone}`}>
      <div className="roundup-cinema__glow" aria-hidden />

      <div className="roundup-cinema__stage">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.url}
            className="roundup-cinema__hero"
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.985 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, y: -12, scale: 0.99 }
            }
            transition={calmTween(0.32)}
          >
            <p className="roundup-cinema__giant" aria-hidden>
              {padIndex(index)}
            </p>

            <div className="roundup-cinema__copy">
              <p className="roundup-cinema__meta">
                <span className="roundup-cinema__kind">
                  {active.kind === "paper" ? "Paper" : "News"}
                </span>
                <span>
                  {active.source}
                  {active.tags?.[0] ? ` · ${active.tags[0]}` : ""}
                </span>
                <span className="roundup-cinema__count">
                  {index + 1} / {items.length}
                </span>
              </p>

              <h2 className="roundup-cinema__title">{active.headline}</h2>

              <p className="roundup-cinema__why">
                <span>Why</span>
                {active.whyMe}
              </p>

              <div className="roundup-cinema__actions">
                <a
                  href={active.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="roundup-cinema__cta"
                >
                  Open source
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
                <div className="roundup-cinema__nav">
                  <button
                    type="button"
                    className="roundup-cinema__arrow"
                    aria-label="Previous story"
                    onClick={() => go(index - 1)}
                  >
                    <ArrowLeft className="size-4" aria-hidden />
                  </button>
                  <button
                    type="button"
                    className="roundup-cinema__arrow"
                    aria-label="Next story"
                    onClick={() => go(index + 1)}
                  >
                    <ArrowRight className="size-4" aria-hidden />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="roundup-cinema__strip-wrap">
        <div
          ref={stripRef}
          className="roundup-cinema__strip"
          role="tablist"
          aria-label="All stories this week"
        >
          {items.map((item, i) => {
            const chipTone = TONES[i % TONES.length];
            const selected = i === index;
            return (
              <motion.button
                key={item.url}
                type="button"
                role="tab"
                aria-selected={selected}
                data-strip-index={i}
                className={`roundup-cinema__chip roundup-cinema__chip--${chipTone}${
                  selected ? " is-active" : ""
                }`}
                onClick={() => setIndex(i)}
                layout={!prefersReducedMotion}
                transition={calmSpring}
              >
                <span className="roundup-cinema__chip-index" aria-hidden>
                  {padIndex(i)}
                </span>
                <span className="roundup-cinema__chip-title">{item.headline}</span>
                <span className="roundup-cinema__chip-source">{item.source}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
