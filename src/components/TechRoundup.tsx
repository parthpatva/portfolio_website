"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatWeekLabel, getLatestRoundup } from "@/data/roundups";
import { SectionHeading } from "@/components/SectionHeading";

const TONES = ["sky", "teal", "amber", "coral", "forest"] as const;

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
          description={`${latest.items.length} sources on a color stage — flip through, read why, open the link.`}
          headingId="roundup-heading"
          dense
        />

        <div className="roundup-teaser__strip">
          {preview.map((item, index) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`roundup-teaser__card roundup-teaser__card--${TONES[index % TONES.length]}`}
            >
              <span aria-hidden>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.headline}</strong>
              <small>{item.source}</small>
            </a>
          ))}
        </div>

        <Link href="/roundup" className="btn-secondary w-fit">
          Enter the roundup
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
