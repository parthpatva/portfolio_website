import type { CSSProperties } from "react";

/** Cool steel inks — masculine restraint, not pastel carnival */
export const stickerWashes = [
  "rgba(17, 17, 19, 0.06)",
  "rgba(40, 55, 75, 0.08)",
  "rgba(17, 17, 19, 0.05)",
  "rgba(55, 65, 80, 0.08)",
  "rgba(17, 17, 19, 0.07)",
  "rgba(30, 45, 65, 0.08)",
] as const;

export const stickerDots = [
  "#111113",
  "#3a4a5c",
  "#1a1a1c",
  "#4a5a6c",
  "#222226",
  "#2f4054",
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
    background: "var(--elevated)",
    borderColor: "var(--border)",
    boxShadow: `inset 3px 0 0 ${ink}`,
  };
}
