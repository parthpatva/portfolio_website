"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useToast } from "@/components/Toast";

/** Classic Konami: ↑ ↑ ↓ ↓ ← → ← → B A */
const SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "KeyB",
  "KeyA",
] as const;

/**
 * Site-wide Konami listener. Unlocks `/lab` with a toast.
 * Ignores input while typing in fields / contenteditable.
 */
export function KonamiLab() {
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();
  const indexRef = useRef(0);
  const unlockingRef = useRef(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (unlockingRef.current) return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        indexRef.current = 0;
        return;
      }

      const expected = SEQUENCE[indexRef.current];
      if (event.code === expected) {
        indexRef.current += 1;
        if (indexRef.current >= SEQUENCE.length) {
          indexRef.current = 0;
          unlockingRef.current = true;
          try {
            sessionStorage.setItem("lab-unlocked", "1");
          } catch {
            /* ignore */
          }
          toast("Lab unlocked");
          if (pathname !== "/lab") {
            router.push("/lab");
          }
          window.setTimeout(() => {
            unlockingRef.current = false;
          }, 1200);
        }
        return;
      }

      // Allow restarting the sequence if the first key is pressed again.
      indexRef.current = event.code === SEQUENCE[0] ? 1 : 0;
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pathname, router, toast]);

  return null;
}
