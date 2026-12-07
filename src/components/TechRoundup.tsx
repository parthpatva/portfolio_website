"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatWeekLabel, getLatestRoundup } from "@/data/roundups";
import { SectionHeading } from "@/components/SectionHeading";

export function TechRoundup() {
  const latest = getLatestRoundup();

  if (!latest) return null;

  const preview = latest.items.slice(0, 4);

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
          description={`${latest.items.length} stories on one screen — skim the board, open what matters.`}
          headingId="roundup-heading"
          dense
        />

        <ol className="roundup-teaser__board">
          {preview.map((item) => (
            <li key={item.url} className="roundup-teaser__tile">
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                <strong>{item.headline}</strong>
                <span>
                  {item.source}
                  {item.tags?.[0] ? ` · ${item.tags[0]}` : ""}
                </span>
              </a>
            </li>
          ))}
        </ol>

        <Link href="/roundup" className="btn-secondary w-fit">
          Open full roundup
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
