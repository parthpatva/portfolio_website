/** Saturated sticker washes — playful accents on a white canvas */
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
