import type { Transition, Variants } from "framer-motion";

/** Soft settle for layout accents (nav underline, filter pill) */
export const appleSpring: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 34,
  mass: 0.7,
};

export const appleSpringSnappy: Transition = {
  type: "spring",
  stiffness: 520,
  damping: 36,
  mass: 0.6,
};

export const appleEase = [0.22, 1, 0.36, 1] as const;

export const appleTween = (duration = 0.45): Transition => ({
  duration,
  ease: appleEase,
});

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: appleTween(0.45),
  },
};

export const fadeUpStagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05, delayChildren: 0.04 },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 1.03 },
  show: {
    opacity: 1,
    scale: 1,
    transition: appleTween(0.5),
  },
};
