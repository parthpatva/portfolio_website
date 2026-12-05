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
  "A curated weekly tech roundup from Parth Patva — FinTech, applied AI/ML, and backend notes worth knowing.";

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
        <header className="relative overflow-hidden border-b border-border">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_12%_0%,color-mix(in_oklab,var(--accent-2)_18%,transparent),transparent_55%),radial-gradient(ellipse_50%_60%_at_95%_30%,color-mix(in_oklab,var(--accent)_12%,transparent),transparent_50%)]"
          />
          <div className="site-shell relative max-w-4xl pb-12 pt-10 sm:pb-16 sm:pt-14">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              Home
            </a>

            <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div>
                <p className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-accent">
                  <span
                    aria-hidden
                    className="h-px w-8 shrink-0"
                    style={{
                      background:
                        "linear-gradient(90deg, var(--accent), var(--accent-2))",
                    }}
                  />
                  Weekly briefing
                </p>
                <h1 className="font-display mt-3 text-[clamp(2.25rem,6vw,3.75rem)] font-semibold leading-[0.98] tracking-tightest text-foreground text-balance">
                  Tech roundup
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                  Live articles and research papers from FinTech, applied AI,
                  and backend systems — each note links out to the original
                  source.
                </p>
              </div>

              {weekLabel ? (
                <div className="rounded-[1.25rem] border border-border bg-elevated/80 px-5 py-4 backdrop-blur-sm">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                    Current edition
                  </p>
                  <p className="font-display mt-1 text-lg font-semibold tracking-tight text-foreground">
                    {weekLabel}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {latest.items.length} linked sources
                  </p>
                </div>
              ) : null}
            </div>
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
