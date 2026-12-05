const PREFIX = "parthpatva-arcade-best:";

export function readBest(gameId: string): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = window.localStorage.getItem(`${PREFIX}${gameId}`);
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  } catch {
    return 0;
  }
}

export function writeBest(gameId: string, score: number): number {
  const next = Math.max(0, Math.floor(score));
  const prev = readBest(gameId);
  const best = Math.max(prev, next);
  try {
    window.localStorage.setItem(`${PREFIX}${gameId}`, String(best));
  } catch {
    /* ignore */
  }
  return best;
}

export const OPEN_ARCADE_EVENT = "parth:open-arcade";

export function openArcade() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_ARCADE_EVENT));
}
