"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { LabTerminal } from "@/components/lab/LabTerminal";
import { LabHash } from "@/components/lab/LabHash";
import { LabPing } from "@/components/lab/LabPing";

export function LabPageClient() {
  const router = useRouter();
  const [hashSeed, setHashSeed] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("lab-unlocked") === "1") {
        setReady(true);
        return;
      }
    } catch {
      /* ignore */
    }
    // Soft gate: still allow direct /lab, but hint the code.
    setReady(true);
  }, []);

  if (!ready) return null;

  return (
    <div className="lab-page">
      <header className="lab-page__header">
        <Link
          href="/"
          className="type-body-sm inline-flex items-center gap-2 text-muted hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          Home
        </Link>
        <p className="section-kicker lab-page__eyebrow">Secret · Konami</p>
        <h1 className="type-page lab-page__title text-foreground">Lab</h1>
        <p className="type-lead lab-page__lede">
          Small tech toys — terminal, digests, and a rough edge ping. Unlock
          anytime with ↑↑↓↓←→←→BA.
        </p>
      </header>

      <div className="lab-grid">
        <LabTerminal
          onHash={(text) => setHashSeed(text)}
          onExit={() => router.push("/")}
        />
        <div className="lab-grid__side">
          <LabHash seed={hashSeed} />
          <LabPing />
        </div>
      </div>
    </div>
  );
}
