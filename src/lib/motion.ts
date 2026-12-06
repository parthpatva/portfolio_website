import type { Transition, Variants } from "framer-motion";

export const calmEase = [0.22, 1, 0.36, 1] as const;

/** Snappy transitions for perceived performance */
export const calmTween = (duration = 0.24): Transition => ({
  duration,
  ease: calmEase,
});

export const instantTween: Transition = {
  duration: 0.14,
  ease: calmEase,
};

export const calmSpring: Transition = {
  type: "spring",
  stiffness: 520,
  damping: 42,
  mass: 0.6,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: calmTween(0.24),
  },
};

export const fadeUpStagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.03, delayChildren: 0.02 },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, y: 6 },
  show: {
    opacity: 1,
    y: 0,
    transition: calmTween(0.22),
  },
};

export const reveal: Variants = {
  hidden: { opacity: 0, height: 0 },
  show: {
    opacity: 1,
    height: "auto",
    transition: calmTween(0.22),
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: instantTween,
  },
};

/** @deprecated Use calmTween */
export const appleTween = calmTween;
/** @deprecated Use calmSpring */
export const appleSpring = calmSpring;
/** @deprecated Use calmSpring */
export const appleSpringSnappy = calmSpring;
/** @deprecated Use calmEase */
export const appleEase = calmEase;
