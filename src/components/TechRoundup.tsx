"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { getLatestRoundup } from "@/data/roundups";
import { SectionHeading } from "@/components/SectionHeading";
import { appleTween } from "@/lib/motion";

const TEASER_COUNT = 4;

export function TechRoundup() {
  const prefersReducedMotion = useReducedMotion();
  const latest = getLatestRoundup();

  if (!latest) return null;

  const items = latest.items.slice(0, TEASER_COUNT);

  return (
    <section
      id="roundup"
      aria-labelledby="roundup-heading"
      className="site-section border-t border-border"
    >
      <div className="site-shell">
        <SectionHeading
          eyebrow="Weekly"
          title="Tech roundup"
          description={latest.intro}
        />
        <h2 id="roundup-heading" className="sr-only">
          Weekly tech roundup
        </h2>

        <p className="mb-6 text-sm font-medium text-muted">{latest.title}</p>

        <ol className="space-y-0 divide-y divide-border border-y border-border">
          {items.map((item, index) => (
            <motion.li
              key={item.headline}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-32px" }}
              transition={{
                ...appleTween(0.4),
                delay: prefersReducedMotion ? 0 : index * 0.04,
              }}
              className="grid gap-2 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-8"
            >
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold tracking-tight text-foreground text-balance">
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-accent"
                    >
                      {item.headline}
                    </a>
                  ) : (
                    item.headline
                  )}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                  {item.summary}
                </p>
              </div>
              {item.tags && item.tags.length > 0 ? (
                <ul className="flex flex-wrap gap-2 sm:justify-end">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="text-xs font-medium tracking-wide text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              ) : null}
            </motion.li>
          ))}
        </ol>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-24px" }}
          transition={appleTween(0.4)}
          className="mt-8"
        >
          <Link
            href="/roundup"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:opacity-85"
          >
            Full roundup & archive
            <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
