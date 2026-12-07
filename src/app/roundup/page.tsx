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
          <div className="site-shell page-masthead max-w-3xl">
            <a
              href="/"
              className="type-body-sm inline-flex items-center gap-2 text-muted hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              Home
            </a>

            <div className="mt-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-1.5">
              <div className="min-w-0">
                <p className="section-kicker">Weekly</p>
                <h1 className="type-page mt-0.5 text-foreground text-balance">
                  Tech roundup
                </h1>
              </div>
              <p className="type-lead max-w-md">
                Linked stories from the broader tech feed. Each note says why it
                matters to me as an engineer — not a project brief.
              </p>
            </div>

            {weekLabel && latest ? (
              <div className="mt-3 space-y-1.5">
                <p className="type-meta flex flex-wrap gap-x-4 gap-y-1">
                  <span>
                    <span className="text-foreground/70">Edition</span>{" "}
                    <span className="font-medium text-foreground">
                      {weekLabel}
                    </span>
                  </span>
                  <span aria-hidden className="text-border">
                    ·
                  </span>
                  <span>
                    <span className="text-foreground/70">Sources</span>{" "}
                    <span className="font-medium text-foreground">
                      {latest.items.length}
                    </span>
                  </span>
                  <span aria-hidden className="text-border">
                    ·
                  </span>
                  <span>
                    <span className="text-foreground/70">Format</span>{" "}
                    <span className="font-medium text-foreground">
                      News + papers
                    </span>
                  </span>
                </p>
                <p className="type-body-sm max-w-2xl text-muted">
                  {latest.intro}
                </p>
              </div>
            ) : null}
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
