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

/** Inline style for a bold toned surface with colored rail */
export function tonePanel(index: number): CSSProperties {
  const ink = stickerDot(index);
  return {
    background: stickerWash(index),
    borderColor: `color-mix(in oklab, ${ink} 22%, transparent)`,
    boxShadow: `inset 4px 0 0 ${ink}`,
  };
}
