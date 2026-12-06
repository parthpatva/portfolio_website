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
          <div className="site-shell max-w-3xl pb-12 pt-10 sm:pb-14 sm:pt-12">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              Home
            </a>

            <p className="mt-10 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              Weekly briefing
            </p>
            <h1 className="font-display mt-2 text-[clamp(2rem,5vw,3rem)] font-extrabold leading-[1.05] tracking-tightest text-foreground text-balance">
              Tech roundup
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-[1.05rem]">
              Linked stories from the broader tech feed. Each note says why it
              matters to me as an engineer — not a project brief.
            </p>

            {weekLabel && latest ? (
              <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                <div>
                  <dt className="text-muted">Edition</dt>
                  <dd className="mt-0.5 font-medium text-foreground">
                    {weekLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">Sources</dt>
                  <dd className="mt-0.5 font-medium text-foreground">
                    {latest.items.length}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">Format</dt>
                  <dd className="mt-0.5 font-medium text-foreground">
                    News + papers
                  </dd>
                </div>
              </dl>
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
