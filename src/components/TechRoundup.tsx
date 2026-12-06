"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatWeekLabel, getLatestRoundup } from "@/data/roundups";
import { SectionHeading } from "@/components/SectionHeading";

export function TechRoundup() {
  const latest = getLatestRoundup();

  if (!latest) return null;

  return (
    <section
      id="roundup"
      aria-labelledby="roundup-heading"
      className="site-section"
    >
      <div className="site-shell">
        <SectionHeading
          eyebrow={`Weekly · ${formatWeekLabel(latest.weekOf)}`}
          title="This week’s tech briefing"
          description={`${latest.items.length} linked stories from the wider tech feed.`}
          headingId="roundup-heading"
          tone={4}
        />

        <Link href="/roundup" className="btn-secondary w-fit">
          Open roundup
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
