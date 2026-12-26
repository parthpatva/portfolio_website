"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatWeekLabel, getLatestRoundup } from "@/data/roundups";
import { SectionHeading } from "@/components/SectionHeading";

export function TechRoundup() {
  const latest = getLatestRoundup();

  if (!latest) return null;

  const topics = Array.from(
    new Set(
      latest.items.map((item) => item.tags?.[0]).filter(Boolean) as string[],
    ),
  ).slice(0, 5);

  return (
    <section
      id="roundup"
      aria-labelledby="roundup-heading"
      className="site-section tone-2"
    >
      <div className="site-shell roundup-teaser home-card">
        <SectionHeading
          eyebrow={`Weekly · ${formatWeekLabel(latest.weekOf)}`}
          title="This week’s research wall"
          description={`${latest.items.length} sources across ${topics.length || "a few"} themes, grouped so you can read what matters this week.`}
          headingId="roundup-heading"
          dense
          tone={2}
        />

        {topics.length > 0 ? (
          <ul className="roundup-teaser__topics">
            {topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        ) : null}

        <Link href="/roundup" className="btn-secondary w-fit">
          Read this week’s wall
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
