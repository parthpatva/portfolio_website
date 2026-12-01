import type { Transition, Variants } from "framer-motion";

/** Apple-like settle — soft spring, no bounce overshoot */
export const appleSpring: Transition = {
  type: "spring",
  stiffness: 120,
  damping: 22,
  mass: 1,
};

export const appleSpringSnappy: Transition = {
  type: "spring",
  stiffness: 280,
  damping: 28,
  mass: 0.85,
};

/** Product-page ease used across Apple marketing */
export const appleEase = [0.32, 0.72, 0, 1] as const;

export const appleTween = (duration = 0.9): Transition => ({
  duration,
  ease: appleEase,
});

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: appleTween(0.85),
  },
};

export const fadeUpStagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.12 },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 1.06 },
  show: {
    opacity: 1,
    scale: 1,
    transition: appleTween(1.1),
  },
};
