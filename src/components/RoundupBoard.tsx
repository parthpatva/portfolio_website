"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { RoundupItem } from "@/data/roundups";
import { calmTween } from "@/lib/motion";

function padIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

interface RoundupBoardProps {
  items: RoundupItem[];
  weekKey: string;
}

/**
 * Editorial front page (Semafor / Guardian / Verge pattern):
 * one lead, a few secondaries, dense “also” index — hierarchy, not equal cards.
 */
export function RoundupBoard({ items, weekKey }: RoundupBoardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [focusUrl, setFocusUrl] = useState<string | null>(null);

  const lead = items[0];
  const secondary = items.slice(1, 4);
  const rest = items.slice(4);

  if (!lead) return null;

  return (
    <motion.div
      key={weekKey}
      className="roundup-front"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={calmTween(0.28)}
    >
      <article className="roundup-lead">
        <p className="roundup-kicker">
          <span>Lead</span>
          <span aria-hidden>·</span>
          <span>{lead.kind === "paper" ? "Paper" : "News"}</span>
          <span aria-hidden>·</span>
          <span>{lead.source}</span>
        </p>
        <h2 className="roundup-lead__title">
          <a href={lead.url} target="_blank" rel="noopener noreferrer">
            {lead.headline}
          </a>
        </h2>
        <p className="roundup-lead__dek">{lead.whyMe}</p>
        <p className="roundup-lead__summary">{lead.summary}</p>
        <a
          href={lead.url}
          target="_blank"
          rel="noopener noreferrer"
          className="roundup-lead__cta"
        >
          Read source
          <ArrowUpRight className="size-3.5" aria-hidden />
        </a>
      </article>

      <div className="roundup-front__rail">
        {secondary.length > 0 ? (
          <section className="roundup-secondaries" aria-label="Top stories">
            {secondary.map((item, i) => {
              const index = i + 1;
              const open = focusUrl === item.url;
              return (
                <article
                  key={item.url}
                  className={`roundup-secondary${open ? " is-open" : ""}`}
                >
                  <p className="roundup-kicker">
                    <span>{padIndex(index)}</span>
                    <span aria-hidden>·</span>
                    <span>{item.kind === "paper" ? "Paper" : "News"}</span>
                    <span aria-hidden>·</span>
                    <span>{item.source}</span>
                  </p>
                  <h3 className="roundup-secondary__title">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.headline}
                    </a>
                  </h3>
                  <div className="roundup-secondary__actions">
                    <button
                      type="button"
                      className="roundup-ghost"
                      aria-expanded={open}
                      onClick={() =>
                        setFocusUrl((current) =>
                          current === item.url ? null : item.url,
                        )
                      }
                    >
                      Why
                    </button>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="roundup-ghost roundup-ghost--link"
                    >
                      Open
                      <ArrowUpRight className="size-3" aria-hidden />
                    </a>
                  </div>
                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.p
                        key="why"
                        className="roundup-secondary__why"
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, height: 0 }
                        }
                        animate={{ opacity: 1, height: "auto" }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { opacity: 0, height: 0 }
                        }
                        transition={calmTween(0.18)}
                      >
                        {item.whyMe}
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </article>
              );
            })}
          </section>
        ) : null}

        {rest.length > 0 ? (
          <section className="roundup-also" aria-label="Also this week">
            <p className="roundup-also__label">Also this week</p>
            <ol className="roundup-also__list">
              {rest.map((item, i) => {
                const index = i + 1 + secondary.length;
                const open = focusUrl === item.url;
                return (
                  <li
                    key={item.url}
                    className={`roundup-also__row${open ? " is-open" : ""}`}
                  >
                    <span className="roundup-also__index" aria-hidden>
                      {padIndex(index)}
                    </span>
                    <div className="roundup-also__body">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="roundup-also__headline"
                      >
                        {item.headline}
                      </a>
                      <p className="roundup-also__meta">
                        {item.source}
                        {item.tags?.[0] ? ` · ${item.tags[0]}` : ""}
                        <button
                          type="button"
                          className="roundup-also__why-btn"
                          aria-expanded={open}
                          onClick={() =>
                            setFocusUrl((current) =>
                              current === item.url ? null : item.url,
                            )
                          }
                        >
                          Why
                        </button>
                      </p>
                      <AnimatePresence initial={false}>
                        {open ? (
                          <motion.p
                            key="why"
                            className="roundup-also__why"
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
                            transition={calmTween(0.18)}
                          >
                            {item.whyMe}
                          </motion.p>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        ) : null}
      </div>
    </motion.div>
  );
}
