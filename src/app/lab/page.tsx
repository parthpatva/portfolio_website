import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { ArcadePortal } from "@/components/ArcadePortal";
import { LabPageClient } from "@/components/lab/LabPageClient";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Lab",
  description: "Secret lab — terminal, SHA-256, and edge ping toys.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: absoluteUrl("/lab"),
  },
};

export default function LabPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-[var(--nav-h)]">
        <div className="site-shell max-w-5xl pb-16 pt-6 sm:pt-8">
          <LabPageClient />
        </div>
      </main>
      <Footer />
      <CommandPalette />
      <ArcadePortal />
    </>
  );
}
