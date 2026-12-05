"use client";

export function Hud({
  title,
  score,
  best,
  meta,
  onExit,
}: {
  title: string;
  score: number;
  best: number;
  meta: string;
  onExit: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3 sm:px-6">
      <div>
        <p className="font-display text-sm font-semibold text-white">{title}</p>
        <p className="text-xs text-white/45">{meta}</p>
      </div>
      <div className="flex items-center gap-4 text-sm tabular-nums">
        <div className="text-right">
          <p className="text-[10px] tracking-wide text-white/40 uppercase">
            Score
          </p>
          <p className="font-semibold text-white">{score}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] tracking-wide text-white/40 uppercase">
            Best
          </p>
          <p className="font-semibold text-teal-300">{best}</p>
        </div>
        <button
          type="button"
          onClick={onExit}
          className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/70 hover:text-white"
        >
          Leave
        </button>
      </div>
    </div>
  );
}

export function EndCard({
  title,
  score,
  best,
  lesson,
  onAgain,
  onExit,
}: {
  title: string;
  score: number;
  best: number;
  lesson: string;
  onAgain: () => void;
  onExit: () => void;
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 px-6 text-center">
      <p className="text-sm tracking-wide text-teal-300/80 uppercase">{title}</p>
      <p className="font-display text-3xl font-semibold text-white">
        Score {score}
      </p>
      <p className="text-sm text-white/50">Best {best}</p>
      <p className="max-w-md text-sm leading-relaxed text-white/65">{lesson}</p>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={onAgain}
          className="inline-flex h-11 items-center rounded-full bg-teal-400 px-5 text-sm font-semibold text-slate-950"
        >
          Run it back
        </button>
        <button
          type="button"
          onClick={onExit}
          className="inline-flex h-11 items-center rounded-full border border-white/20 px-5 text-sm font-medium text-white/80"
        >
          Back to arcade
        </button>
      </div>
    </div>
  );
}
