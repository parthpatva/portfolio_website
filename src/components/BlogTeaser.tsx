"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatPostDate, getAllPosts, getLatestPosts } from "@/data/blog";
import { SectionHeading } from "@/components/SectionHeading";

export function BlogTeaser() {
  const all = getAllPosts();
  const latest = getLatestPosts(1)[0];

  if (!latest) return null;

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="site-section border-t border-border"
    >
      <div className="site-shell">
        <SectionHeading
          eyebrow={`Writing · ${formatPostDate(latest.publishedAt)}`}
          title="Notes on building software"
          description={`${all.length} ${all.length === 1 ? "post" : "posts"} on FinTech, Spring Boot, and applied AI/ML — latest: ${latest.title}.`}
          headingId="blog-heading"
        />

        <div className="geo-list">
          <div className="geo-row geo-row-main items-center">
            <p className="text-sm text-muted">
              Open the full writing archive.
            </p>
            <Link
              href="/blog"
              className="btn-secondary h-10 w-fit sm:justify-self-end"
            >
              Open blog
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
