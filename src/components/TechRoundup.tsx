"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { formatWeekLabel, getLatestRoundup } from "@/data/roundups";
import { SectionHeading } from "@/components/SectionHeading";

export function TechRoundup() {
  const latest = getLatestRoundup();

  if (!latest) return null;

  const [lead, ...rest] = latest.items;
  const also = rest.slice(0, 4);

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
          description={`${latest.items.length} sources — lead story up front, the rest in the full board.`}
          headingId="roundup-heading"
          dense
        />

        {lead ? (
          <div className="roundup-teaser__front">
            <article className="roundup-teaser__lead">
              <p className="roundup-kicker">
                <span>Lead</span>
                <span aria-hidden>·</span>
                <span>{lead.source}</span>
              </p>
              <h3 className="roundup-teaser__lead-title">
                <a href={lead.url} target="_blank" rel="noopener noreferrer">
                  {lead.headline}
                </a>
              </h3>
              <p className="roundup-teaser__lead-dek">{lead.whyMe}</p>
            </article>

            {also.length > 0 ? (
              <ol className="roundup-teaser__also">
                {also.map((item, index) => (
                  <li key={item.url}>
                    <span aria-hidden>{String(index + 2).padStart(2, "0")}</span>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.headline}
                      <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
                    </a>
                  </li>
                ))}
              </ol>
            ) : null}
          </div>
        ) : null}

        <Link href="/roundup" className="btn-secondary w-fit">
          Open full roundup
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
