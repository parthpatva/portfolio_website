"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { RoundupItem } from "@/data/roundups";
import { appleTween } from "@/lib/motion";

function padIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

interface RoundupStoriesProps {
  items: RoundupItem[];
  /** Emphasize the first story as a lead note */
  featured?: boolean;
  compact?: boolean;
}

export function RoundupStories({
  items,
  featured = false,
  compact = false,
}: RoundupStoriesProps) {
  const prefersReducedMotion = useReducedMotion();
  const [lead, ...rest] = featured && items.length > 1 ? items : [null, ...items];
  const list = lead ? rest : items;
  const listOffset = lead ? 1 : 0;

  return (
    <div className="space-y-8 sm:space-y-10">
      {lead ? (
        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={appleTween(0.45)}
          className="group relative grid gap-5 border-b border-border pb-10 sm:gap-6 sm:pb-12 lg:grid-cols-[5.5rem_minmax(0,1fr)]"
        >
          <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-2">
            <span className="font-display text-sm font-semibold tracking-[0.18em] text-accent-2">
              {padIndex(0)}
            </span>
            <span className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
              Lead
            </span>
          </div>
          <div className="min-w-0">
            <Headline
              item={lead}
              className="text-[clamp(1.45rem,3.4vw,2.05rem)] leading-[1.15]"
            />
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {lead.summary}
            </p>
            <TagRow tags={lead.tags} className="mt-5" />
          </div>
        </motion.article>
      ) : null}

      <ol className={compact ? "space-y-0" : "space-y-0"}>
        {list.map((item, index) => {
          if (!item) return null;
          const n = index + listOffset;
          return (
            <motion.li
              key={item.headline}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-32px" }}
              transition={{
                ...appleTween(0.4),
                delay: prefersReducedMotion ? 0 : index * 0.04,
              }}
              className="group grid gap-3 border-t border-border py-6 first:border-t-0 first:pt-0 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-6 sm:py-7"
            >
              <span className="font-display pt-0.5 text-sm font-semibold tracking-[0.14em] text-muted transition-colors group-hover:text-accent-2">
                {padIndex(n)}
              </span>
              <div className="min-w-0">
                <Headline
                  item={item}
                  className={
                    compact
                      ? "text-base sm:text-lg"
                      : "text-lg sm:text-xl"
                  }
                />
                <p
                  className={`mt-2 max-w-2xl leading-relaxed text-muted ${
                    compact ? "text-sm" : "text-sm sm:text-base"
                  }`}
                >
                  {item.summary}
                </p>
                <TagRow tags={item.tags} className="mt-3" />
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

function Headline({
  item,
  className = "",
}: {
  item: RoundupItem;
  className?: string;
}) {
  const classes = `font-display font-semibold tracking-tight text-foreground text-balance ${className}`;

  if (item.url) {
    return (
      <h3 className={classes}>
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-start gap-2 transition-colors hover:text-accent"
        >
          <span>{item.headline}</span>
          <ArrowUpRight
            className="mt-1 size-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-70"
            aria-hidden
          />
        </a>
      </h3>
    );
  }

  return <h3 className={classes}>{item.headline}</h3>;
}

function TagRow({
  tags,
  className = "",
}: {
  tags?: string[];
  className?: string;
}) {
  if (!tags?.length) return null;

  return (
    <ul className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 ${className}`}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted"
        >
          <span
            aria-hidden
            className="size-1 rounded-full bg-accent-2"
          />
          {tag}
        </li>
      ))}
    </ul>
  );
}
