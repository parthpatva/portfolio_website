"use client";

import type { ReactNode } from "react";

export function GameShell({
  title,
  blurb,
  score,
  best,
  status,
  controls,
  onRestart,
  children,
}: {
  title: string;
  blurb: string;
  score: number;
  best: number;
  status: "ready" | "playing" | "over";
  controls: string;
  onRestart: () => void;
  children: ReactNode;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <p className="font-display text-base font-semibold text-foreground">
            {title}
          </p>
          <p className="mt-0.5 text-sm text-muted">{blurb}</p>
        </div>
        <div className="flex items-center gap-4 text-sm tabular-nums">
          <div className="text-right">
            <p className="text-[11px] tracking-wide text-muted uppercase">
              Score
            </p>
            <p className="font-semibold text-foreground">{score}</p>
          </div>
          <div className="text-right">
            <p className="text-[11px] tracking-wide text-muted uppercase">
              Best
            </p>
            <p className="font-semibold text-accent">{best}</p>
          </div>
        </div>
      </div>

      <div className="relative min-h-0 flex-1 bg-[#0a1216]">{children}</div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 sm:px-5">
        <p className="text-xs text-muted">{controls}</p>
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex h-9 items-center rounded-full border border-border px-4 text-sm font-medium text-foreground hover:border-accent hover:text-accent"
        >
          {status === "over" ? "Play again" : "Restart"}
        </button>
      </div>
    </div>
  );
}
