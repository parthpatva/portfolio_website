import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { ArcadePortal } from "@/components/ArcadePortal";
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

  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-[var(--nav-h)]">
        <header className="site-section border-b border-border pb-10 pt-10 sm:pb-12 sm:pt-14">
          <div className="site-shell max-w-3xl">
            <a
              href="/#roundup"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              Back to home
            </a>
            <p className="mt-8 flex items-center gap-2.5 text-sm font-semibold tracking-wide text-accent">
              <span
                aria-hidden
                className="h-px w-8 shrink-0"
                style={{
                  background:
                    "linear-gradient(90deg, var(--accent), var(--accent-2))",
                }}
              />
              Weekly
            </p>
            <h1 className="font-display mt-3 text-[clamp(2rem,5vw,3rem)] font-semibold tracking-tightest text-foreground text-balance">
              Tech roundup
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Short notes on what stood out in FinTech, applied AI, and the
              backend stack — filtered for people building products.
            </p>
          </div>
        </header>

        {latest ? (
          <section
            aria-labelledby="latest-roundup-heading"
            className="site-section border-b border-border"
          >
            <div className="site-shell max-w-3xl">
              <p className="text-sm font-medium text-muted">
                {formatWeekLabel(latest.weekOf)}
              </p>
              <h2
                id="latest-roundup-heading"
                className="font-display mt-2 text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-tight text-foreground"
              >
                {latest.title}
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
                {latest.intro}
              </p>

              <ol className="mt-10 space-y-0 divide-y divide-border border-y border-border">
                {latest.items.map((item) => (
                  <li key={item.headline} className="py-6">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-foreground text-balance sm:text-xl">
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-accent"
                        >
                          {item.headline}
                        </a>
                      ) : (
                        item.headline
                      )}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                      {item.summary}
                    </p>
                    {item.tags && item.tags.length > 0 ? (
                      <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="text-xs font-medium tracking-wide text-muted"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ) : (
          <section className="site-section">
            <div className="site-shell max-w-3xl">
              <p className="text-muted">No editions yet. Check back soon.</p>
            </div>
          </section>
        )}

        {archive.length > 0 ? (
          <section
            aria-labelledby="archive-heading"
            className="site-section"
          >
            <div className="site-shell max-w-3xl">
              <h2
                id="archive-heading"
                className="font-display text-xl font-semibold tracking-tight text-foreground"
              >
                Earlier weeks
              </h2>
              <div className="mt-8 space-y-12">
                {archive.map((edition) => (
                  <article key={edition.weekOf}>
                    <p className="text-sm font-medium text-muted">
                      {formatWeekLabel(edition.weekOf)}
                    </p>
                    <h3 className="font-display mt-1 text-lg font-semibold tracking-tight text-foreground">
                      {edition.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {edition.intro}
                    </p>
                    <ol className="mt-5 space-y-4">
                      {edition.items.map((item) => (
                        <li key={item.headline}>
                          <p className="font-medium text-foreground">
                            {item.url ? (
                              <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-accent"
                              >
                                {item.headline}
                              </a>
                            ) : (
                              item.headline
                            )}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-muted">
                            {item.summary}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
      <CommandPalette />
      <ArcadePortal />
    </>
  );
}
