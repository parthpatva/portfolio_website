import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { ArcadePortal } from "@/components/ArcadePortal";
import { RoundupPageClient } from "@/components/RoundupPageClient";
import { roundups } from "@/data/roundups";
import { portfolio } from "@/data/portfolio";
import { absoluteUrl } from "@/lib/seo";

const description =
  "Weekly tech research wall by Parth Patva — stories grouped by theme, with Why notes and live sources. Archive scales week by week.";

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
      <main id="main-content" className="page-panel roundup-page">
        <Suspense
          fallback={
            <div className="roundup-shell">
              <p className="type-body text-muted">Loading roundup…</p>
            </div>
          }
        >
          <RoundupPageClient latest={latest} archive={archive} />
        </Suspense>
      </main>
      <Footer />
      <CommandPalette />
      <ArcadePortal />
    </>
  );
}
