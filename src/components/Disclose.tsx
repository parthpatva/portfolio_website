"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { calmTween, instantTween } from "@/lib/motion";

export function Disclose({
  preview,
  children,
  moreLabel = "Show more",
  lessLabel = "Show less",
  defaultOpen = false,
}: {
  preview: ReactNode;
  children: ReactNode;
  moreLabel?: string;
  lessLabel?: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div>
      {preview}
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="body"
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, height: 0 }
            }
            transition={prefersReducedMotion ? instantTween : calmTween(0.22)}
            className="overflow-hidden"
          >
            <div className="pt-2">{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <button
        type="button"
        className="link-quiet mt-2"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? lessLabel : moreLabel}
      </button>
    </div>
  );
}
