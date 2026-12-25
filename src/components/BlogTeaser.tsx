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
      className="site-section"
    >
      <div className="site-shell">
        <SectionHeading
          eyebrow={`Writing · ${formatPostDate(latest.publishedAt)}`}
          title="Notes on building software"
          description={`${all.length} ${all.length === 1 ? "post" : "posts"} on FinTech, Spring Boot, and applied AI/ML — latest: ${latest.title}.`}
          headingId="blog-heading"
          dense
        />

        <Link href="/blog" className="btn-secondary w-fit">
          Read the latest post
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
