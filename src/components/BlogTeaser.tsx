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
      className="site-section tone-1"
    >
      <div className="site-shell home-card">
        <SectionHeading
          eyebrow={`Writing · ${formatPostDate(latest.publishedAt)}`}
          title="Notes on building software"
          description={`Writing on FinTech, Spring Boot, and applied AI. Latest: ${latest.title}.`}
          headingId="blog-heading"
          dense
          tone={1}
        />

        <Link href="/blog" className="btn-secondary w-fit">
          Read the latest post
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
