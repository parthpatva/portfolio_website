import type { Transition, Variants } from "framer-motion";

export const calmEase = [0.22, 1, 0.36, 1] as const;

export const calmTween = (duration = 0.4): Transition => ({
  duration,
  ease: calmEase,
});

/** Soft layout transition for active indicators */
export const calmSpring: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 38,
  mass: 0.7,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: calmTween(0.4),
  },
};

export const fadeUpStagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.04, delayChildren: 0.03 },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: calmTween(0.4),
  },
};

/** @deprecated Use calmTween — kept for gradual migration */
export const appleTween = calmTween;
/** @deprecated Use calmSpring */
export const appleSpring = calmSpring;
/** @deprecated Use calmSpring */
export const appleSpringSnappy = calmSpring;
/** @deprecated Use calmEase */
export const appleEase = calmEase;
