"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatPostDate, getAllPosts, getLatestPosts } from "@/data/blog";
import { ScrollZoom } from "@/components/ScrollZoom";

export function BlogTeaser() {
  const all = getAllPosts();
  const latest = getLatestPosts(1)[0];

  if (!latest) return null;

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="site-section border-t border-border !py-12 sm:!py-14"
    >
      <div className="site-shell">
        <ScrollZoom
          from={0.97}
          to={1}
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-lg">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
              Dispatch · Writing · {formatPostDate(latest.publishedAt)}
            </p>
            <h2
              id="blog-heading"
              className="font-display mt-2 text-[clamp(1.5rem,3vw,1.85rem)] font-bold tracking-[-0.02em] text-foreground"
            >
              Notes on building software
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {all.length} {all.length === 1 ? "post" : "posts"} on FinTech,
              Spring Boot, and applied AI/ML — latest: {latest.title}.
            </p>
          </div>

          <Link
            href="/blog"
            className="btn-secondary h-10 shrink-0 self-start sm:self-auto"
          >
            Open blog
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </ScrollZoom>
      </div>
    </section>
  );
}
