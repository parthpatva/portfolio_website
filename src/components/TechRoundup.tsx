"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { formatWeekLabel, getLatestRoundup } from "@/data/roundups";
import { RoundupStories } from "@/components/RoundupStories";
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
      className="site-section relative overflow-hidden border-t border-border"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[12%] top-[-8%] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--accent-2)_16%,transparent),transparent_68%)] blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[8%] bottom-[-18%] h-[18rem] w-[18rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--accent)_12%,transparent),transparent_70%)] blur-2xl"
      />

      <div className="site-shell relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 lg:items-end">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-48px" }}
            transition={appleTween(0.45)}
            className="lg:col-span-7"
          >
            <p className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-accent">
              <span
                aria-hidden
                className="h-px w-8 shrink-0"
                style={{
                  background:
                    "linear-gradient(90deg, var(--accent), var(--accent-2))",
                }}
              />
              Signal
            </p>
            <h2
              id="roundup-heading"
              className="font-display mt-3 text-[clamp(1.85rem,4vw,2.75rem)] font-semibold tracking-tightest text-foreground text-balance"
            >
              This week in tech
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {latest.intro}
            </p>
          </motion.div>

          <motion.aside
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-48px" }}
            transition={{ ...appleTween(0.45), delay: prefersReducedMotion ? 0 : 0.06 }}
            className="flex flex-wrap gap-x-8 gap-y-3 lg:col-span-5 lg:justify-end"
          >
            <Meta label="Week of" value={formatWeekLabel(latest.weekOf)} />
            <Meta label="Sources" value={`${latest.items.length} linked`} />
            <Meta
              label="Mix"
              value={`${latest.items.filter((i) => i.kind === "news").length} news · ${latest.items.filter((i) => i.kind === "paper").length} papers`}
            />
          </motion.aside>
        </div>

        <div className="mt-12 sm:mt-14">
          <RoundupStories items={items} featured compact />
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-24px" }}
          transition={appleTween(0.4)}
          className="mt-10 flex flex-wrap items-center gap-4 border-t border-border pt-8"
        >
          <Link
            href="/roundup"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-background hover:opacity-90"
          >
            Open full roundup
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <p className="text-sm text-muted">
            Full edition + earlier weeks on{" "}
            <span className="font-medium text-foreground">/roundup</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
        {label}
      </p>
      <p className="mt-1 text-sm font-medium text-foreground">{value}</p>
    </div>
  );
}
