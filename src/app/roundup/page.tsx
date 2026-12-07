import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { CommandPalette } from "@/components/CommandPalette";
import { ArcadePortal } from "@/components/ArcadePortal";
import { RoundupPageClient } from "@/components/RoundupPageClient";
import { roundups } from "@/data/roundups";
import { portfolio } from "@/data/portfolio";
import { absoluteUrl } from "@/lib/seo";

const description =
  "Weekly tech briefing by Parth Patva — every curated story on one screen, each with a live source.";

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
      <main id="main-content" className="roundup-page">
        <Suspense
          fallback={
            <div className="roundup-stage">
              <p className="type-body text-muted">Loading roundup…</p>
            </div>
          }
        >
          <RoundupPageClient latest={latest} archive={archive} />
        </Suspense>
      </main>
      <CommandPalette />
      <ArcadePortal />
    </>
  );
}
