import type { CSSProperties } from "react";

/** Soft washes + saturated inks — color with authority, not carnival */
export const stickerWashes = [
  "var(--wash-coral)",
  "var(--wash-violet)",
  "var(--wash-mint)",
  "var(--wash-amber)",
  "var(--wash-sky)",
  "var(--wash-rose)",
] as const;

export const stickerDots = [
  "var(--sticker-coral)",
  "var(--sticker-violet)",
  "var(--sticker-mint)",
  "var(--sticker-amber)",
  "var(--sticker-sky)",
  "var(--sticker-rose)",
] as const;

export function stickerWash(index: number) {
  return stickerWashes[index % stickerWashes.length];
}

export function stickerDot(index: number) {
  return stickerDots[index % stickerDots.length];
}

/** Sparse accent — thin ink rail on a neutral surface */
export function tonePanel(index: number): CSSProperties {
  const ink = stickerDot(index);
  return {
    background: "var(--elevated)",
    borderColor: "var(--border)",
    boxShadow: `inset 3px 0 0 ${ink}`,
  };
}
