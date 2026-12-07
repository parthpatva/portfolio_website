import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { ArcadePortal } from "@/components/ArcadePortal";
import { RoundupPageClient } from "@/components/RoundupPageClient";
import { formatWeekLabel, roundups } from "@/data/roundups";
import { portfolio } from "@/data/portfolio";
import { absoluteUrl } from "@/lib/seo";

const description =
  "Weekly tech briefing by Parth Patva — top stories from the wider tech feed, each with a source link and a short note on why it matters.";

export const metadata: Metadata = {
  title: "Tech roundup",
  description,
  alternates: {
    canonical: absoluteUrl("/roundup"),
  },
  openGraph: {
    title: `Tech roundup · ${portfolio.siteName}`,
    description,
    url: absoluteUrl("/roundup"),
    type: "website",
  },
};

export default function RoundupPage() {
  const [latest, ...archive] = roundups;
  const weekLabel = latest ? formatWeekLabel(latest.weekOf) : null;

  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-[var(--nav-h)]">
        <header className="border-b border-border">
          <div className="site-shell feed-masthead">
            <a
              href="/"
              className="feed-masthead__nav type-body-sm inline-flex items-center gap-2 text-muted hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              Home
            </a>

            <div className="min-w-0">
              <p className="section-kicker">Weekly</p>
              <h1 className="type-page mt-0.5 text-foreground text-balance">
                Tech roundup
              </h1>
              {weekLabel && latest ? (
                <div
                  className="feed-masthead__stats"
                  aria-label="Edition details"
                >
                  <span className="feed-stat">
                    <strong>{weekLabel}</strong>
                  </span>
                  <span className="feed-stat">
                    <strong>{latest.items.length}</strong> sources
                  </span>
                  <span className="feed-stat">News + papers</span>
                </div>
              ) : null}
            </div>

            <p className="type-lead">
              {latest?.intro ??
                "Linked stories from the broader tech feed — why each one matters to a working engineer."}
            </p>
          </div>
        </header>

        <RoundupPageClient latest={latest} archive={archive} />
      </main>
      <Footer />
      <CommandPalette />
      <ArcadePortal />
    </>
  );
}
