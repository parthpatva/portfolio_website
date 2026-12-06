import type { CSSProperties } from "react";

/**
 * Apple × Notion color — masculine: deeper inks, muted washes.
 * Color is present; candy pastels are not.
 */
export const stickerWashes = [
  "var(--wash-coral)",
  "var(--wash-slate)",
  "var(--wash-teal)",
  "var(--wash-amber)",
  "var(--wash-sky)",
  "var(--wash-forest)",
] as const;

export const stickerDots = [
  "var(--sticker-coral)",
  "var(--sticker-slate)",
  "var(--sticker-teal)",
  "var(--sticker-amber)",
  "var(--sticker-sky)",
  "var(--sticker-forest)",
] as const;

export function stickerWash(index: number) {
  return stickerWashes[index % stickerWashes.length];
}

export function stickerDot(index: number) {
  return stickerDots[index % stickerDots.length];
}

export function tonePanel(index: number): CSSProperties {
  const ink = stickerDot(index);
  return {
    background: stickerWash(index),
    borderColor: `color-mix(in oklab, ${ink} 18%, transparent)`,
    boxShadow: `inset 3px 0 0 ${ink}`,
  };
}
