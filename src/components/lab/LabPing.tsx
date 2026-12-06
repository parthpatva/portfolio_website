"use client";

import { useState } from "react";

type Row = { name: string; ms: number | null; ok: boolean };

const TARGETS = [
  { name: "This site", url: "/favicon.ico" },
  { name: "Vercel", url: "https://vercel.com/favicon.ico" },
  { name: "GitHub", url: "https://github.com/favicon.ico" },
] as const;

export function LabPing() {
  const [rows, setRows] = useState<Row[]>([]);
  const [busy, setBusy] = useState(false);

  const run = async () => {
    setBusy(true);
    const next: Row[] = [];
    for (const t of TARGETS) {
      const start = performance.now();
      try {
        await fetch(t.url, { cache: "no-store", mode: t.url.startsWith("/") ? "same-origin" : "no-cors" });
        next.push({
          name: t.name,
          ms: Math.round(performance.now() - start),
          ok: true,
        });
      } catch {
        next.push({ name: t.name, ms: null, ok: false });
      }
      setRows([...next]);
    }
    setBusy(false);
  };

  return (
    <div className="lab-panel">
      <div className="lab-panel__bar">
        <span className="lab-panel__title">edge ping</span>
        <button
          type="button"
          className="lab-panel__action"
          onClick={() => void run()}
          disabled={busy}
        >
          {busy ? "Pinging…" : "Run"}
        </button>
      </div>
      {rows.length === 0 ? (
        <p className="lab-ping__empty">
          Rough browser RTT to a few edges — not a lab benchmark, just a vibe
          check.
        </p>
      ) : (
        <ul className="lab-ping__list">
          {rows.map((row) => (
            <li key={row.name}>
              <span>{row.name}</span>
              <span className="lab-ping__ms">
                {row.ok && row.ms != null ? `${row.ms} ms` : "fail"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
