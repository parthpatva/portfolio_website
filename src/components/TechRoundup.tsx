"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatWeekLabel, getLatestRoundup } from "@/data/roundups";
import { SectionHeading } from "@/components/SectionHeading";

export function TechRoundup() {
  const latest = getLatestRoundup();

  if (!latest) return null;

  const preview = latest.items.slice(0, 5);

  return (
    <section
      id="roundup"
      aria-labelledby="roundup-heading"
      className="site-section"
    >
      <div className="site-shell roundup-teaser">
        <SectionHeading
          eyebrow={`Weekly · ${formatWeekLabel(latest.weekOf)}`}
          title="This week’s tech briefing"
          description={`${latest.items.length} sources — pick a story, read why it matters, open the source.`}
          headingId="roundup-heading"
          dense
        />

        <ol className="roundup-teaser__list">
          {preview.map((item, index) => (
            <li key={item.url}>
              <span aria-hidden>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p>{item.headline}</p>
                <small>
                  {item.source}
                  {item.tags?.[0] ? ` · ${item.tags[0]}` : ""}
                </small>
              </div>
            </li>
          ))}
        </ol>

        <Link href="/roundup" className="btn-secondary w-fit">
          Open briefing desk
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
